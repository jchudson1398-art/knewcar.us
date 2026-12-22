"""Writes the website's catalog input files from one read-only export of the KnewCar catalog.

Input: scripts/catalog-export.txt, the text the SELECT below returns (one line per configuration the app shows):
  make|model|model year|manufacturer trim name|body style|drivetrain|powertrain|verification status|configuration id|
  photo path|published photos|verified MSRP|destination fee|destination included in MSRP|verified MSRP records

Which cars: the brand is shopper_visible, the model, model year and configuration are active, and the configuration
has a PUBLISHED photo that is not superseded. Nothing else is shown (same rule as the first export, 2026-11-16/23).
MSRP: the current (effective_to is null) record with verification_status 'verified' only, destination taken off when
the record says it is included; blank when there is no verified record, or when destination is included but its
amount is not recorded. Provisional MSRP is never used. No offers are exported.

  select string_agg(line, E'\n' order by line) as export from (
  select concat_ws('|', mf.canonical_name, mo.canonical_name, my.year, vc.manufacturer_trim_name,
           coalesce(vc.normalized_body_style,''), coalesce(vc.drivetrain,''), coalesce(vc.powertrain,''),
           vc.verification_status, vc.id::text, ph.final_path, coalesce(ph.n::text,''), coalesce(m.msrp::text,''),
           coalesce(m.destination_fee::text,''), coalesce(m.destination_included_in_msrp::text,''),
           coalesce(m.n::text,'')) line
  from manufacturers mf
  join models mo on mo.manufacturer_id = mf.id and mo.is_active
  join model_years my on my.model_id = mo.id and my.is_active
  join vehicle_configurations vc on vc.model_year_id = my.id and vc.is_active
  join lateral (select a.final_path, count(*) over () n
                from vehicle_configuration_image_link l join vehicle_image_asset a on a.id = l.asset_id
                where l.configuration_id = vc.id and l.superseded_at is null and a.superseded_at is null
                  and a.lifecycle_status = 'PUBLISHED'
                order by a.published_at desc nulls last, l.created_at desc limit 1) ph on true
  left join lateral (select h.msrp, h.destination_fee, h.destination_included_in_msrp, count(*) over () n
                from vehicle_msrp_history h
                where h.configuration_id = vc.id and h.effective_to is null and h.verification_status = 'verified'
                order by h.effective_from desc nulls last, h.retrieved_at desc nulls last, h.created_at desc limit 1) m on true
  where mf.shopper_visible) x

Writes scripts/catalog-rows.txt, trims.txt, msrp.txt, trim-photos.txt, configs.txt and config-photos.txt in the
formats their readers expect (scripts/build-catalog.py, fetch-trim-photos.py, build-configs.py). Each configuration
in configs.txt carries its catalog id, its destination charge and its status (v verified, p provisional). It also
keeps src/data/first-seen.json, the month each configuration id first appeared in a website export: an id already
in that file keeps its month, a new id gets the month of this export (DATE). The website build only reads that
file. It does not write
scripts/catalog-categories.json: see scripts/body-categories.py. Then run, in this order: body-categories.py,
fetch-trim-photos.py, fetch-model-photos.py, build-catalog.py, build-configs.py, build-mpg.py.

usage: python3 scripts/export-catalog.py [export.txt] [output folder]
"""
import re, sys, collections

src = sys.argv[1] if len(sys.argv) > 1 else "scripts/catalog-export.txt"
out = sys.argv[2] if len(sys.argv) > 2 else "scripts"
DATE = "2026-12-11"
F = ["make", "model", "year", "trim", "body", "drive", "power", "status", "id", "path", "photos", "msrp", "fee", "incl", "msrps"]
rows = [dict(zip(F, l.split("|"))) for l in open(src).read().strip().split("\n") if not l.startswith("#")]
assert all(len(r) == len(F) for r in rows)

DRIVE = {"awd": "a", "fwd": "f", "rwd": "r", "four_wd": "4", "": "-"}
BODY = {"2 door": "2", "4 door": "4", "convertible": "v", "coupe": "c", "hatchback": "h", "minivan": "m", "rf": "R",
        "sedan": "s", "soft top": "t", "suv": "u", "truck": "k", "": "-"}
RAW_BODY = {"rf": "RF", "suv": "SUV"}

