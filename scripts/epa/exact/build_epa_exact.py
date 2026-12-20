"""Exact EPA rating per configuration id for the newest brands (Alfa Romeo, Land Rover, Mitsubishi, Porsche, Volvo).
Thread "Add EPA ratings for new brands", 2026-12-20. Each configuration gets the ONE EPA row for its own engine,
drive and body (fueleconomy.gov file dated 2026-11-20), never a model-wide estimate. Anything without exactly one
row is listed as "todo" for a manufacturer lookup; nothing is guessed.
usage: python3 build_epa_exact.py <knewcar.us checkout> <out.json>
"""
import csv, json, re, sys, collections
site, outp = sys.argv[1], sys.argv[2]
rows = list(csv.DictReader(open(f"{site}/scripts/epa/fueleconomy-2026-2027.csv")))
F = ["make","model","year","trim","body","drive","power","status","id"]
cfgs = [c for c in (dict(zip(F, l.rstrip("\n").split("|"))) for l in open(f"{site}/scripts/catalog-export.txt") if l.strip()) if "id" in c]

def n(v):
    try: return int(float(v)) or None
    except: return None
def sticker(r):
    if r["atvType"] == "EV": s = {"kind":"electric","rangeMiles":n(r["range"]),"mpge":n(r["comb08"])}
    elif r["atvType"] == "Plug-in Hybrid": s = {"kind":"plugIn","city":n(r["city08"]),"highway":n(r["highway08"]),"combined":n(r["comb08"]),"mpge":n(r["combA08"]),"electricRangeMiles":n(r["rangeA"])}
    else: s = {"kind":"hybrid" if r["atvType"]=="Hybrid" and "MHEV" not in r["model"] and r["make"] not in ("Volvo","Land Rover") else "gas","city":n(r["city08"]),"highway":n(r["highway08"]),"combined":n(r["comb08"])}
    s = {k:v for k,v in s.items() if v}
    s["epaId"] = r["id"]; s["epaModel"] = f'{r["year"]} {r["make"]} {r["model"]}'
    return s
def epa(make, year, name, displ=None, manual=None):
    hit = [r for r in rows if r["make"]==make and r["year"]==str(year) and r["model"].strip().lower()==name.lower()
           and (displ is None or r["displ"]==displ) and (manual is None or r["trany"].startswith("Man")==manual)]
    return hit[0] if len(hit)==1 else None

# Land Rover engines, read from the catalog's own source descriptions (attributes.engine, horsepower), by id prefix.
LR = {}
def lr(cls, ids):
    for i in ids.split(): LR[i] = cls
lr("2.0", "140a4d69 02f4c5b1 ace0d78f f707146c")
lr("5.0", "2affa8b0 da9c54cb 5f76ac2d fa6a0f2c")
lr("octa", "919f4006 965b1dec a2cfcf01 b863b470")
lr("3.0", "2730dc13 3ae49f16 4d6779b6 56b86992 6297afd5 6a112948 78750c01 7ea0bbc9 a0e34a04 ba27cd35 eb2249a1 f031c4b6 fb95fc45 "
          "20e1c121 50b9980e 543b66f4 71767ced 9b73c990 c05ee682 dc35d5a1 dc4c12a0 ddc599ee ed3bee66 03b1398a 0641db90 29e725a4 7160d266 99da5368 f2b67479 "
          "093e52d6 21fc6580 27fc746e 4b91a854 4c9bd418 73b0c678 abfc6a31 f5edc821 141ecdc4 609a6f04 721c61a2 87a9cb5f 95acc461 a83e5a8c")
