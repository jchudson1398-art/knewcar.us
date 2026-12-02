"""EPA fuel economy for brands the app shows but the website does not list yet (GMC, BMW, Ram; 2026-12-02).

Jacob: "Also gmc doesn't show mpg". The app's MPG comes from the website's src/data/mpg.json, which only covers the
website's 11 brands. This script applies the SAME matching rules (scripts/build-mpg.py: name rules, drivetrain,
powertrain, trim words, one exact rating or nothing) to these brands' builds as the app's database lists them
(scripts/epa/app-brands-catalog.json, read from project fmuyjfhucjtjzkweeqyd), and writes
src/data/mpg-app-brands.json in the same shape as mpg.json. Models the EPA does not rate (heavy-duty pickups,
vans, Hummer EV) get nothing.

usage: python3 scripts/build-mpg-app-brands.py
"""
import json, re, sys

src = open("scripts/build-mpg.py").read()
ns = {"__name__": "mpg_rules"}
_argv, sys.argv = sys.argv, sys.argv[:1]
exec(src[:src.index("out, by_config, report, missing")], ns)     # rules and helpers only
sys.argv = _argv

slug = lambda s: re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
DRIVE = {"FOUR_WD": "4WD", "AWD": "AWD", "FWD": "FWD", "RWD": "RWD", "ALL_WD": "AWD"}
FUEL = {"electric": "Electric", "hybrid": "Hybrid", "plug_in_hybrid": "Plug-in Hybrid"}

builds = json.load(open("scripts/epa/app-brands-catalog.json"))
catalog, configs = [], []
for b in builds:
    model = b["model"][len(b["make"]) + 1:] if b["model"].lower().startswith(b["make"].lower() + " ") else b["model"]
    key = slug(f'{b["make"]} {model}')
    car = next((c for c in catalog if c["key"] == key), None)
    if car is None:
        car = {"key": key, "make": b["make"], "model": model, "year": b["year"], "fuel": None, "trims": [], "_pt": set()}
        catalog.append(car)
    car["_pt"].add(b["powertrain"])
    drive = DRIVE.get((b["drive"] or "").upper())
    t = next((t for t in car["trims"] if t["name"] == b["trim"]), None)
    if t is None: car["trims"].append({"name": b["trim"], "drive": [drive] if drive else []})
    elif drive and drive not in t["drive"]: t["drive"].append(drive)
    configs.append({"key": key, "year": b["year"], "trim": b["trim"], "drive": drive, "body": None})

# A model whose every build the database records as electric or plug-in hybrid (for example BMW i4) is matched to
# the EPA's versions of that kind, as the website's "fuel" field does.
for car in catalog:
    pts = car.pop("_pt")
    if len(pts) == 1 and next(iter(pts)) in FUEL: car["fuel"] = FUEL[next(iter(pts))]

# Where the EPA's model name differs from the app's (same mechanism as the website's rules).
ns["BASE"].update({"ram-1500": "1500", "gmc-sierra-1500": "Sierra", "gmc-sierra-ev": "Sierra", "gmc-yukon-xl": "Yukon",
                   "bmw-m2": "M", "bmw-m3": "M", "bmw-m4": "M", "bmw-m5": "M", "bmw-x6-m": "X6"})
ns["ONLY"].update({"gmc-yukon-xl": r"XL", "bmw-m2": r"^M2", "bmw-m3": r"^M3", "bmw-m4": r"^M4", "bmw-m5": r"^M5",
                   "bmw-x6-m": r"^X6 M Comp"})
ns["NOT"].update({"gmc-yukon": r"XL", "gmc-sierra-1500": r"Cab Chassis|Municipal", "bmw-x6": r"^X6 M Comp"})
ns["catalog"], ns["configs"] = catalog, configs

BODY_WORDS = {"", "sedan", "coupe", "grancoupe", "convertible", "touring"}

def by_name(x, rows):
    """The build's trim is the EPA's own version name (BMW, for example "M440i xDrive Gran Coupe"), apart from a body
    word or a wheel-size note: the one rating of those versions with a matching drivetrain, else None."""
    trim = ns["norm"](x["trim"])
    if not trim: return None
    hits = []
    for r in rows:
        name = ns["norm"](re.sub(r"\(.*?\)", "", r["model"]))
        same_words = set(re.findall(r"[a-z]+|\d+", x["trim"].lower())) == \
            set(re.findall(r"[a-z]+|\d+", re.sub(r"\(.*?\)", "", r["model"]).lower())) - {"sedan", "coupe", "gran", "touring", "convertible"}
        if not same_words and (not name.startswith(trim) or name[len(trim):] not in BODY_WORDS): continue
        if x["drive"] and r["drive"] not in ns["DRV"][x["drive"]]: continue
        hits.append(r)
    found = {json.dumps(ns["sticker"](r), sort_keys=True) for r in hits}
    return json.loads(found.pop()) if len(found) == 1 else None

