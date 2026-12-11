"""Writes scripts/catalog-categories.json: the body type (SUV, Sedan, Truck ...) of each model in scripts/catalog-rows.txt.

Sources, in this order; the first that answers wins, and scripts/body-type-sources.txt records which one did:
 1. app   The app's own rule and evidence list, read from a copy of the app repository's
          supabase/functions/_shared/catalog/body_category_registry.ts (vehicle-intelligence-platform, branch main):
          exact make and model, and the body style or trim of the model's card photo when the list has a rule that
          narrow (a trim rule wins over a body-style rule, which wins over the model rule).
 2. catalog  What the catalog itself says about the configuration on the model's card photo (the same configuration
          the app rule looks at, so a model with coupes and convertibles follows its card, like the Corvette):
          the manufacturer's body style in its attributes (scripts/catalog-body-attributes.txt: BMW, Mercedes-Benz,
          Lexus), else a body word in the catalog's model name ("C-Class Sedan", "GLC SUV", "SL Roadster").
 3. epa   The EPA file (scripts/epa). The kept extract has no size-class column and fueleconomy.gov could not be
          reached on 2026-12-11, so only this is used: every EPA version matched to the model (src/data/mpg.json,
          from scripts/build-mpg.py) names the same body, for example "S5 Sport Sedan".
 4. reviewed  scripts/body-types-reviewed.txt: one line per model with its basis, for Jacob to check.
A model none of these settles gets no body type (null): nothing is guessed, and the type buttons on Explore leave
it out. Wagons and four-door "Gran Coupe" / "Sportback" cars have no matching site type and stay without one.

usage: python3 scripts/body-categories.py path/to/body_category_registry.ts
"""
import json, re, sys

text = open(sys.argv[1]).read()
field = lambda block, name: (re.search(name + r':\s*(?:"((?:[^"\\]|\\.)*)"|(null))', block) or [None, None])[1]
rules = {}
for block in re.findall(r"\{\s*make:.*?\n  \}", text, re.S):
    r = {k: field(block, k) for k in ("make", "model", "scope", "bodyStyle", "trim", "category", "status")}
    assert r["make"] and r["model"] and r["scope"] in ("MODEL", "BODY_STYLE", "TRIM"), block[:200]
    rules[(r["make"], r["model"], r["scope"], r["bodyStyle"] if r["scope"] == "BODY_STYLE" else r["trim"] if r["scope"] == "TRIM" else None)] = r
assert len(rules) == len(re.findall(r"\bmake:", text)), "could not read every rule"

# The trim of each model's card photo is the first trim in scripts/trims.txt order; the raw trim name is in configs.txt.
first_trim = {}
for l in open("scripts/configs.txt").read().strip().split("\n"):
    if l.startswith("#"): continue
    make, model, year, trims = l.split("|")
    first_trim.setdefault((make, model), {})[year] = [t.split("~")[0] for t in trims.split(";")]

TYPES = {"SUV", "Truck", "Sedan", "Hatchback", "Minivan", "Coupe", "Convertible", "Van"}
WORDS = {"sedan": "Sedan", "suv": "SUV", "coupe": "Coupe", "convertible": "Convertible", "cabriolet": "Convertible",
         "roadster": "Convertible", "hatchback": "Hatchback", "minivan": "Minivan", "pickup": "Truck"}
def by_word(text):
    """The one site type a name states, or None when it states none or more than one."""
    if re.search(r"gran coupe", text, re.I): return None      # BMW's four-door "Gran Coupe" is not a site type
    found = {WORDS[w] for w in re.findall(r"[a-z]+", text.lower()) if w in WORDS}
    return found.pop() if len(found) == 1 else None

reviewed, word_map = {}, {}
for l in open("scripts/body-types-reviewed.txt").read().strip().split("\n"):
    if l.startswith("#") or not l.strip(): continue
    make, model, cat, basis = l.split("|", 3)
    assert cat in TYPES and basis.strip(), l
    if make == "=": word_map[model] = cat
    else: reviewed[(make, model)] = cat
attrs = {}
for l in open("scripts/catalog-body-attributes.txt").read().strip().split("\n"):
    if not l.startswith("#"): attrs[l.split("|")[0]] = l.split("|")[5]
# The configurations behind each model's card photo: same model, latest year, same photo.
export = [l.split("|") for l in open("scripts/catalog-export.txt").read().strip().split("\n") if not l.startswith("#")]
import json as _json, os
mpg = _json.load(open("src/data/mpg.json"))["models"] if os.path.exists("src/data/mpg.json") else {}
slug = lambda s: re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")

def from_catalog(make, model, year, path):
    values = {attrs[e[8]] for e in export if e[0] == make and e[1] == model and e[2] == year and e[9] == "hero/" + path and attrs.get(e[8])}
    cats = set()
    for v in values:
        parts = [p.strip() for p in v.split(",")]
        hit = {word_map.get(p) or (p.title() if p.title() in TYPES else "SUV" if p == "SUV" else None) for p in parts} - {None}
        cats |= hit or {None}
    if len(cats) == 1 and None not in cats: return cats.pop()
    return None if values else by_word(model)

def from_epa(make, model):
    short = model[len(make) + 1:] if model.startswith(make + " ") else model
    versions = mpg.get(f"{slug(make)}-{slug(short)}", {})
    if not versions.get("years"): return None            # only models matched in the EPA file itself
    cats = {by_word(v["name"]) for v in versions.get("versions", [])}
    return cats.pop() if len(cats) == 1 and None not in cats else None

out, none, sources = [], [], []

for l in open("scripts/catalog-rows.txt").read().strip().split("\n"):
    if l.startswith("#"): continue
    make, model, year, body = l.split("|")[:4]
    names = {model, model[len(make) + 1:] if model.startswith(make + " ") else model, f"{make} {model}"}
    rule = None
    for scope, values in (("TRIM", first_trim.get((make, model), {}).get(year, [])[:1]), ("BODY_STYLE", [body] if body else []), ("MODEL", [None])):
        for n in sorted(names):
            for v in values:
                rule = rule or rules.get((make, n, scope, v))
        if rule: break
    cat = rule["category"] if rule and rule["status"] == "VERIFIED" else None
    src = "app" if cat else None
    if not rule:                                      # a rule the app marks unsupported stays without a type
        for name, fn in (("catalog", lambda: from_catalog(make, model, year, l.split("|")[7])), ("epa", lambda: from_epa(make, model)),
                         ("reviewed", lambda: reviewed.get((make, model)))):
            cat = fn()
            if cat: src = name; break
    out.append(cat)
    sources.append(f"{make}|{model}|{cat or ''}|{src or 'none'}")
    if cat is None: none.append(f"{make} {model}")
json.dump(out, open("scripts/catalog-categories.json", "w"), separators=(",", ":"))
open("scripts/body-type-sources.txt", "w").write("# make|model|body type|where it came from (app, catalog, epa, reviewed, none). Written by scripts/body-categories.py.\n" + "\n".join(sources) + "\n")
import collections
print(len(out), "models;", dict(collections.Counter(x.split("|")[3] for x in sources)))
print("types:", dict(collections.Counter(c or "none" for c in out)))
print("without a body type:", "; ".join(none))
