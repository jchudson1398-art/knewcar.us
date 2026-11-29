"""Builds src/data/mpg.json: the official EPA fuel economy and electric range for each model on the site.

Source: the U.S. Department of Energy / EPA data file at https://www.fueleconomy.gov/feg/epadata/vehicles.csv.zip
("Datasets for All Model Years (1984-2026) (Updated: Friday November 20 2026)", fetched 2026-11-29). The rows for
model years 2026 and 2027, with the columns used here, are kept in scripts/epa/fueleconomy-2026-2027.csv. The site
asks for the credit line "Courtesy of FuelEconomy.gov, U.S. Dept. of Energy." (docs/research).

The EPA lists vehicles by model, engine and transmission, not by trim, so a model gets the lowest and highest
rating across its EPA versions. Each model is matched by name below; anything the EPA file does not list is left out
(the model shows no MPG), never estimated. scripts/epa/match-report.txt lists which EPA versions went into each model,
for checking by eye.

usage: python3 scripts/build-mpg.py [path/to/vehicles.csv.zip]   (with the zip, the kept extract is refreshed first)
"""
import csv, io, json, re, sys, zipfile

EXTRACT = "scripts/epa/fueleconomy-2026-2027.csv"
COLS = ["year", "make", "baseModel", "model", "atvType", "fuelType", "drive", "trany", "displ", "cylinders",
        "city08", "highway08", "comb08", "cityA08", "highwayA08", "combA08", "range", "rangeA", "id"]

if len(sys.argv) > 1:
    z = zipfile.ZipFile(sys.argv[1])
    rows = [r for r in csv.DictReader(io.TextIOWrapper(z.open("vehicles.csv"), encoding="utf-8", errors="replace")) if r["year"] in ("2026", "2027")]
    with open(EXTRACT, "w", newline="") as f:
        w = csv.DictWriter(f, COLS, extrasaction="ignore"); w.writeheader(); w.writerows(rows)
rows = list(csv.DictReader(open(EXTRACT)))
catalog = json.load(open("src/data/catalog.json"))
configs = json.load(open("src/data/configs.json"))
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())

# The EPA's name for a model, where it is not the site's name.
BASE = {"mazda-mazda3": "3", "mazda-mx-5-miata": "MX-5", "toyota-gr86": "GR 86", "ford-f-150": "F150",
        "chevrolet-silverado-1500": "Silverado", "chevrolet-silverado-ev": "Silverado", "chevrolet-blazer-ev": "Blazer",
        "chevrolet-equinox-ev": "Equinox", "chevrolet-corvette-stingray": "Corvette", "chevrolet-corvette-grand-sport": "Corvette",
        "volkswagen-golf-gti": "Golf/GTI", "volkswagen-golf-r": "Golf/GTI", "volkswagen-jetta-gli": "GLI",
        "volkswagen-atlas-cross-sport": "Atlas", "kia-carnival-mpv": "Carnival", "kia-carnival-mpv-hybrid": "Carnival",
        "kia-k4-hatchback": "K4", "hyundai-ioniq-5-n": "Ioniq 5", "toyota-corolla-hatchback": "Corolla", "toyota-gr-corolla": "Corolla",
        "toyota-bz-woodland": "bZ", "toyota-tacoma-i-force-max": "Tacoma", "toyota-tundra-i-force-max": "Tundra", "kia-niro-ev": "Niro"}
# Which EPA versions belong to the site's model (matched against the EPA model name), where the base name alone is not enough.
ONLY = {"chevrolet-corvette-stingray": r"^Corvette$", "chevrolet-corvette-grand-sport": r"^Corvette Grand Sport$",
        "volkswagen-golf-gti": r"GTI", "volkswagen-golf-r": r"Golf R", "volkswagen-atlas-cross-sport": r"Cross Sport",
        "kia-carnival-mpv": r"^Carnival$", "kia-carnival-mpv-hybrid": r"^Carnival Hybrid$", "kia-k4-hatchback": r"Hatchback",
        "hyundai-ioniq-5-n": r"^Ioniq 5 N$", "toyota-corolla-hatchback": r"^Corolla Hatchback", "toyota-gr-corolla": r"^GR Corolla",
        "toyota-bz-woodland": r"Woodland", "kia-niro-ev": r"Electric"}
