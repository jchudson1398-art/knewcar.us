"""Builds src/data/configs.json: one entry per configuration the app has (trim, model year, drivetrain, body).

Inputs, both written by scripts/export-catalog.py from a read-only export of the catalog:
  scripts/configs.txt        make|model|year|trim~msrp:drive:body:photo:id:destination:status,...;trim~...
                             msrp is the verified current MSRP without destination (empty when none is verified);
                             drive is a/4/f/r or -; body is a one-letter code or -; photo is the first six
                             characters of the photo's id; id is the configuration's id in the catalog;
                             destination is the destination charge in whole dollars (empty when none is recorded);
                             status is v (verified) or p (provisional).

Each record in configs.json carries "id" (the catalog id; its first 8 characters are the short form used in links)
and "dest" (null when no destination charge is recorded); provisional configurations also carry "prov": true.
A configuration listed in scripts/config-notes.txt also carries "note": what sets it apart from another
configuration with the same model, model year, trim, drivetrain and body (its transmission, engine, doors, or cab
and bed), in the catalog's own words. The script prints the groups that still read the same.
The script stops, naming the clash, if an id is not a uuid or if two configurations share an id or its first 8
characters.
  scripts/config-photos.txt  photo id (six characters)|path inside the public vehicle-images bucket after hero/
                             (hero_v1/... or studio_v1/...)

Photos are saved as public/img/cfg/<photo id>.webp (560x420) and <photo id>-lg.webp (1040x780, for sharp screens).
Ones already saved are skipped, so this can be re-run; --redo id,id,... saves those again (export-catalog.py
lists the ids whose photo changed in scripts/photo-redo.json).
Most source photos are 1448x1086 (4:3). A few are another shape (the HR-V and Cherokee are 1672x941): those are trimmed
evenly to 4:3 first, never squeezed (fixed 2026-11-29 after Jacob saw the HR-V looking compressed).
Run scripts/build-catalog.py first: this script reads src/data/catalog.json for model keys and trim spellings.

usage: python3 scripts/build-configs.py [--no-download] [--redo id,id,...]
"""
import io, json, os, re, sys, time, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photo_frame import reframe
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

BASE = "https://fmuyjfhucjtjzkweeqyd.supabase.co/storage/v1/object/public/vehicle-images/hero/"
DRIVE = {"a": "AWD", "4": "4WD", "f": "FWD", "r": "RWD", "-": None}
BODY = {"2": "2-door", "4": "4-door", "v": "Convertible", "c": "Coupe", "h": "Hatchback", "m": None, "R": "Retractable hardtop",
        "s": "Sedan", "t": "Soft top", "u": None, "k": None, "-": None}
slug = lambda s: re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
norm = lambda s: re.sub(r"\s+", " ", re.sub(r"<br\s*/?>", " ", s).replace("®", "").replace("™", "").upper()).strip()

catalog = json.load(open("src/data/catalog.json"))
by_key = {c["key"]: c for c in catalog}
paths = dict(l.split("|") for l in open("scripts/config-photos.txt").read().strip().split("\n") if not l.startswith("#"))

def tidy(make, model, trim, known):
    """The catalog's spelling of a trim when it has one; else the manufacturer's name without the model in front."""
    short = model[len(make) + 1:] if model.lower().startswith(make.lower() + " ") else model
    for cand in (trim, re.sub("^" + re.escape(norm(model)) + " ", "", norm(trim)), re.sub("^" + re.escape(norm(short)) + " ", "", norm(trim))):
        if norm(cand) in known: return known[norm(cand)]
    # Jeep and the Mazda CX-30 are written in capitals in the catalog; the site writes those in ordinary capitals
    # (same rule as scripts/export-catalog.py). Other brands' names stay as the manufacturer wrote them.
    clean = re.sub(r"\s+", " ", re.sub(r"<br\s*/?>", " ", trim).replace("®", "").replace("™", "")).strip()
    if not (make == "Jeep" or (make, model) == ("Mazda", "CX-30")) or not clean.isupper(): return clean
    rest = re.sub("^(" + re.escape(norm(model)) + "|" + re.escape(norm(short)) + ") ", "", clean)
    if re.fullmatch(r"4X[24]", rest): rest = clean
    cap = lambda w: w[:1] + w[1:].lower()
    return " ".join("-".join(cap(p) for p in w.split("-")) for w in rest.split(" ")).replace("4X4", "4x4").replace("4X2", "4x2")