lr("rr-p400", "05fd3348 1c60c0cc 1d458814 512dcd0e 59d1a965 62994a1b 88c83a8c 8b09835f a4aae44f a9b29540 fe12d320")
lr("rr-p360", "042bff27 1e2e9574 4bbf9493 8af8a14a")
lr("phev", "1160d80d 35d0cd4e 56cf5731 f17a2ea3 ffb0971a 13d0483e 6993a368 e4d7c9ed f3bc8f7a 24311c3b 3c823e30 6812f278 b482b8b9 b7132d34 d8bca145 f7760d46 69c62e82 7178a2a4 ab526c84 bb5c7218")
lr("4.4", "049a72b1 129505dd 1c9c6083 1e9453f4 22707658 2763325b 30fa32d3 346b280a 4577cce3 51e969e0 5847c702 5ae25476 688109d9 7c9dc87f 7f57b2f0 871b3644 8c21c9ea 9aa76d01 aaa08458 d38ecf8f d8b49a24 f1afb65b f66c1771 f8fc663f "
          "06ddbd4e 18da37ce 1e6c0e43 48c38884 6f2c81f8 723f732f 93e92b8f 29c8b7f4 5cc98d81 7dce9f7b 850fbdb2 b2f572b5")
lr("ev", "d805ec0e 0cc97f19 4594844e 533c51e4 5efff022 7575ddb0 858934b7 c1af66db c2728fe4 cfb51636 f0198aa8 fde3e736")
HP = dict(p.split("=") for p in ("03b1398a=395 0641db90=395 093e52d6=360 141ecdc4=395 20e1c121=296 21fc6580=360 2730dc13=395 27fc746e=360 29e725a4=395 3ae49f16=395 4b91a854=360 4c9bd418=360 4d6779b6=395 50b9980e=395 543b66f4=395 56b86992=395 609a6f04=355 6297afd5=395 6a112948=395 7160d266=395 71767ced=395 721c61a2=355 73b0c678=360 78750c01=395 7ea0bbc9=395 87a9cb5f=355 95acc461=395 99da5368=395 9b73c990=395 a0e34a04=395 a83e5a8c=395 abfc6a31=360 ba27cd35=395 c05ee682=296 dc35d5a1=395 dc4c12a0=395 ddc599ee=395 eb2249a1=395 ed3bee66=395 f031c4b6=296 f2b67479=296 f5edc821=360 fb95fc45=395").split())

def land_rover(c):
    m, y, t, i = c["model"], c["year"], c["trim"], c["id"][:8]
    e = LR.get(i); hp = HP.get(i); lwb = "LWB" in t; sv = t.startswith("SV")
    if m in ("Range Rover Velar","Range Rover Evoque","Discovery Sport"): return None, "keep"
    if e in ("phev","ev","rr-p360"): return None, e
    if m == "Discovery": return epa("Land Rover", y, "Discovery" if e=="2.0" else "Discovery MHEV"), e
    if m == "Range Rover":
        if e == "rr-p400": return epa("Land Rover", y, "Range Rover P400 LWB MHEV" if lwb else "Range Rover P400 MHEV"), e
        if e == "4.4": return epa("Land Rover", y, "Range Rover "+("SV " if sv else "")+("LWB " if lwb else "")+"MHEV"), e
    if m == "Range Rover Sport":
        if e == "4.4": return epa("Land Rover", y, "Range Rover Sport SVR MHEV" if sv else "Range Rover Sport MHEV"), e
        if e == "3.0": return epa("Land Rover", y, "Range Rover Sport P360 MHEV" if hp=="355" else "Range Rover Sport P400 MHEV"), e+"/"+str(hp)
    if m.startswith("Defender"):
        size = "110" if m=="Defender OCTA" else m.split()[1]
        if e == "octa": return epa("Land Rover", y, "Defender 110 MHEV", "4.4"), e
        if e == "5.0": return epa("Land Rover", y, f"Defender {size}", "5.0"), e
        if e == "2.0": return epa("Land Rover", y, f"Defender {size}", "2.0"), e
        if "Trophy" in t: return epa("Land Rover", y, "Defender 110 Trophy MHEV"), e
        if "Outbound" in t: return epa("Land Rover", y, "Defender 130 Outbound"), e
        p = "P300" if hp=="296" else "P400"
        return (epa("Land Rover", y, f"Defender {size} {p} MHEV") or (epa("Land Rover", y, f"Defender {size} MHEV", "3.0") if p=="P400" else None)), e+"/"+p
    return None, "?"

