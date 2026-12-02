"""Standard wheels (and tire type) per BMW model code and year, from the BMW configurator captures saved during BMW
onboarding (vehicle-intelligence-platform docs/evidence/bmw-onboarding-2026-10-24/stage-a/inputs/catalog). Used to
pick the EPA rating of BMW's electric models, which the EPA rates per wheel size (Jacob, 2026-12-02: use the standard
equipment). A capture whose standard wheel is staggered (for example 20/21") or not stated is left out.

usage: python3 scripts/bmw-standard-wheels.py ../vehicle-intelligence-platform
"""
import glob, gzip, json, re, sys

root = sys.argv[1]
out = {}
for f in sorted(glob.glob(f"{root}/docs/evidence/bmw-onboarding-2026-10-24/stage-a/inputs/catalog/*.json.gz")):
    d = json.load(gzip.open(f))
    m, cfg = d.get("model") or {}, d.get("configuration") or {}
    code, year = m.get("code") or cfg.get("modelCode"), m.get("year")
    if not code or not year: continue
    sel = [w["code"] for w in cfg.get("wheels") or [] if w.get("isSelected")]
    names = [re.sub(r"<[^>]+>", "", (d.get("optionDetails") or {}).get(c, {}).get("name", "")) for c in sel]
    if len(names) != 1: continue
    inch = re.match(r'\s*(\d{2})"', names[0])
    if not inch: continue                      # staggered sizes like 20/21" or no size stated
    tires = "Summer" if "Summer" in names[0] else "All-Season" if re.search(r"All[- ]Season", names[0]) else None
    k = f"{year}|{code}"
    v = {"inches": inch.group(1), "tires": tires, "wheel": names[0].strip(), "capture": f.rsplit("/", 1)[-1]}
    if k in out and (out[k]["inches"], out[k]["tires"]) != (v["inches"], v["tires"]):
        out[k] = None                          # captures disagree: leave it out
    elif k not in out:
        out[k] = v
out = {k: v for k, v in sorted(out.items()) if v}
json.dump(out, open("scripts/epa/bmw-standard-wheels.json", "w"), indent=1, sort_keys=True)
print(len(out), "BMW model codes with one standard wheel")