out, need, ids, id8s = [], {}, {}, {}
notes = dict(l.split("|")[:2] for l in open("scripts/config-notes.txt").read().strip().split("\n") if not l.startswith("#"))
UUID = re.compile(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}")
for l in open("scripts/configs.txt").read().strip().split("\n"):
    if l.startswith("#"): continue
    make, model, year, trims = l.split("|")
    key = f"{slug(make)}-{slug(model)}"
    car = by_key[key]
    known = {norm(t["name"]): t["name"] for t in car["trims"]}
    for t in trims.split(";"):
        name, items = t.split("~")
        for item in items.split(","):
            msrp, drive, body, photo, cid, dest, status = item.split(":")
            assert UUID.fullmatch(cid), f"not a uuid: {cid} ({make} {model} {year} {name})"
            assert status in ("v", "p"), f"unknown status {status} for {cid}"
            for seen, k in ((ids, cid), (id8s, cid[:8])):
                assert k not in seen, f"two configurations share the id {k}: {seen[k]} and {cid} ({make} {model} {year} {name})"
                seen[k] = f"{cid} ({make} {model} {year} {name})"
            assert photo in paths, f"no photo path for {photo}"
            need[photo] = paths[photo]
            # When the catalog has no drivetrain but the manufacturer's own trim name says "4x4" or "4WD", that is
            # the drivetrain (checklist 6, 2026-11-29). Nothing else is inferred: "4x2" does not say which wheels.
            dt = DRIVE[drive] or ("4WD" if re.search(r"\b(4x4|4wd)\b", name, re.I) else None)
            out.append({"key": key, "year": int(year), "trim": tidy(make, model, name, known), "drive": dt,
                        "body": BODY[body], "msrp": int(msrp) if msrp else None, "img": photo,
                        "id": cid, "dest": int(dest) if dest else None, **({"prov": True} if status == "p" else {}),
                        **({"note": notes[cid]} if cid in notes else {})})

# Trucks, vans, big SUVs and Corvettes from GM and Ram are one card per trim in the catalog (the app's rule, ADR-0009):
# the card's own price is provisional, and the verified prices are on the builds folded into it (cab, bed, engine
# and drive). scripts/card-builds.txt lists those builds with their verified MSRP, read-only from the catalog. A card
# with no verified MSRP of its own takes the lowest of them as "msrp", the highest as "to" (only when higher),
# the count as "builds", and the cheapest build's destination charge. Verified prices only; nothing is estimated.
# src/data/card-builds.json keeps the list for the model page: id -> [[label, low, high, count], ...], cheapest first.
# Verified prices the catalog gained since the export (scripts/price-updates.txt): only for configurations the
# export left without an MSRP. An existing price is never overwritten here.
# scripts/price-research.txt holds the few the catalog has no verified price for at all, looked up by hand; the
# catalog's own figures win over it.
updates = {}
for f in ("scripts/price-research.txt", "scripts/price-updates.txt"):
    updates.update((l.split("|")[0], l.split("|")) for l in open(f).read().strip().split("\n") if not l.startswith("#"))
late = 0
for c in out:
    u = updates.get(c["id"])
    if c["msrp"] or not u: continue
    c["msrp"] = int(u[1])
    if c["dest"] is None and u[2]: c["dest"] = int(u[2])
    c.pop("prov", None)
    late += 1
