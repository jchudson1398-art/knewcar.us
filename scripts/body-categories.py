"""Writes scripts/catalog-categories.json: the body type (SUV, Sedan, Truck ...) of each model in scripts/catalog-rows.txt.

Uses the app's own rule and evidence list, read from a copy of the app repository's
supabase/functions/_shared/catalog/body_category_registry.ts (vehicle-intelligence-platform, branch main):
exact make and model, and the body style or trim of the model's card photo when the list has a rule that narrow
(a trim rule wins over a body-style rule, which wins over the model rule). A model the list has no verified rule for
gets no body type (null): nothing is guessed, and the type filters on Explore leave it out.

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

out, none = [], []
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
    out.append(cat)
    if cat is None: none.append(f"{make} {model}")
json.dump(out, open("scripts/catalog-categories.json", "w"), separators=(",", ":"))
print(len(out), "models;", len(none), "without a body type in the app's list")
by = {}
for n in none: by.setdefault(n.split(" ")[0], []).append(n)
for k, v in sorted(by.items()): print(" ", k, len(v))