NOT = {"volkswagen-atlas": r"Cross Sport", "kia-k4": r"Hatchback", "hyundai-ioniq-5": r"\bN$|Robo taxi",
       "toyota-corolla": r"Hatchback|^GR ", "toyota-bz": r"Woodland", "chevrolet-silverado-1500": r"Cab Chassis",
       "hyundai-elantra": r"^Elantra N$", "ford-f-150": r"RAPTOR R", "ford-mustang": r"GTD"}

def kind_of(car):
    n = car["model"].lower()
    if car["fuel"] == "Electric" or re.search(r"\bev\b|electric", n): return "EV"
    if "plug-in" in n: return "Plug-in Hybrid"
    if "hybrid" in n or "i-force max" in n or car["fuel"] == "Hybrid": return "Hybrid"
    return None   # gas, or a model that comes in several kinds

def siblings_take_hybrid(car):
    """True when the site lists the hybrid version of this model as a model of its own (for example ELANTRA Hybrid)."""
    me = car["model"].lower()
    return any(o["make"] == car["make"] and o["key"] != car["key"] and o["model"].lower().startswith(me + " ")
               and re.search(r"hybrid|i-force max", o["model"], re.I) for o in catalog)

def epa_for(car):
    years = {str(c["year"]) for c in configs if c["key"] == car["key"]} or {str(car["year"])}
    # A model the site lists separately as the hybrid or plug-in version is the same EPA base name without that word.
    base = norm(BASE.get(car["key"], re.sub(r"\s+(plug-in hybrid|hybrid)$", "", car["model"], flags=re.I)))
    found = [r for r in rows if r["year"] in years and norm(r["make"]) == norm(car["make"]) and norm(r["baseModel"]) == base]
    if car["key"] in ONLY: found = [r for r in found if re.search(ONLY[car["key"]], r["model"])]
    if car["key"] in NOT: found = [r for r in found if not re.search(NOT[car["key"]], r["model"])]
    kind = kind_of(car)
    if kind: found = [r for r in found if r["atvType"] == kind]
    else:
        found = [r for r in found if r["atvType"] not in ("EV", "Plug-in Hybrid")]
        # The hybrid versions belong to the site's separate hybrid model, unless the catalog says this model itself
        # also comes as a hybrid ("Hybrid available", for example Tundra, Tacoma, Corolla Cross).
        if siblings_take_hybrid(car) and car["fuel"] != "Hybrid available": found = [r for r in found if r["atvType"] != "Hybrid"]
    return found

span = lambda xs: [min(xs), max(xs)] if xs else None
out, report, missing = {}, [], []
for car in sorted(catalog, key=lambda c: c["key"]):
    found = epa_for(car)
    if not found:
        missing.append(car["key"]); continue
    ints = lambda f, rs=found: [int(float(r[f])) for r in rs if r[f] not in ("", "0")]
    ev = [r for r in found if r["atvType"] == "EV"]
    phev = [r for r in found if r["atvType"] == "Plug-in Hybrid"]
    fuel = [r for r in found if r["atvType"] != "EV"]
    entry = {"years": sorted({int(r["year"]) for r in found}), "versions": len(found)}
    if fuel: entry["mpg"] = {"combined": span(ints("comb08", fuel)), "city": span(ints("city08", fuel)), "highway": span(ints("highway08", fuel))}
    if ev: entry["ev"] = {"rangeMiles": span(ints("range", ev)), "mpge": span(ints("comb08", ev))}
    if phev: entry["plugIn"] = {"electricRangeMiles": span(ints("rangeA", phev)), "mpge": span(ints("combA08", phev))}
    out[car["key"]] = entry
    report.append(f"{car['key']}: " + "; ".join(sorted({f"{r['year']} {r['model']} ({r['atvType'] or 'gas'}, {r['drive']}) {r['comb08']} comb" for r in found})))

json.dump(out, open("src/data/mpg.json", "w"), separators=(",", ":"), sort_keys=True)
open("scripts/epa/match-report.txt", "w").write(
    "EPA versions matched to each model (year, EPA model name, type, drive, combined MPG or MPGe).\n\n" + "\n".join(report) +
    "\n\nNo EPA record found (no MPG shown): " + ", ".join(missing) + "\n")
print(len(out), "of", len(catalog), "models matched;", len(missing), "not in the EPA file:", ", ".join(missing))
