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
        "city08", "highway08", "comb08", "cityA08", "highwayA08", "combA08", "range", "rangeA", "id", "combE"]

if len(sys.argv) > 1:
    z = zipfile.ZipFile(sys.argv[1])
    rows = [r for r in csv.DictReader(io.TextIOWrapper(z.open("vehicles.csv"), encoding="utf-8", errors="replace")) if r["year"] in ("2025", "2026", "2027")]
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
        "toyota-bz-woodland": "bZ", "toyota-tacoma-i-force-max": "Tacoma", "toyota-tundra-i-force-max": "Tundra", "kia-niro-ev": "Niro",
        # Brands added 2026-12-11 (GMC, BMW and Ram as in scripts/build-mpg-app-brands.py).
        "gmc-sierra-1500": "Sierra", "gmc-sierra-ev": "Sierra", "gmc-yukon-xl": "Yukon", "bmw-m2": "M", "bmw-m3": "M",
        "bmw-m4": "M", "bmw-m5": "M", "bmw-x6-m": "X6", "buick-encore-gx": "Encore", "cadillac-ct5-v-series": "CT5",
        "genesis-electrified-gv70": "GV70", "genesis-gv60-magma": "GV60", "hyundai-elantra-n": "Elantra",
        "audi-a6-sedan": "A6", "audi-a6-sportback-e-tron": "A6 e-tron", "audi-q5-sportback": "Q5",
        "audi-q6-sportback-e-tron": "Q6 e-tron", "audi-rs-3": "RS", "audi-rs-q8-performance": "RS Q8",
        "audi-rs-e-tron-gt": "RS e-tron", "audi-s-e-tron-gt": "S e-tron", "audi-s6-sportback-e-tron": "S6 e-tron",
        "audi-sq5-sportback": "SQ5", "audi-sq6-sportback-e-tron": "SQ6 e-tron",
        "mercedes-benz-c-class-sedan": "C-Class", "mercedes-benz-cle-cabriolet": "CLE-Class", "mercedes-benz-cle-coupe": "CLE-Class",
        "mercedes-benz-e-class-sedan": "E-Class", "mercedes-benz-e-class-wagon": "E-Class", "mercedes-benz-eqe-suv": "EQE",
        "mercedes-benz-eqe-sedan": "EQE", "mercedes-benz-eqs-suv": "EQS", "mercedes-benz-eqs-sedan": "EQS",
        "mercedes-benz-mercedes-maybach-eqs-suv": "EQS", "mercedes-benz-g-class-suv": "G-Class", "mercedes-benz-gla-suv": "GLA-Class",
        "mercedes-benz-glb-suv": "GLB-Class", "mercedes-benz-glc-coupe": "GLC-Class", "mercedes-benz-glc-suv": "GLC-Class",
        "mercedes-benz-glc-electric-suv": "GLC-Class", "mercedes-benz-gle-coupe": "GLE-Class", "mercedes-benz-gle-suv": "GLE-Class",
        "mercedes-benz-gls-suv": "GLS-Class", "mercedes-benz-mercedes-maybach-gls-suv": "GLS-Class",
        "mercedes-benz-mercedes-amg-gt": "AMG GT", "mercedes-benz-mercedes-amg-gt-electric-4-door-coupe": "AMG GT",
        "mercedes-benz-mercedes-amg-sl-roadster": "SL-Class", "mercedes-benz-mercedes-maybach-sl-roadster": "SL-Class",
        "mercedes-benz-s-class-sedan": "S-Class", "mercedes-benz-mercedes-maybach-s-class-sedan": "S-Class",
        # Mitsubishi (2026-12-20): the EPA files the Outlander Sport and the Outlander PHEV under "Outlander".
        "mitsubishi-outlander-sport": "Outlander", "mitsubishi-outlander-phev": "Outlander",
        # Land Rover and Porsche (2026-12-20): the EPA's base names.
        "land-rover-defender-90": "Defender", "land-rover-defender-110": "Defender", "land-rover-defender-130": "Defender",
        "land-rover-defender-octa": "Defender", "land-rover-discovery-sport": "Discovery",
        "land-rover-range-rover-evoque": "Range Rover", "land-rover-range-rover-sport": "Range Rover",
        "land-rover-range-rover-velar": "Range Rover", "porsche-cayenne-electric": "Cayenne", "porsche-macan-electric": "Macan"}
