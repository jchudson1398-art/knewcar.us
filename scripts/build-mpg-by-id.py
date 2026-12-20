"""Builds src/data/mpg-by-id.json: a fuel economy line, by configuration id, for the configurations that
scripts/build-mpg.py leaves without one. Run it after build-mpg.py.

Why: every configuration card must show MPG (Jacob, 2026-12-02, flag R-53; again 2026-12-15: the car's own EPA
rating, or a figure labelled "Est." where the EPA has none, including the Ram 2500 and 3500 estimates).

Three sources, in this order, each recorded with the line it gives (scripts/epa/match-report-by-id.txt):

  1. The app's file (src/data/mpg-app-brands.json), matched by configuration id, so the match is exact:
     its EPA rows are shown as "EPA"; its estimates are shown as "Est." (the least efficient EPA version, or the
     unloaded owner figure for heavy-duty trucks and vans the EPA does not rate).
  2. One EPA row in scripts/epa/fueleconomy-2026-2027.csv for the same model year whose name states the same
     version (for example "G 580 with EQ Technology"): shown as "EPA".
  3. A labelled estimate from EPA rows of the same model year: the least efficient of the rows that fit, when
     more than one does (wheel sizes); or the row for the same car under the EPA's own name, where the EPA does
     not list the body the site sells (Escalade ESV as the Escalade, GV80 Coupe as the GV80, Encore GX Limited as
     the Encore GX). Always shown as "Est.".

It also replaces the model-wide estimate for the look-alike configurations that scripts/config-notes.txt tells
apart by transmission (GR86, BRZ, GR Corolla, GR Supra, WRX, Integra, Elantra N, CT5-V Blackwing): each takes the
EPA row for its own transmission. One row for its model year is shown as "EPA"; several rows give the least
efficient as "Est."; where the EPA has no row for that model year yet, the other model year's row is "Est.".

Nothing is invented: a configuration no rule fits keeps no line, shows "No EPA rating yet", and is listed at the
end of the report for Jacob.
"""
import csv, json, re

rows = [r for r in csv.DictReader(open("scripts/epa/fueleconomy-2026-2027.csv"))]
configs = json.load(open("src/data/configs.json"))
main = json.load(open("src/data/mpg.json"))
app = json.load(open("src/data/mpg-app-brands.json"))
key_of = lambda c: f'{c["key"]}|{c["year"]}|{c["trim"]}|{c["drive"] or ""}|{c["body"] or ""}'
todo = [c for c in configs if key_of(c) not in main["configs"] and key_of(c) not in main.get("estimates", {})]

def sticker(r):
    n = lambda v: int(float(v)) if v and float(v) else None
    if r["atvType"] in ("EV", "FCV"):
        s = {"kind": "electric", "rangeMiles": n(r["range"]), "mpge": n(r["comb08"])}
        if r["atvType"] == "FCV": s["fuel"] = "hydrogen"
        return s
    return {"kind": "hybrid" if r["atvType"] == "Hybrid" else "gas", "city": n(r["city08"]), "highway": n(r["highway08"]), "combined": n(r["comb08"])}

def epa(make, year, pattern):
    return [r for r in rows if r["make"] == make and r["year"] == str(year) and re.fullmatch(pattern, r["model"].strip(), re.I)]