out, by_config, report = {}, {}, []
for car in sorted(catalog, key=lambda c: c["key"]):
    found = ns["epa_for"](car)
    # The database records no powertrain for some models (for example BMW i4, M5). When the EPA lists that model only
    # as electric, or only as a plug-in hybrid, its versions are that kind.
    if not found:
        car["fuel"] = "Electric"; found = ns["epa_for"](car); car["fuel"] = None
    if not found:
        name = car["model"]; car["model"] = name + " Plug-in Hybrid"; found = ns["epa_for"](car); car["model"] = name
    if not found:
        report.append(f'{car["key"]}: not in the EPA file'); continue
    seen, versions = set(), []
    for r in sorted(found, key=lambda q: (["gas", "hybrid", "plugIn", "electric"].index(ns["KIND"].get(q["atvType"], "gas")), -int(q["year"]), ns["label"](q))):
        s = ns["sticker"](r); s["name"] = ns["label"](r)
        shown = (s["name"], s.get("city"), s.get("highway"), s.get("combined"), s.get("rangeMiles"), s.get("mpge"), s.get("electricRangeMiles"))
        if shown in seen: continue
        seen.add(shown); versions.append(s)
    out[car["key"]] = {"years": sorted({int(r["year"]) for r in found}), "versions": versions}
    exact = 0
    for x in configs:
        if x["key"] != car["key"]: continue
        same_year = [r for r in found if r["year"] == str(x["year"])] or found
        s = by_name(x, same_year) or ns["for_config"](car, x, same_year)
        if s:
            by_config[f'{x["key"]}|{x["year"]}|{x["trim"]}|{x["drive"] or ""}|'] = s; exact += 1
    report.append(f'{car["key"]}: {len(versions)} EPA versions, {exact} of {sum(1 for x in configs if x["key"] == car["key"])} builds with one exact rating')

# ---- One rating per car ID (Jacob, 2026-12-02: "Yes, use the standard engine and start now"). A card carries its
# configuration ID but not its engine, so these ratings are keyed by ID.
#  * GMC: the database records each build's own engine (GM RPO code) and drivetrain. The EPA version with that
#    engine and drivetrain, as standard equipment: no AT4X, AEV, mud-terrain-tire, municipal, cab-chassis or
#    flex-fuel version unless the trim is that version; the plain version before a "Sport Mode" one.
#  * BMW electric models: the EPA rates them per wheel size; the standard wheel comes from BMW's own configurator
#    capture (scripts/epa/bmw-standard-wheels.json).
#  * Everything else: the trim and drivetrain match above.
ENGINE = {  # GM RPO code -> (displacement litres or None, cylinders, diesel); the EPA file has no other 4-cylinder Sierra/Canyon.
    "L84": ("5.3", 8, False), "L87": ("6.2", 8, False), "L3B": (None, 4, False), "L4B": (None, 4, False),
    "LZ0": ("3.0", 6, True), "LSD": ("1.5", 4, False), "LK0": ("2.5", 4, False)}
GM_DRIVE = {"2WD": {"Rear-Wheel Drive", "2-Wheel Drive", "Front-Wheel Drive"}, "4WD": ns["DRV"]["4WD"],
            "AWD": ns["DRV"]["AWD"], "FWD": ns["DRV"]["FWD"], "RWD": ns["DRV"]["RWD"]}
OPTION_VERSION = re.compile(r"AT4X|AEV|Mud Terrain|Municipal|Cab Chassis", re.I)
one = lambda rows: (lambda f: json.loads(f.pop()) if len(f) == 1 else None)({json.dumps(ns["sticker"](r), sort_keys=True) for r in rows})

def gmc_by_engine(b, car, rows):
    e = ENGINE.get(b["gmc_engine_rpo"] or "")
    if not e or not b["gmc_drive"]: return None
    displ, cyl, diesel = e
    rows = [r for r in rows if r["drive"] in GM_DRIVE.get(b["gmc_drive"], set())
            and (displ is None or r["displ"] == displ) and r["cylinders"] == str(cyl)
            and (r["atvType"] == "Diesel") == diesel and r["atvType"] != "FFV"]
    trim = b["trim"].upper()
    rows = [r for r in rows if not OPTION_VERSION.search(r["model"]) or
            any(w in trim and w in r["model"].upper() for w in ("AT4X", "AEV"))]
    if "AEV" not in trim: rows = [r for r in rows if "AEV" not in r["model"].upper()]
    if "AT4X" in trim: rows = [r for r in rows if "AT4X" in r["model"].upper()] or rows
    plain = [r for r in rows if "sport mode" not in r["model"].lower()]
    return one(plain or rows)

wheels = json.load(open("scripts/epa/bmw-standard-wheels.json"))

words = lambda s: set(re.findall(r"[a-z]+|\d+", s.lower()))