# Not matched on purpose, because the EPA's names do not tell these apart from a sister model (no rating is shown):
# Mercedes-Benz CLA Coupe and CLA Sedan, Mercedes-AMG GT 4-door Coupe, Buick Encore GX Limited, Cadillac Escalade ESV,
# Genesis GV80 Coupe.
# Which EPA versions belong to the site's model (matched against the EPA model name), where the base name alone is not enough.
ONLY = {"chevrolet-corvette-stingray": r"^Corvette$", "chevrolet-corvette-grand-sport": r"^Corvette Grand Sport$",
        "volkswagen-golf-gti": r"GTI", "volkswagen-golf-r": r"Golf R", "volkswagen-atlas-cross-sport": r"Cross Sport",
        "kia-carnival-mpv": r"^Carnival$", "kia-carnival-mpv-hybrid": r"^Carnival Hybrid$", "kia-k4-hatchback": r"Hatchback",
        "hyundai-ioniq-5-n": r"^Ioniq 5 N$", "toyota-corolla-hatchback": r"^Corolla Hatchback", "toyota-gr-corolla": r"^GR Corolla",
        "toyota-bz-woodland": r"Woodland", "kia-niro-ev": r"Electric",
        "gmc-yukon-xl": r"XL", "bmw-m2": r"^M2", "bmw-m3": r"^M3", "bmw-m4": r"^M4", "bmw-m5": r"^M5", "bmw-x6-m": r"^X6 M Comp",
        "cadillac-ct5-v-series": r" V\b", "genesis-gv60-magma": r"Magma", "hyundai-elantra-n": r"^Elantra N$",
        "audi-a6-sedan": r"Sedan", "audi-q5-sportback": r"Sportback", "audi-q6-sportback-e-tron": r"Sportback|\bSB\b",
        "audi-rs-3": r"^RS 3", "audi-sq5-sportback": r"Sportback", "audi-sq6-sportback-e-tron": r"Sportback",
        "mercedes-benz-cle-cabriolet": r"(?i)convertible", "mercedes-benz-cle-coupe": r"(?i)coupe",
        "mercedes-benz-e-class-wagon": r"(?i)wagon", "mercedes-benz-eqe-suv": r"\(SUV\)", "mercedes-benz-eqs-suv": r"\(SUV\)",
        "mercedes-benz-mercedes-maybach-eqs-suv": r"Maybach", "mercedes-benz-glc-coupe": r"(?i)coupe",
        "mercedes-benz-gle-coupe": r"(?i)coupe", "mercedes-benz-mercedes-maybach-gls-suv": r"Maybach",
        "mercedes-benz-mercedes-amg-gt": r"\(coupe\)", "mercedes-benz-mercedes-amg-gt-electric-4-door-coupe": r"4dr Coupe",
        "mercedes-benz-mercedes-amg-sl-roadster": r"^AMG SL", "mercedes-benz-mercedes-maybach-sl-roadster": r"Maybach",
        "mercedes-benz-mercedes-maybach-s-class-sedan": r"Maybach",
        "mitsubishi-outlander-sport": r"^Outlander Sport", "mitsubishi-outlander-phev": r"PHEV",
        "land-rover-defender-90": r"^Defender 90", "land-rover-defender-110": r"^Defender 110",
        "land-rover-defender-130": r"^Defender 130", "land-rover-defender-octa": r"OCTA",
        "land-rover-discovery-sport": r"^Discovery Sport", "land-rover-range-rover-evoque": r"Evoque",
        "land-rover-range-rover-sport": r"^Range Rover Sport", "land-rover-range-rover-velar": r"Velar",
        "porsche-cayenne-electric": r"Electric", "porsche-macan-electric": r"Electric"}
