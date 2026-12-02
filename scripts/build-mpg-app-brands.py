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
        if not name.startswith(trim) or name[len(trim):] not in BODY_WORDS: continue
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

json.dump({"catalog": [{k: c[k] for k in ("key", "make", "model")} for c in catalog], "models": out, "configs": by_config},
          open("src/data/mpg-app-brands.json", "w"), sort_keys=True)
open("scripts/epa/match-report-app-brands.txt", "w").write("\n".join(report) + "\n")
print(f"{len(out)} of {len(catalog)} models matched; {len(by_config)} of {len(configs)} builds with one exact rating")