def porsche(c):
    y, t = c["year"], c["trim"]
    name = t
    if "with MT Package" in t: return epa("Porsche", y, t.replace(" with MT Package",""), manual=True), "manual"
    if t == "911 GT3 with Touring Package": return epa("Porsche", y, "911 GT3 Touring", manual=None), "touring"
    if c["model"] == "Cayenne Electric": return epa("Porsche", 2026, t), "EPA lists it as model year 2026"
    if t in ("Macan Electric", "Macan 4 Electric"): return epa("Porsche", y, t + " 20in Wheels"), ""   # 20-inch wheels are standard (porsche.com, 2026-12-20)
    if t == "911 GT3": return epa("Porsche", y, t, manual=False), ""                                    # PDK is standard; the manual is a no-cost option
    r = epa("Porsche", y, name)
    return r, ""

def volvo(c):
    m, y, t = c["model"], c["year"], c["trim"]
    eng = t.split()[0]
    if m == "V60 Cross Country": return epa("Volvo", y, "V60CC B5 AWD"), ""
    if m == "XC40" and eng == "B4": return None, "keep"
    if m in ("XC60","XC90","XC40"):
        return epa("Volvo", y, f"{m} {eng} {'FWD' if 'FWD' in t else 'AWD'}"), eng
    if m == "EX40": return epa("Volvo", y, "EX40 Twin" if t.startswith("Twin") else "EX40"), ""
    if m == "EX30":
        if "Cross Country" in t: return None, "wheels"
        return epa("Volvo", y, "EX30 Twin Performance" if t.startswith("Twin") else "EX30 Single motor extended range"), ""
    return None, "wheels"

def mitsubishi(c):
    m, y, t, d = c["model"], c["year"], c["trim"], c["drive"]
    awd = bool(re.search(r"AWC", t)) or d in ("AWD","FOUR_WD","4WD")
    two = "2WD" in t or d == "FWD"
    if m == "Outlander" and (awd != two): return epa("Mitsubishi", y, "Outlander 4WD" if awd else "Outlander 2WD"), ""
    if m == "Outlander Sport" and y == "2026" and not two: awd = True   # the EPA lists the 2026 Outlander Sport with all-wheel drive only
    if m == "Outlander Sport" and (awd != two):
        return (epa("Mitsubishi", y, "Outlander Sport 4WD", "2.4" if t.startswith("2.4") else "2.0") if awd else epa("Mitsubishi", y, "Outlander Sport 2WD")), ""
    if m in ("Outlander PHEV",): return epa("Mitsubishi", y, "Outlander PHEV"), ""
    return None, "keep" if m in ("Eclipse Cross","Eclipse Sportback") else f"drive={d!r}"

def alfa(c):
    if c["model"] == "Giulia": return epa("Alfa Romeo", c["year"], "Giulia AWD" if c["drive"]=="AWD" else "Giulia"), c["drive"]
    return None, "keep"