NOT = {"mitsubishi-outlander": r"Sport|PHEV", "land-rover-discovery": r"Sport", "land-rover-range-rover": r"Evoque|Velar|Sport",
       "porsche-cayenne": r"Electric", "porsche-macan": r"Electric", "volkswagen-atlas": r"Cross Sport", "kia-k4": r"Hatchback", "hyundai-ioniq-5": r"\bN$|Robo taxi",
       "toyota-corolla": r"Hatchback|^GR ", "toyota-bz": r"Woodland", "chevrolet-silverado-1500": r"Cab Chassis",
       "hyundai-elantra": r"^Elantra N$", "ford-f-150": r"RAPTOR R", "ford-mustang": r"GTD",
       "gmc-yukon": r"XL", "gmc-sierra-1500": r"Cab Chassis|Municipal", "bmw-x6": r"^X6 M Comp", "cadillac-ct5": r" V\b",
       "genesis-gv60": r"Magma", "audi-q5": r"Sportback", "audi-q6-e-tron": r"Sportback|\bSB\b", "audi-sq5": r"Sportback",
       "audi-sq6-e-tron": r"Sportback", "mercedes-benz-e-class-sedan": r"(?i)wagon", "mercedes-benz-eqe-sedan": r"\(SUV\)",
       "mercedes-benz-eqs-sedan": r"\(SUV\)", "mercedes-benz-eqs-suv": r"Maybach", "mercedes-benz-glc-suv": r"(?i)coupe",
       "mercedes-benz-gle-suv": r"(?i)coupe", "mercedes-benz-gls-suv": r"Maybach", "mercedes-benz-s-class-sedan": r"Maybach"}
# Models the EPA file lists only as plug-in hybrids, where the site's name does not say so.
PLUG_IN_ONLY = {"bmw-xm", "bmw-m5", "mitsubishi-outlander-phev"}
# Brands added 2026-12-11: the catalog records no powertrain for them. A model that is not all-electric is matched
# to the EPA's gas and hybrid versions only, so a configuration whose own name says it is electric or a plug-in
# (Charger Daytona, ES 350e, CLA 250+ with EQ Technology, 550e ...) gets no figure rather than a gas one.
ADDED_BRANDS = {"Acura", "Audi", "BMW", "Buick", "Cadillac", "Chrysler", "Dodge", "GMC", "Genesis", "Lexus", "Lincoln",
                "Mercedes-Benz", "Ram", "Tesla", "Alfa Romeo", "Land Rover", "Porsche", "Volvo"}
OWN_POWER = re.compile(r"\belectric\b|E-Hybrid|^T8\b|EQ Technology|\bDaytona\b|\b[A-Za-z]*\d{2,3}e\b|PHEV|plug-in|e-tron|Electrified", re.I)
def other_power(car, x):
    return car["make"] in ADDED_BRANDS and kind_of(car) not in ("EV", "Plug-in Hybrid") and bool(OWN_POWER.search(x["trim"]))

def kind_of(car):
    n = car["model"].lower()
    if car["key"] in PLUG_IN_ONLY: return "Plug-in Hybrid"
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
    # Fuel-cell versions (for example the CR-V e:FCEV) are not sold as part of any model on the site.
    found = [r for r in found if r["atvType"] != "eFCV" and r["fuelType"] != "Hydrogen"]
    kind = kind_of(car)
    if kind: found = [r for r in found if r["atvType"] == kind]
    else:
        found = [r for r in found if r["atvType"] not in ("EV", "Plug-in Hybrid")]
        # The hybrid versions belong to the site's separate hybrid model, unless the catalog says this model itself
        # also comes as a hybrid ("Hybrid available", for example Tundra, Tacoma, Corolla Cross).
        if siblings_take_hybrid(car) and car["fuel"] != "Hybrid available": found = [r for r in found if r["atvType"] != "Hybrid"]
    return found

