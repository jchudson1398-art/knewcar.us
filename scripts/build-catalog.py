"""Builds src/data/catalog.json, the website's snapshot of the cars KnewCar shows.

Input: a rows file exported from the catalog (one line per model, latest model year with a published photo):
  make|model|year|body_style|trim_count|...   plus a JSON list of body categories in the same order, resolved
with the app's own rule (vehicle-intelligence-platform supabase/functions/_shared/catalog/body_category.ts).
Photos are saved separately as public/img/cars/<key>.webp. No prices, payments or offers are exported.

Verified current MSRP per trim (destination excluded) comes from scripts/msrp.txt, in the same trim order.
Trims and the number of configurations the app has for each model come from scripts/trims.txt (same export).

usage: python3 scripts/build-catalog.py rows.txt categories.json
"""
import json, re, sys

rows = [l.split("|") for l in open(sys.argv[1]).read().strip().split("\n") if not l.startswith("#")]
cats = json.load(open(sys.argv[2]))
slug = lambda s: re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")

# Powertrain: from the catalog where it records one, else from the manufacturer's own model name.
ELECTRIC = {"Honda Prologue", "Hyundai IONIQ 5", "Hyundai IONIQ 5 N", "Hyundai IONIQ 9", "Toyota bZ", "Toyota bZ Woodland",
            "Toyota C-HR", "Volkswagen ID.4",
            # Electric-only models whose powertrain the catalog does not record yet:
            "Chevrolet Bolt", "Nissan Nissan LEAF", "Ford Mustang Mach-E", "Subaru Solterra", "Subaru Trailseeker",
            "Subaru Uncharted", "Jeep Jeep Recon",
            # Brands added 2026-12-11. The catalog records no powertrain for them, so only electric-only models are
            # listed: Tesla; models the EPA file (scripts/epa) lists only as electric; and Cadillac's Escalade IQ.
            # Names that say it themselves (e-tron, EQE/EQS, Electric, Electrified, EV) are caught by the rule below.
            "Tesla Cybertruck", "Tesla Model 3", "Tesla Model Y", "BMW i3", "BMW i4", "BMW i5", "BMW i7", "BMW iX3",
            "Cadillac LYRIQ", "Cadillac OPTIQ", "Cadillac VISTIQ", "Cadillac ESCALADE IQ", "Cadillac ESCALADE IQL",
            "Genesis GV60", "Genesis GV60 Magma", "Lexus RZ", "Lexus TZ",
            # Mitsubishi (2026-12-20): the catalog names the Eclipse Sportback's only trim "EV".
            "Mitsubishi Eclipse Sportback",
            # Porsche (2026-12-20): the Taycan is sold only as an electric car (the EPA file lists it only as EV).
            "Porsche Taycan",
            # Volvo (2026-12-20): the EX models are sold only as electric cars.
            "Volvo EX30", "Volvo EX40", "Volvo EX60", "Volvo EX90"}
HYBRID = {"Honda Prelude", "Toyota Camry", "Toyota Land Cruiser", "Toyota Prius", "Toyota RAV4", "Toyota Sequoia",
          "Toyota Sienna", "Toyota Toyota Crown", "Toyota Toyota Crown Signia"}
HYBRID_AVAILABLE = {"Ford Maverick", "Honda Accord", "Honda Civic", "Honda CR-V", "Mazda CX-50", "Mazda CX-70",
                    "Mazda CX-90", "Toyota 4Runner", "Toyota Corolla", "Toyota Corolla Cross", "Toyota Grand Highlander",
                    "Toyota Highlander", "Toyota Tacoma", "Toyota Tundra", "Hyundai SONATA"}

HYBRID_EXTRA = {"Mitsubishi Outlander PHEV"}   # 2026-12-20: plug-in hybrid by its own name ("PHEV")
def fuel(make, model):
    full = f"{make} {model}"
    if full in ELECTRIC or re.search(r"(^| )EV\d*( |$)|^EV\d|e-tron|(^| )EQ[A-Z]( |$)|Electric|Electrified", model): return "Electric"
    if full in HYBRID or full in HYBRID_EXTRA or re.search(r"hybrid|i-force max", model, re.I): return "Hybrid"
    if full in HYBRID_AVAILABLE: return "Hybrid available"
    return None

DT = {"a": "AWD", "f": "FWD", "r": "RWD", "4": "4WD"}
trims = {}
for l in open("scripts/trims.txt").read().strip().split("\n"):
    if l.startswith("#"): continue
    mk, md, total, years, ts = l.split("|")
    trims[(mk, md)] = {"configs": int(total), "years": [int(y) for y in years.split(",")],
                       "trims": [{"name": t.split("~")[0], "drive": [DT[c] for c in t.split("~")[1]]} for t in ts.split(";")]}

msrp = {}
for l in open("scripts/msrp.txt").read().strip().split("\n"):
    if l.startswith("#"): continue
    mk, md, vals = l.split("|")
    msrp[(mk, md)] = [int(v) if v else None for v in vals.split(",")]
for key, t in trims.items():
    prices = msrp[key]
    assert len(prices) == len(t["trims"]), f"MSRP count does not match trim count for {key}"
    for trim, price in zip(t["trims"], prices): trim["msrp"] = price
    known = [x for x in prices if x]
    t["msrpFrom"], t["msrpTo"] = (min(known), max(known)) if known else (None, None)

import os, glob
# Curb weight per trim from scripts/weights/*.txt (manufacturer sites; third-party where the manufacturer does not
# publish one). A trim can have several published weights (drivetrain, cab, bed): the lightest and heaviest are kept.
weights = {}
for path in sorted(glob.glob("scripts/weights/*.txt")):
    for l in open(path).read().strip().split("\n"):
        if l.startswith("#") or not l.strip(): continue
        mk, md, _yr, trim, _drive, lb, _url, note = l.split("|", 7)
        if not lb: continue
        w = weights.setdefault((mk, md, trim), {"lbs": [], "third": False})
        w["lbs"].append(int(lb))
        w["third"] = w["third"] or note.startswith("THIRD_PARTY")
out = []
for (make, model, year, _bs, ntrims, *_), cat in zip(rows, cats):
    display = model[len(make) + 1:] if model.lower().startswith(make.lower() + " ") else model
    key = f"{slug(make)}-{slug(model)}"
    # A trim has its own photo when scripts/fetch-trim-photos.py saved one for it.
    for trim in trims[(make, model)]["trims"]:
        trim["photo"] = os.path.exists(f"public/img/trims/{key}--{slug(trim['name'].replace('+', ' plus '))}.webp")
        w = weights.get((make, model, trim["name"]))
        if w: trim["lbMin"], trim["lbMax"], trim["lbThird"] = min(w["lbs"]), max(w["lbs"]), w["third"]
    out.append({"key": key, "make": make, "model": display, "year": int(year),
                "type": cat, "fuel": fuel(make, model), **trims[(make, model)]})
json.dump(out, open("src/data/catalog.json", "w"), indent=1)
print(sum(c["configs"] for c in out), "configurations;", len(out), "models;", sorted({c["type"] or "none" for c in out}))