def mercedes(c):
    y, t = c["year"], c["trim"]
    if "4-door" in t or "Maybach" in t: return None, "body"      # the EPA's names do not tell the 4-door GT apart safely
    low = t.lower()
    body = "convertible" if "cabriolet" in low else "coupe" if "coupe" in low else "suv" if "suv" in low else "sedan"
    def norm(x, amg):
        x = x.lower().replace("technology", "tech").replace("+", " plus ")
        x = re.sub(r"\b(sedan|suv|coupe|cabriolet|convertible|hybrid|mercedes-?)\b", " ", x)
        if amg: x = re.sub(r"4matic|plus", " ", x)
        return re.sub(r"[^a-z0-9]", "", x)
    amg = "amg" in low
    want = norm(t, amg)
    hits = []
    for r in rows:
        if r["make"] != "Mercedes-Benz" or r["year"] != y: continue
        m = re.match(r"^(.*?)(?:\((.*)\))?$", r["model"].strip())
        base, tag = m.group(1), (m.group(2) or "").lower()
        if not tag and re.search(r"\bcoupe$", base.lower().strip()): tag = "coupe"
        if norm(base, amg) != want: continue
        if tag and tag not in ("coupe", "convertible", "suv"): return None, "wheels"
        hits.append((tag, r))
    exact = [r for tag, r in hits if tag == body] or [r for tag, r in hits if not tag and body in ("sedan", "suv", "coupe")]
    if body == "coupe" and not [1 for tag, r in hits if tag == "coupe"] and "CLA" not in t: exact = []
    return (exact[0] if len(exact) == 1 else None), "name"

def genesis(c):
    m, y, t = c["model"], c["year"], c["trim"]
    d = re.match(r"(\d\.\d)T", t)
    if m not in ("G70", "G80", "G90", "GV70", "GV80") or not d: return None, "keep" if not d else "body"
    if "E-SC" in t: return None, "e-sc"
    drive = "AWD" if "AWD" in t else "RWD" if "RWD" in t else None
    return (epa("Genesis", y, f"{m} {drive}", d.group(1)) if drive else None), "engine"

# GM engine order codes read from the catalog's source reference (LSY 2.0L turbo, LGX 3.6L V6, L3T 1.3L, LBP 1.2L), by id prefix.
GM_ENGINE = {"0a52c122": "2.0", "62c30665": "2.0", "8d757ca5": "2.0", "a1115cb8": "2.0",
             "0e8112a6": "2.0", "2f28157d": "2.0", "47243b22": "2.0", "8caf145b": "2.0", "56625fce": "3.6", "af1b1a5c": "3.6", "eb644363": "3.6",
             "09cb2c9b": "1.3", "cc1955c7": "1.3", "eaf8b84d": "1.3", "ad699c68": "1.2"}
# Chrysler front-wheel-drive builds (model code RUC...; all-wheel drive is RUF...), by id prefix.
CHRYSLER_FWD = set("0de62f87 3e3189e1 45c5b773 10e12c4b 22092e46 39faae9a 6117f879 e40028f9".split())

def chrysler(c):
    if c["id"][:8] in CHRYSLER_FWD: return epa("Chrysler", c["year"], c["model"], "3.6"), ""
    return None, "keep"

def cadillac(c):
    m, y, t, d = c["model"], c["year"], c["trim"], c["drive"].lower()
    e = GM_ENGINE.get(c["id"][:8])
    if m == "CT5 V-SERIES" and t == "V-SERIES" and d == "rwd": return epa("Cadillac", y, "CT5 V", "3.0"), ""
    if e and m == "CT5": return epa("Cadillac", y, "CT5 AWD" if d == "awd" else "CT5", e), ""
    if e and m == "XT5" and d in ("awd", "fwd"): return epa("Cadillac", y, f"XT5 {d.upper()}", e), ""
    if m in ("ESCALADE", "ESCALADE ESV"):       # the EPA lists the Escalade and the longer ESV as one vehicle
        if t == "V-SERIES": return epa("Cadillac", y, "Escalade V AWD"), ""
        return (epa("Cadillac", y, "Escalade 4WD") if d == "four_wd" else epa("Cadillac", y, "Escalade 2WD") if d == "rwd" else None), "drive"
    # Electric models: the 11 kW charger is the standard one.
    if m == "LYRIQ" and t != "V-SERIES":
        if d == "rwd": return epa("Cadillac", y, "LYRIQ (11 kW Charger)") or epa("Cadillac", y, "LYRIQ 11kW Charger"), ""
        if d == "awd" and y == "2027": return epa("Cadillac", y, "LYRIQ AWD 11kW Charger"), ""
    if m == "OPTIQ" and t == "V-SERIES": return epa("Cadillac", y, "OPTIQ AWD V SERIES 11 kW Charger") or epa("Cadillac", y, "OPTIQ AWD V SERIES 11kW Charger"), ""
    if m == "VISTIQ": return epa("Cadillac", y, "VISTIQ 11kW Charger"), ""
    return None, "engine"