# ---- What gets shown (Jacob, 2026-11-29: "it shows 31 to 48 MPG ... the range is way too wide"). No ranges.
# Like a window sticker, every rating is one set of numbers: city, highway, combined (or range and MPGe).
#  * Each model lists its EPA versions one by one, grouped as gas, hybrid, plug-in hybrid and electric.
#  * Each configuration gets that exact sticker only when exactly one EPA rating fits it: same drivetrain, same
#    powertrain, and the EPA version that names its trim (or, when the EPA names other trims but not this one, the
#    EPA's plain "everything else" version). Otherwise the configuration shows no number.
DRV = {"AWD": {"All-Wheel Drive", "4-Wheel or All-Wheel Drive"},
       "4WD": {"4-Wheel Drive", "Part-time 4-Wheel Drive", "4-Wheel or All-Wheel Drive", "All-Wheel Drive"},
       "FWD": {"Front-Wheel Drive"}, "RWD": {"Rear-Wheel Drive", "2-Wheel Drive"}}
SHORT_DRIVE = {"Front-Wheel Drive": "FWD", "Rear-Wheel Drive": "RWD", "All-Wheel Drive": "AWD", "4-Wheel Drive": "4WD",
               "Part-time 4-Wheel Drive": "4WD", "4-Wheel or All-Wheel Drive": "AWD", "2-Wheel Drive": "2WD"}
KIND = {"EV": "electric", "Plug-in Hybrid": "plugIn", "Hybrid": "hybrid"}
HYB = re.compile(r"hybrid|phev|plug-in|i-force max|\bhev\b", re.I)
GENERIC = {"HYBRID", "AWD", "FWD", "RWD", "4WD", "2WD", "4X4", "4X2", "HEV", "EV", "PLUG", "IN", "PLUG-IN", "FF", "AND",
           "WITH", "W", "THE", "MODE", "MODES", "DRIVE", "DOOR", "2-DOOR", "4-DOOR"}
tok = lambda s: {t for t in re.split(r"[\s/&(),.-]+", s.upper()) if len(t) >= 2 and t not in GENERIC and not t.isdigit()}
num = lambda v: int(float(v)) if v not in ("", "0", None) else None

# The fuel the EPA lists for the gas side of each version (for the app's monthly fuel cost; checklist 13).
FUEL = {"Regular": "regular", "Premium": "premium", "Midgrade": "midgrade", "Diesel": "diesel", "Electricity": "electricity",
        "Premium and Electricity": "premium", "Regular Gas and Electricity": "regular", "Gasoline or E85": "regular"}

def sticker(r):
    k = KIND.get(r["atvType"], "gas")
    fuel = FUEL.get(r["fuelType"])
    if k == "electric":
        kwh = float(r["combE"]) if r.get("combE") not in ("", "0", None) else None
        return {"kind": k, "rangeMiles": num(r["range"]), "mpge": num(r["comb08"]), "cityMpge": num(r["city08"]), "highwayMpge": num(r["highway08"]),
                "fuel": "electricity", "kwhPer100Miles": kwh}
    s = {"kind": k, "city": num(r["city08"]), "highway": num(r["highway08"]), "combined": num(r["comb08"]), "fuel": fuel}
    if k == "plugIn": s.update({"electricRangeMiles": num(r["rangeA"]), "mpge": num(r["combA08"])})
    return s

def label(r):
    """The EPA's own version name, with its drivetrain when the name does not already say it."""
    name = re.sub(r"\s+", " ", r["model"]).strip()
    d = SHORT_DRIVE.get(r["drive"], "")
    return name if not d or re.search(rf"\b{d}\b|4x4|4WD|AWD|4motion", name, re.I) else f"{name} {d}"

def for_config(car, x, rows):
    r = rows
    if x["drive"]: r = [q for q in r if q["drive"] in DRV[x["drive"]]] or []
    if any(q["atvType"] == "Hybrid" for q in r) and any(q["atvType"] not in ("Hybrid", "EV", "Plug-in Hybrid") for q in r):
        h = bool(HYB.search(x["trim"]))
        r = [q for q in r if (q["atvType"] == "Hybrid") == h]
    trim_words = set().union(*(tok(t["name"]) for t in car["trims"])) if car["trims"] else set()
    mine = tok(x["trim"]) | tok(car["model"])
    names = lambda q: tok(q["model"]) & trim_words
    # "Sport/Touring" in an EPA name means either trim, so one shared trim word is enough.
    hit = [q for q in r if names(q) & mine]
    plain = [q for q in r if not names(q)]
    r = hit or plain
    # One rating = one set of sticker numbers. When those versions differ only in the fuel the EPA lists (for example
    # regular in one model year, premium in the other), the dearer fuel is kept so a fuel cost is never understated.
    COST = ["regular", "midgrade", "premium", "diesel", "electricity", None]
    found = {}
    for q in r:
        s = sticker(q); fuel = s.pop("fuel", None); k = json.dumps(s, sort_keys=True)
        if k not in found or COST.index(fuel) > COST.index(found[k]): found[k] = fuel
    if len(found) != 1: return None
    k, fuel = found.popitem(); s = json.loads(k)
    if fuel: s["fuel"] = fuel
    return s