print(late, "configurations take an MSRP from price-updates.txt or price-research.txt")
tm = lambda t: re.sub(r"\s+", " ", t.replace("®", "").replace("™", "")).strip()
card_builds, folded = {}, 0
for l in open("scripts/card-builds.txt").read().strip().split("\n"):
    if l.startswith("#"): continue
    cid, items = l.split("|", 1)
    rows = []
    for item in items.split(";"):
        _, price, dest, drive, cab, bed, engine = item.split(",")
        rows.append((int(price), int(dest) if dest else None, ", ".join(x for x in (tm(cab), tm(bed), tm(engine), drive) if x)))
    card_builds[cid] = sorted(rows, key=lambda r: r[0])
lists = {}
for c in out:
    rows = card_builds.get(c["id"])
    if c["msrp"] or not rows: continue
    c["msrp"] = rows[0][0]
    if rows[-1][0] > rows[0][0]: c["to"] = rows[-1][0]
    c["builds"] = len(rows)
    if c["dest"] is None: c["dest"] = rows[0][1]
    groups = {}
    for price, _, label in rows: groups.setdefault(label, []).append(price)
    lists[c["id"]] = [[label, min(v), max(v), len(v)] for label, v in sorted(groups.items(), key=lambda kv: min(kv[1]))]
    folded += 1
json.dump(lists, open("src/data/card-builds.json", "w"), separators=(",", ":"), ensure_ascii=False)
print(folded, "cards take their MSRP from the verified builds folded into them")

REDO = set(sys.argv[sys.argv.index("--redo") + 1].split(",")) if "--redo" in sys.argv else set()

def four_by_three(im):
    """Trims a photo evenly to the 4:3 shape of the cards, so nothing is squeezed."""
    w, h = im.size
    if abs(w / h - 4 / 3) < 0.005: return im
    if w / h > 4 / 3:
        nw = round(h * 4 / 3); x = (w - nw) // 2
        return im.crop((x, 0, x + nw, h))
    nh = round(w * 3 / 4); y = (h - nh) // 2
    return im.crop((0, y, w, y + nh))

def fetch(job):
    photo, path = job
    dest = f"public/img/cfg/{photo}.webp"
    large = f"public/img/cfg/{photo}-lg.webp"  # for sharp screens and phones
    if photo not in REDO and os.path.exists(dest) and os.path.exists(large): return None
    for attempt in range(4):
        try:
            raw = urllib.request.urlopen(BASE + path, timeout=60).read()
            im = reframe(four_by_three(Image.open(io.BytesIO(raw)).convert("RGB")), path)
            if photo in REDO or not os.path.exists(dest): im.resize((560, 420), Image.LANCZOS).save(dest, "WEBP", quality=78)
            im.resize((1040, 780), Image.LANCZOS).save(large, "WEBP", quality=74)
            return None
        except Exception as e:
            err = str(e)
            time.sleep(20 * (attempt + 1))
    return f"{photo}: {err}"

if "--no-download" not in sys.argv:
    os.makedirs("public/img/cfg", exist_ok=True)
    with ThreadPoolExecutor(3) as pool:
        failed = [r for r in pool.map(fetch, sorted(need.items())) if r]
    print(len(need), "photos listed;", len(failed), "failed")
    for f in failed[:10]: print("FAILED", f)

assert not set(notes) - set(ids), f"scripts/config-notes.txt names ids that are not in the catalog: {sorted(set(notes) - set(ids))}"
reads = {}
for c in out: reads.setdefault((c["key"], c["year"], c["trim"], c["drive"], c["body"], c.get("note")), []).append(c["id"])
alike = {k: v for k, v in reads.items() if len(v) > 1}
print(len(notes), "configurations carry a note;", len(alike), "groups still read the same:")
for k, v in sorted(alike.items(), key=str): print("  ", k[0], k[1], k[2], k[3] or "", "|", ", ".join(v))
missing = [p for p in need if not os.path.exists(f"public/img/cfg/{p}.webp")]
out.sort(key=lambda c: (c["key"], -c["year"], c["trim"], c["drive"] or "", c["body"] or ""))
json.dump(out, open("src/data/configs.json", "w"), separators=(",", ":"))
print(len(out), "configurations;", len(need), "distinct photos;", len(missing), "photos not downloaded yet")
sys.exit(1 if missing else 0)