def msrp(r):
    """Verified MSRP without destination, or '' when it cannot be stated."""
    if not r["msrp"]: return ""
    m = float(r["msrp"])
    if r["incl"] == "true":
        if not r["fee"]: return ""
        m -= float(r["fee"])
    assert m == int(m) and m > 0, r
    return str(int(m))

def photo(r):
    """Photo id (first six characters of the photo's folder) and its path after hero/."""
    assert r["path"].startswith("hero/"), r["path"]
    p = r["path"][len("hero/"):]
    return p.split("/")[-2][:6], p

def tidy(model, make, trim):
    """Trim name as the site shows it: the manufacturer's own name, without the registered mark or page markup.
    Jeep writes its trims in capitals with the model in front ("WRANGLER 4-DOOR SAHARA"): those lose the model and
    are written in ordinary capitals ("4-Door Sahara"), as in the first export. So is the Mazda CX-30 ("2.5 S AIRE
    EDITION" becomes "2.5 S Aire Edition"). Every other name stays as the manufacturer wrote it."""
    t = re.sub(r"\s+", " ", re.sub(r"<br\s*/?>", " ", trim).replace("®", "").replace("™", "")).strip()
    if not (make == "Jeep" or (make, model) == ("Mazda", "CX-30")) or not t.isupper(): return t
    short = model[len(make) + 1:] if model.lower().startswith(make.lower() + " ") else model
    rest = t
    for m in sorted({model.upper(), short.upper()}, key=len, reverse=True):
        if t.startswith(m + " "): rest = t[len(m) + 1:]; break
    if re.fullmatch(r"4X[24]", rest): rest = t
    cap = lambda w: w[:1] + w[1:].lower()
    return " ".join("-".join(cap(p) for p in w.split("-")) for w in rest.split(" ")).replace("4X4", "4x4").replace("4X2", "4x2")

for r in rows:
    r["price"] = msrp(r); (r["pid"], r["ppath"]) = photo(r)
    r["d"] = DRIVE[r["drive"]]; r["b"] = BODY[r["body"]]
    # Destination charge in whole dollars as the catalog records it, or '' when none is recorded. Never guessed.
    assert not r["fee"] or (float(r["fee"]) == int(float(r["fee"])) and float(r["fee"]) > 0), r
    r["dest"] = str(int(float(r["fee"]))) if r["fee"] else ""
    r["st"] = {"verified": "v", "provisional": "p"}[r["status"]]

models = collections.defaultdict(list)
for r in rows: models[(r["make"], r["model"])].append(r)

paths = {}
for r in rows:
    assert paths.setdefault(r["pid"], r["ppath"]) == r["ppath"], f"two photos share the id {r['pid']}"

# What the files said before this run, to keep each model's card photo when it is still one of the model's photos
# and to list the saved photos that now show something else and must be downloaded again.
import os, json
def before(name, n):
    if not os.path.exists(f"{out}/{name}"): return {}
    return {tuple(x[:n]): x[n:] for x in (l.split("|") for l in open(f"{out}/{name}").read().strip().split("\n") if not l.startswith("#"))}