out, by_config, report, missing = {}, {}, [], []
found_by_key = {}
for car in sorted(catalog, key=lambda c: c["key"]):
    found = epa_for(car)
    if not found:
        missing.append(car["key"]); continue
    seen, versions = set(), []
    for r in sorted(found, key=lambda q: (["gas", "hybrid", "plugIn", "electric"].index(KIND.get(q["atvType"], "gas")), -int(q["year"]), label(q))):
        s = sticker(r); s["name"] = label(r)
        # The same version name with the same sticker numbers (for example in both model years) is listed once.
        shown = (s["name"], s.get("city"), s.get("highway"), s.get("combined"), s.get("rangeMiles"), s.get("mpge"), s.get("electricRangeMiles"))
        if shown in seen: continue
        seen.add(shown)
        versions.append(s)
    out[car["key"]] = {"years": sorted({int(r["year"]) for r in found}), "versions": versions}
    found_by_key[car["key"]] = found
    exact = 0
    for x in configs:
        if x["key"] != car["key"]: continue
        same_year = [q for q in found if q["year"] == str(x["year"])]
        s = None if other_power(car, x) else for_config(car, x, same_year)
        if s:
            by_config[f'{x["key"]}|{x["year"]}|{x["trim"]}|{x["drive"] or ""}|{x["body"] or ""}'] = s; exact += 1
    report.append(f"{car['key']} ({exact} configurations with one exact rating): " + "; ".join(f"{v['name']} {v.get('combined') or v.get('rangeMiles')}" for v in versions))

# ---- Models the EPA file does not list (checklist item 12): the manufacturer's own EPA estimates, or Jacob's
# "Est." figures. Kept in scripts/epa/not-in-epa-file.json and marked with their kind and source.
extra = json.load(open("scripts/epa/not-in-epa-file.json"))["models"]
for key, e in extra.items():
    assert key in {c["key"] for c in catalog}, f"{key} is not a model on the site"
    assert key not in out, f"{key} already has EPA data; remove it from not-in-epa-file.json"
    if e["kind"] == "estimate":
        out[key] = {"estimate": e["lines"]}
        missing.remove(key); continue
    versions = [{"kind": "plugIn", "name": v["name"], "combined": v.get("combined"), "mpge": v.get("mpge"),
                 "electricRangeMiles": v.get("electricRangeMiles")} for v in e["versions"]]
    out[key] = {"versions": versions, "source": e["source"], "sourceUrl": e["sourceUrl"], "note": e["note"]}
    missing.remove(key)
    for x in configs:
        if x["key"] != key: continue
        fits = [v for v in e["versions"] if (not v["trims"] or x["trim"] in v["trims"]) and v.get("year", x["year"]) == x["year"]]
        if len(fits) == 1:
            v = fits[0]
            by_config[f'{x["key"]}|{x["year"]}|{x["trim"]}|{x["drive"] or ""}|{x["body"] or ""}'] = {
                "kind": "plugIn", "combined": v.get("combined"), "mpge": v.get("mpge"), "electricRangeMiles": v.get("electricRangeMiles"), "source": e["source"]}
    report.append(f"{key} (from {e['source']}, not the EPA file): " + "; ".join(v["name"] for v in e["versions"]))