def bmw_by_wheel(b, car, rows):
    w = wheels.get(f'{b["year"]}|{(b["ref"] or "").split("|")[-1]}')
    if not w: return None
    trim = ns["norm"](b["trim"])
    hits = []
    for r in rows:
        name = r["model"]
        if f'({w["inches"]} inch' not in name: continue
        if "Tires" in name and (not w["tires"] or w["tires"] not in name): continue
        base = ns["norm"](re.sub(r"\(.*?\)", "", name))
        # "i5 eDrive40" or "i7 50 xDrive" (2027 naming) against the EPA's "i5 eDrive40 Sedan" / "i7 xDrive50 Sedan".
        if base.startswith(trim) and base[len(trim):] in BODY_WORDS: hits.append(r)
        elif words(b["trim"]) == words(re.sub(r"\(.*?\)", "", name)) - {"sedan", "coupe", "gran", "touring"}: hits.append(r)
    return one(hits)

# BMW, any build the wheel capture does not settle: the EPA versions whose name is the build's trim apart from
# "xDrive", "M", a body word or a wheel note; plug-in and electric versions included (550e, 750e, i4). Where they
# differ only by wheel size, the smallest wheel (Jacob, 2026-12-02: "Wheel size ... We'll go with the lower").
EXTRA_WORDS = {"xdrive", "m", "sedan", "coupe", "gran", "touring", "convertible", "sports", "activity", "vehicle"}

def bmw_loose(b, car, rows):
    # First the EPA names that contain every word of the trim; only then names that may leave out "xDrive" or "M".
    return bmw_loose_rule(b, rows, strict=True) or bmw_loose_rule(b, rows, strict=False)

def bmw_loose_rule(b, rows, strict):
    want = words(b["trim"])
    drive = DRIVE.get((b["drive"] or "").upper())
    hits = []
    for r in rows:
        have = words(re.sub(r"\(.*?\)", "", r["model"]))
        if strict and (not want <= have or not (have - want) <= EXTRA_WORDS): continue
        if not strict and (not (want ^ have) <= EXTRA_WORDS or not (want & have - EXTRA_WORDS)): continue
        if drive and r["drive"] not in ns["DRV"][drive]: continue
        hits.append(r)
    inch = lambda r: int(re.search(r"\((\d{2}) inch", r["model"]).group(1)) if re.search(r"\((\d{2}) inch", r["model"]) else 0
    if hits and any(inch(r) for r in hits):
        small = min(inch(r) for r in hits if inch(r))
        hits = [r for r in hits if inch(r) in (0, small)]
    return one(hits)

def all_kinds(car):
    rows = list(ns["epa_for"](car))
    car["fuel"] = "Electric"; extra = list(ns["epa_for"](car)); car["fuel"] = None
    name = car["model"]; car["model"] = name + " Plug-in Hybrid"; extra += ns["epa_for"](car); car["model"] = name
    return rows + [r for r in extra if r not in rows]

builds = json.load(open("scripts/epa/app-brands-builds.json"))
by_id, basis = {}, {"engine": 0, "wheels": 0, "trim": 0}
for b in builds:
    model = b["model"][len(b["make"]) + 1:] if b["model"].lower().startswith(b["make"].lower() + " ") else b["model"]
    key = slug(f'{b["make"]} {model}')
    car = next(c for c in catalog if c["key"] == key)
    found = ns["epa_for"](car)
    if not found and car["key"] in out: found = [r for r in ns["rows"] if ns["label"](r) in {v["name"] for v in out[car["key"]]["versions"]}
                                               and r["make"] == car["make"]]
    same_year = [r for r in found if r["year"] == str(b["year"])] or found
    s = None
    if b["make"] == "GMC": s = gmc_by_engine(b, car, same_year); s and basis.__setitem__("engine", basis["engine"] + 1)
    if s is None and b["make"] == "BMW": s = bmw_by_wheel(b, car, same_year); s and basis.__setitem__("wheels", basis["wheels"] + 1)
    if s is None and b["make"] == "BMW":
        rows_all = all_kinds(car); rows_all = [r for r in rows_all if r["year"] == str(b["year"])] or rows_all
        s = bmw_loose(b, car, rows_all); s and basis.__setitem__("loose", basis.get("loose", 0) + 1)
    if s is None:
        s = by_config.get(f'{key}|{b["year"]}|{b["trim"]}|{DRIVE.get((b["drive"] or "").upper()) or ""}|')
        s and basis.__setitem__("trim", basis["trim"] + 1)
    if s: by_id[b["id"]] = s
report.append(f"by car ID: {len(by_id)} of {len(builds)} ({basis})")
print(f"by car ID: {len(by_id)} of {len(builds)} builds ({basis})")

json.dump({"byConfiguration": by_id, "catalog": [{k: c[k] for k in ("key", "make", "model")} for c in catalog], "models": out, "configs": by_config},
          open("src/data/mpg-app-brands.json", "w"), sort_keys=True)
open("scripts/epa/match-report-app-brands.txt", "w").write("\n".join(report) + "\n")
print(f"{len(out)} of {len(catalog)} models matched; {len(by_config)} of {len(configs)} builds with one exact rating")