def rule(c):
    """(EPA rows that fit, how the line is labelled when one row fits, why) for one configuration, or None."""
    k, y, t, d = c["key"], c["year"], c["trim"], c["drive"]
    if k == "lexus-es" and (m := re.match(r"ES (350e|500e)\b", t)):
        return epa("Lexus", y, rf"ES {m.group(1)}( AWD)? \(\d+ inch Wheels\)"), "epa", "the EPA rates this version with two wheel sizes"
    if k == "dodge-charger" and t.startswith("Daytona Scat Pack"):
        return epa("Dodge", y, r"Charger Daytona Scat Pack AWD .*"), "epa", "the EPA rates this version with several tire sizes"
    if k == "mercedes-benz-g-class-suv" and t.startswith("G 580"):
        return epa("Mercedes-Benz", y, r"G 580 with EQ Technology"), "epa", ""
    if k == "toyota-mirai":
        return epa("Toyota", y, r"Mirai"), "epa", ""
    if k in ("mercedes-benz-cla-coupe", "mercedes-benz-cla-sedan"):
        name = {"CLA 250 Coupe": r"CLA250", "CLA 250 4MATIC Coupe": r"CLA250 4matic", "AMG CLA 35 Coupe": r"AMG CLA35 4matic",
                "CLA 220 Hybrid Sedan": r"CLA 220", "CLA 250+ ELECTRIC Sedan": r"CLA250 Plus with EQ Tech( \(R22\))?",
                "CLA 250+ with EQ Technology": r"CLA250 Plus with EQ Tech( \(R22\))?",
                "CLA 350 4MATIC ELECTRIC Sedan": r"CLA350 4matic with EQ Tech", "CLA 350 4MATIC with EQ Technology": r"CLA350 4matic with EQ Tech"}.get(t)
        return (epa("Mercedes-Benz", y, name), "est", "the EPA lists the CLA by version name, not by body") if name else None
    if k == "mercedes-benz-mercedes-amg-gt-4-door-coupe" and (m := re.fullmatch(r"AMG GT (43|53|63) 4-door Coupe", t)):
        return epa("Mercedes-Benz", y, rf"AMG GT {m.group(1)} 4matic Plus"), "est", "the EPA's AMG GT row that is not marked (coupe)"
    if k == "cadillac-escalade-esv":
        name = r"Escalade V AWD" if "V-SERIES" in t.upper() else {"4WD": r"Escalade 4WD", "RWD": r"Escalade 2WD"}.get(d, r"Escalade (2WD|4WD)")
        return epa("Cadillac", y, name), "est", "the EPA rates the Escalade and does not list the ESV separately"
    if k == "buick-encore-gx-limited":
        return epa("Buick", y, {"FWD": r"Encore GX FWD", "AWD": r"Encore GX AWD"}.get(d, r"Encore GX (FWD|AWD)")), "est", "the EPA's Encore GX row for this drivetrain"
    if k == "genesis-gv80-coupe":
        return epa("Genesis", y, r"GV80 MHEV" if "E-SC" in t.upper() else r"GV80 AWD"), "est", "the EPA rates the GV80 and does not list the Coupe separately"
    return None

out, report, left = {}, [], []
for c in todo:
    i, name = c["id"], f'{c["year"]} {c["key"]} | {c["trim"]} | {c["drive"] or "-"}'
    if i in app["byConfiguration"]:
        out[i] = {k: v for k, v in app["byConfiguration"][i].items() if k != "fuel"}
        report.append(f"EPA   {name} <- app file, EPA row matched by id")
    elif i in app["estimatesByConfiguration"]:
        e = app["estimatesByConfiguration"][i]
        out[i] = {k: v for k, v in e.items() if k != "fuel"}
        report.append(f"Est.  {name} <- app file: {'owner-reported, unloaded' if e['estimate'] == 'owner' else 'least efficient EPA version: ' + e.get('name', '')}")
    else:
        found = rule(c)
        fits = found[0] if found else []
        if not fits: left.append(name); continue
        fits = sorted(fits, key=lambda r: float(r["comb08"]))
        r = fits[0]
        s = sticker(r)
        exact = found[1] == "epa" and len({json.dumps(sticker(x), sort_keys=True) for x in fits}) == 1
        if not exact: s["estimate"] = "leastEfficient" if len(fits) > 1 else "sameCar"
        s["name"] = r["model"].strip()
        out[i] = s
        report.append(f"{'EPA  ' if exact else 'Est. '} {name} <- EPA {r['year']} {r['make']} {r['model'].strip()} (id {r['id']})" + (f"; of {len(fits)} rows, the least efficient" if len(fits) > 1 else "") + (f"; {found[2]}" if found[2] else ""))