# ---- Every configuration gets a figure (Jacob, 2026-12-02: "Absolutely every vehicle configuration and vehicle card
# on the website MUST have mpg ... find reasonable substitutes"). A configuration without one exact rating gets an
# estimate, always labelled "Est." and never shown as an EPA rating:
#  * "leastEfficient": the model's EPA version with the lowest combined MPG (lowest MPGe for electric) among those
#    with the configuration's drivetrain and powertrain, so the figure never overstates the build.
#  * "owner": a model the EPA does not rate, from the unloaded owner figures in scripts/epa/not-in-epa-file.json.
def least_efficient(car_key, x):
    vs = [r for r in found_by_key.get(car_key, []) if r["year"] == str(x["year"])] or found_by_key.get(car_key, [])
    if not vs: return None
    d = [r for r in vs if x["drive"] and r["drive"] in DRV[x["drive"]]]
    vs = d or vs
    hyb = bool(HYB.search(x["trim"]))
    kinds = {KIND.get(r["atvType"], "gas") for r in vs}
    if hyb and kinds & {"hybrid", "plugIn"}: vs = [r for r in vs if KIND.get(r["atvType"], "gas") in ("hybrid", "plugIn")]
    elif not hyb and "gas" in kinds: vs = [r for r in vs if KIND.get(r["atvType"], "gas") == "gas"]
    # Special packages and police, municipal or cab-chassis versions only for a trim that names them.
    special = re.compile(r"ZR2|AT4X|AEV|Raptor|TRX|Tremor|Mud Terrain|Municipal|Cab Chassis|Police|Pursuit|FFV|Off[- ]?Road", re.I)
    plain = [r for r in vs if not special.search(r["model"]) or
             re.search(rf"\b{re.escape(special.search(r['model']).group(0))}\b", x["trim"], re.I)]
    vs = plain or vs
    doors = re.search(r"\b([24])[- ]?door", x["trim"], re.I)
    if doors: vs = [r for r in vs if re.search(rf"\b{doors.group(1)}(dr|-door)\b", r["model"], re.I)] or vs
    auto = [r for r in vs if not r["trany"].startswith("Manual")]
    vs = auto or vs
    score = lambda r: (num(r["comb08"]) or 999)
    worst = min(vs, key=lambda r: (score(r), label(r)))
    s = sticker(worst); s["estimate"] = "leastEfficient"; s["name"] = label(worst)
    return s

def owner_text(lines):
    first = lines[0]
    return "Est. " + " / ".join(f'{v.replace("-", "–")} {k.lower()}' for k, v in first["parts"]) + f' ({first["name"]})'

estimates = {}
car_by_key = {c["key"]: c for c in catalog}
for x in configs:
    sig = f'{x["key"]}|{x["year"]}|{x["trim"]}|{x["drive"] or ""}|{x["body"] or ""}'
    if sig in by_config: continue
    m_ = out.get(x["key"], {})
    if m_.get("estimate"):
        estimates[sig] = {"estimate": "owner", "text": owner_text(m_["estimate"])}
    elif not other_power(car_by_key[x["key"]], x):
        s = least_efficient(x["key"], x)
        if s: estimates[sig] = s
no_figure = [x for x in configs if f'{x["key"]}|{x["year"]}|{x["trim"]}|{x["drive"] or ""}|{x["body"] or ""}' not in by_config and
             f'{x["key"]}|{x["year"]}|{x["trim"]}|{x["drive"] or ""}|{x["body"] or ""}' not in estimates]
print(len(estimates), "configurations get an Est. figure;", len(no_figure), "have none:", sorted({x["key"] for x in no_figure}))

json.dump({"models": out, "configs": by_config, "estimates": estimates}, open("src/data/mpg.json", "w"), separators=(",", ":"), sort_keys=True)
open("scripts/epa/match-report.txt", "w").write(
    "EPA versions matched to each model (EPA version name, then combined MPG, or range in miles for electric).\n\n" + "\n".join(report) +
    "\n\nNo EPA record found (no MPG shown): " + ", ".join(missing) + "\n")
print(len(out), "of", len(catalog), "models matched;", len(by_config), "of", len(configs), "configurations with one exact rating;",
      len(missing), "models not in the EPA file:", ", ".join(missing))