def dodge(c):
    m, y, t = c["model"], c["year"], c["trim"]
    if m != "Durango" or c["drive"].lower() != "awd": return None, "tires" if "Daytona" in t else "not listed"
    displ = "6.2" if "Hellcat" in t else "6.4" if "392" in t else "5.7" if "HEMI" in t else "3.6"
    return epa("Dodge", y, "Durango AWD", displ), ""

def acura(c):
    m, y, t = c["model"], c["year"], c["trim"].replace("®", "")
    if c["drive"].lower() == "awd" and m == "MDX": return epa("Acura", y, "MDX AWD Type-S" if "Type S" in t else "MDX AWD"), ""
    if c["drive"].lower() == "awd" and m == "RDX": return epa("Acura", y, "RDX AWD A-SPEC" if "A-Spec" in t else "RDX AWD"), ""
    if m == "Integra" and t == "Type S": return epa("Acura", y, "Integra", "2.0"), ""
    if m == "Integra" and t == "Integra": return epa("Acura", y, "Integra", "1.5"), ""
    return None, "transmission"

def buick(c):
    d = c["drive"].lower()
    e = GM_ENGINE.get(c["id"][:8])
    if e and c["model"] == "Encore GX" and d == "fwd": return epa("Buick", c["year"], "Encore GX FWD FFV" if e == "1.2" else "Encore GX FWD", e), ""
    if c["model"] == "Encore GX Limited" and d in ("awd", "fwd"): return epa("Buick", c["year"], f"Encore GX {d.upper()}"), ""
    return None, "engine"

def tesla(c):
    m, y, t = c["model"], c["year"], c["trim"]
    name = {"Performance": f"{m} Performance", "Long Range AWD": f"{m} Long Range AWD", "Long Range RWD": f"{m} Long Range RWD",
            "Base AWD": f"{m} AWD", "Base RWD": f"{m} RWD"}.get(t)
    return (epa("Tesla", y, name) if name else None), "name"

RULES = {"Land Rover": land_rover, "Porsche": porsche, "Volvo": volvo, "Mitsubishi": mitsubishi, "Alfa Romeo": alfa, "Mercedes-Benz": mercedes, "Genesis": genesis,
         "Cadillac": cadillac, "Dodge": dodge, "Acura": acura, "Buick": buick, "Chrysler": chrysler, "Tesla": tesla}
have = set(json.load(open(sys.argv[3]))) if len(sys.argv) > 3 else set()   # ids that already carry an exact rating
out, todo = {}, collections.defaultdict(list)
for c in cfgs:
    if c.get("make") not in ("Land Rover", "Porsche", "Volvo", "Mitsubishi", "Alfa Romeo") and c.get("id") in have: continue
    f = RULES.get(c["make"])
    if not f: continue
    r, why = f(c)
    if r: out[c["id"]] = {**sticker(r), **({"note": why} if why.startswith("EPA lists") else {})}
    elif why != "keep": todo[(c["make"], c["model"], c["year"], why)].append(f'{c["trim"]}:{c["id"][:8]}')
json.dump({"exact": out, "todo": {" | ".join(k): v for k, v in sorted(todo.items())}}, open(outp, "w"), indent=1, sort_keys=True)
print(len(out), "exact;", sum(map(len, todo.values())), "todo")
if "-v" in sys.argv:
    for k, v in sorted(todo.items()): print(" ", *k, len(v), "::", "; ".join(v)[:400])