old_rows, old_tp, old_paths = before("catalog-rows.txt", 2), before("trim-photos.txt", 2), before("config-photos.txt", 1)
strip = lambda p: re.sub(r"^(hero_v1|studio_v1)/", "", p)      # the first export left out the hero_v1/ folder
slug = lambda s: re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
redo = {"models": [], "trims": [], "configs": []}
none_last = lambda v: (v == "", v)
L_rows, L_trims, L_msrp, L_tp, L_cfg = [], [], [], [], []
for (make, model), cs in sorted(models.items()):
    years = sorted({int(c["year"]) for c in cs}, reverse=True)
    latest = [c for c in cs if int(c["year"]) == years[0]]
    by_trim = collections.defaultdict(list)
    for c in latest: by_trim[c["trim"]].append(c)
    names = sorted(by_trim, key=str.lower)       # the manufacturer's trim names, capitals and small letters alike
    shown = collections.OrderedDict()            # shown name -> configurations (two raw names can tidy to one)
    for n in names: shown.setdefault(tidy(model, make, n), []).extend(by_trim[n])
    first = min(by_trim[names[0]], key=lambda c: c["id"])
    key, prev = f"{slug(make)}-{slug(model)}", old_rows.get((make, model))
    if prev:
        kept = [c for c in latest if c["ppath"].split("/")[-2] == prev[3] and c["ppath"].split("/")[-1] == prev[4]]
        if kept: first = kept[0]
        else: redo["models"].append(key)
    tp_new = ";".join(n + "~" + min(v, key=lambda c: c["id"])["ppath"] for n, v in shown.items())
    if (make, model) in old_tp and ";".join(sorted(strip(x.split("~")[1]) for x in old_tp[(make, model)][1].split(";") if x)) != ";".join(sorted(strip(x.split("~")[1]) for x in tp_new.split(";"))):
        redo["trims"].append(key)
    L_rows.append("|".join([make, model, str(years[0]), RAW_BODY.get(first["body"], first["body"].title()), str(len(shown)),
                            first["ppath"].split("/")[-2], first["ppath"].split("/")[-1], first["ppath"]]))
    L_trims.append("|".join([make, model, str(len(cs)), ",".join(map(str, years)),
        ";".join(n + "~" + "".join(sorted({c["d"] for c in v} - {"-"}, key="4afr".index)) for n, v in shown.items())]))
    L_msrp.append("|".join([make, model, ",".join(min((c["price"] for c in v if c["price"]), key=int, default="") for v in shown.values())]))
    L_tp.append("|".join([make, model, str(years[0]), tp_new]))
    for y in years:
        bt = collections.defaultdict(list)
        for c in cs:
            if int(c["year"]) == y: bt[c["trim"]].append(c)
        L_cfg.append("|".join([make, model, str(y), ";".join(
            n + "~" + ",".join(f'{c["price"]}:{c["d"]}:{c["b"]}:{c["pid"]}:{c["id"]}:{c["dest"]}:{c["st"]}' for c in sorted(v, key=lambda c: (int(c["price"] or 0), c["d"], c["b"], c["id"])))
            for n, v in sorted(bt.items(), key=lambda kv: kv[0].lower()))]))

redo["configs"] = sorted(k[0] for k, v in old_paths.items() if k[0] in paths and strip(v[0]) != strip(paths[k[0]]))
json.dump(redo, open(f"{out}/photo-redo.json", "w"), indent=1)

def write(name, head, lines):
    open(f"{out}/{name}", "w").write("\n".join(([head] if head else []) + lines) + "\n")
write("catalog-rows.txt", "# make|model|latest model year with a published photo|body style|trims|photo folder|photo file|photo path after hero/ ; exported read-only from the catalog on " + DATE + " by scripts/export-catalog.py", L_rows)
write("trims.txt", "# make|model|configurations in the app|model years|trims of the latest year (trim~drivetrains: a=AWD f=FWD r=RWD 4=4WD)", L_trims)
write("msrp.txt", "# make|model|verified current MSRP (destination excluded) per trim, in the same order as scripts/trims.txt; blank = no verified MSRP", L_msrp)
write("trim-photos.txt", "# make|model|model year|trim~photo path (inside the public vehicle-images bucket, after hero/). One photo per trim. Exported read-only from the catalog on " + DATE + ".", L_tp)
write("configs.txt", "# make|model|year|trim~msrp:drive:body:photo:id:destination:status,... ; exported read-only from the catalog on " + DATE + ". See scripts/build-configs.py.", sorted(L_cfg))
write("config-photos.txt", "# photo id (first six characters)|path inside the public vehicle-images bucket after hero/", [f"{k}|{v}" for k, v in sorted(paths.items())])

# The month each configuration id first appeared in a website export. Months already recorded are never changed,
# and an id that leaves the catalog keeps its line, so a car that comes back is not called new again.
FIRST = "src/data/first-seen.json" if out == "scripts" else f"{out}/first-seen.json"
first = json.load(open(FIRST)) if os.path.exists(FIRST) else {}
added = [r["id"] for r in rows if r["id"] not in first]
for i in added: first[i] = DATE[:7]
open(FIRST, "w").write("{\n" + ",\n".join(f'"{k}":"{v}"' for k, v in sorted(first.items())) + "\n}\n")
print(len(added), "configuration ids first seen in", DATE[:7], "added to", FIRST, "(", len(first), "ids in all )")
print("saved photos that changed and must be downloaded again (scripts/photo-redo.json):", {k: len(v) for k, v in redo.items()})
print(len(models), "models;", len(rows), "configurations;", len(paths), "distinct photos;", len({r['make'] for r in rows}), "brands;",
      sum(1 for r in rows if not r["price"]), "configurations without a verified MSRP")