# Look-alikes told apart by transmission: the EPA row for that transmission.
BY_GEARBOX = {"toyota-gr86": ("Toyota", r"GR 86"), "subaru-brz": ("Subaru", r"BRZ"), "toyota-gr-corolla": ("Toyota", r"GR Corolla"),
              "toyota-gr-supra": ("Toyota", r"GR Supra"), "subaru-wrx": ("Subaru", r"WRX"), "hyundai-elantra-n": ("Hyundai", r"Elantra N"),
              "cadillac-ct5-v-series": ("Cadillac", r"CT5 V"), "acura-integra": ("Acura", r"Integra A-Spec")}
swapped = 0
for c in configs:
    note = c.get("note", "")
    gearbox = "Manual" if "manual" in note else "Automatic" if ("automatic" in note or "CVT" in note) else None
    if c["key"] not in BY_GEARBOX or not gearbox or key_of(c) in main["configs"]: continue
    if c["key"] == "acura-integra" and "A-Spec" not in c["trim"]: continue
    make, pattern = BY_GEARBOX[c["key"]]
    fits, other_year = [r for r in epa(make, c["year"], pattern) if r["trany"].startswith(gearbox)], False
    if not fits:
        fits, other_year = [r for y in (c["year"] + 1, c["year"] - 1) for r in epa(make, y, pattern) if r["trany"].startswith(gearbox)], True
    if not fits: continue
    fits = sorted(fits, key=lambda r: float(r["comb08"]))
    r, s = fits[0], sticker(fits[0])
    exact = not other_year and len({json.dumps(sticker(x), sort_keys=True) for x in fits}) == 1
    if not exact: s["estimate"] = "sameCar" if len(fits) == 1 or other_year else "leastEfficient"
    s["name"] = f'{r["model"].strip()}, {r["trany"]}'
    out[c["id"]] = s; swapped += 1
    report.append(f"{'EPA  ' if exact else 'Est. '} {c['year']} {c['key']} | {c['trim']} | {note} <- EPA {r['year']} {r['make']} {r['model'].strip()}, {r['trany']} (id {r['id']})"
                  + ("; the EPA has no row for this model year yet" if other_year else f"; of {len(fits)} rows, the least efficient" if len(fits) > 1 else ""))
print(swapped, "look-alikes now use the EPA row for their own transmission")

# Look-alikes told apart only by their engine note (scripts/config-notes.txt): an electric or plug-in Land Rover or
# Porsche shares its name line with a gas one, so the model-wide figure would be the gas engine's. Those show no
# figure ("No EPA rating yet") rather than a gas one (2026-12-20).
ELECTRIFIED_NOTE = re.compile(r"electric|plug-in|e-hybrid|PHEV", re.I)
for x in configs:
    if x["key"].startswith(("land-rover-", "porsche-", "alfa-romeo-")) and ELECTRIFIED_NOTE.search(x.get("note") or "") \
            and x["id"] not in out:
        out[x["id"]] = {"none": True}
        report.append(f'{x["key"]} {x["year"]} {x["trim"]} ({x["note"]}): no figure, its note says it is not the gas version')
json.dump(out, open("src/data/mpg-by-id.json", "w"), indent=0, sort_keys=True)
open("scripts/epa/match-report-by-id.txt", "w").write(
    "Fuel economy lines added by configuration id (scripts/build-mpg-by-id.py). EPA file dated 2026-11-20.\n\n"
    + "\n".join(sorted(report)) + f"\n\nNo line: {len(left)} configurations. Each shows \"No EPA rating yet\".\n" + "\n".join(sorted(left)) + "\n")
print(len(todo), "configurations had no line;", len(todo) - len(left), "now have one;", len(left), "still have none")
