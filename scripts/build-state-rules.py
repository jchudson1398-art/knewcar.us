#!/usr/bin/env python3
"""Builds src/data/state-rules.json (what the calculator reads) from the research records in
docs/state-taxes/research/*.json, and docs/state-taxes/SIGN-OFF.md (one section per state for Jacob to check).

The research records keep everything: sources, what could not be confirmed, confidence. The calculator's file keeps
only what the sums need. Corrections made after research go in docs/state-taxes/overrides.json, as
{"WA": {"tax.docFeeTaxed": true, "fees": [...]}} with a "why" for each state, so the research stays as found.
Run: python3 scripts/build-state-rules.py"""
import json, glob, sys, copy
ROOT = __file__.rsplit("/scripts/", 1)[0]
CORE = {"TX", "CA", "VA", "NY", "FL"}
ALL = "AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY".split()

found = {}
for path in sorted(glob.glob(f"{ROOT}/docs/state-taxes/research/*.json")):
    for rec in json.load(open(path)):
        found[rec["code"]] = rec
try: overrides = json.load(open(f"{ROOT}/docs/state-taxes/overrides.json"))
except FileNotFoundError: overrides = {}

def put(rec, dotted, value):
    keys = dotted.split("."); d = rec
    for k in keys[:-1]: d = d.setdefault(k, {})
    d[keys[-1]] = value

# Lease and trade-in research for all 51. The site has no lease calculator yet; this feeds the sign-off sheets only.
try: LEASES = {x["code"]: x for x in json.load(open(f"{ROOT}/docs/state-taxes/leases.json"))}
except FileNotFoundError: LEASES = {}
METHOD = {"monthly": "tax on each monthly payment", "upfrontTotalPayments": "tax up front on the total of the lease payments",
          "upfrontFullPrice": "tax up front on the car's full price, as if bought", "none": "no tax on a lease", "other": "its own method"}
def lease_line(x):
    l = x["lease"]; yn = lambda v: "yes" if v is True else "no" if v is False else "not confirmed"
    return (f"{METHOD.get(l.get('method'), 'not confirmed')}" + (f", {l['rate']}%" if l.get("rate") is not None else "") +
            f"; local tax added: {yn(l.get('localApplies'))}; down payment taxed: {yn(l.get('downPaymentTaxed'))}; trade-in lowers lease tax: {yn(l.get('tradeInReducesLeaseTax'))}. {l.get('note') or ''}")
def write_leases():
    if not LEASES: return
    o = ["# Leases and trade-ins, state by state", "",
         "How each state taxes a lease and how it treats a trade-in on a purchase. Research only: the website has no lease",
         "calculator yet, and nothing here is shown to shoppers. Items marked not confirmed need a second look before use.", "",
         "| State | Lease tax | Trade-in on a purchase | Trade-in lowers lease tax | Confidence |", "|---|---|---|---|---|"]
    tr = lambda t: "comes off the taxed price" if t["rule"] == "full" else "no credit" if t["rule"] == "none" else f"credit up to ${t.get('capDollars') or 0:,}"
    for c in ALL:
        x = LEASES.get(c)
        if not x: continue
        l = x["lease"]; v = l.get("tradeInReducesLeaseTax")
        o.append(f"| {x['name']} | {METHOD.get(l.get('method'), '?')}" + (f", {l['rate']}%" if l.get("rate") is not None else "") + f" | {tr(x['tradeIn'])} | {'yes' if v is True else 'no' if v is False else 'not confirmed'} | {x.get('confidence')} |")
    o.append("")
    for c in ALL:
        x = LEASES.get(c)
        if not x: continue
        o += [f"## {x['name']} ({c})  ·  confidence: {x.get('confidence')}", "", "- **Lease:** " + lease_line(x),
              f"- **Trade-in on a purchase:** {tr(x['tradeIn'])}" + (f". {x['tradeIn']['conditions']}" if x["tradeIn"].get("conditions") else "")]
        if x.get("unconfirmed"): o.append("- **Not confirmed:**"); o += [f"  - {u}" for u in x["unconfirmed"]]
        o += ["- **Sources:** " + "; ".join(f"[{s.get('what','source')}]({s['url']})" for s in x.get("sources", []) if s.get("url")), ""]
    open(f"{ROOT}/docs/state-taxes/LEASES-AND-TRADES.md", "w").write("\n".join(o))
write_leases()

problems, rules, final = [], {}, {}
for code in ALL:
    if code in CORE: continue
    if code not in found: problems.append(f"{code}: no research record"); continue
    r = copy.deepcopy(found[code])
    for k, v in overrides.get(code, {}).items():
        if k == "why": continue
        if k.startswith("fee:"):                       # "fee:<start of the fee's label>": change fields of that one fee
            hit = [f for f in r["fees"] if f["label"].startswith(k[4:])]
            if len(hit) != 1: problems.append(f"{code}: override {k} matches {len(hit)} fees")
            for f in hit: f.update(v)
        elif k.startswith("surcharge:"):
            hit = [x for x in r["tax"].get("surcharges") or [] if x["label"].startswith(k[10:])]
            if len(hit) != 1: problems.append(f"{code}: override {k} matches {len(hit)} surcharges")
            for x in hit: x.update(v)
        else: put(r, k, v)
    final[code] = r
    t = r["tax"]
    if t.get("stateRate") is None: problems.append(f"{code}: no state rate"); continue
    if t.get("tradeIn") not in ("full", "none", "cap"): problems.append(f"{code}: trade-in rule missing"); continue
    loc = t.get("local") or {"applies": False}
    def clean(d, keep): return {k: d[k] for k in keep if d.get(k) not in (None, "", [], False) or (k in ("applies",) )}
    fees = []
    for f in r.get("fees", []):
        g = clean(f, ["label", "kind", "amount", "percent", "low", "high", "min", "note", "evOnly", "gasOnly", "hybridOnly", "truckOnly", "carOnly"])
        # A fee only a financed purchase pays (a lien fee) is not added to everyone's total: it is listed with its amount.
        if "financed" in (f.get("note") or "").lower() and "only" in (f.get("note") or "").lower() and f.get("amount") is not None:
            g = {"label": f["label"], "kind": "notIncluded", "note": f"${f['amount']:g}, only when the vehicle is financed."}
        if f.get("annual") and "note" in g and "year" not in g["note"].lower(): g["note"] += " Charged again every year."
        if f.get("period") and f.get("period") not in ("1 year", "one-time", "once"): g["note"] = (g.get("note", "") + f" Covers {f['period']}.").strip()
        fees.append(g)
    rules[code] = {
        "name": r["name"],
        "tax": {
            "label": t["label"], "stateRate": t["stateRate"], "evStateRate": t.get("evStateRate"),
            "tradeIn": t["tradeIn"], "tradeInCapDollars": t.get("tradeInCapDollars"), "tradeInNote": t.get("tradeInNote") or "",
            "docFeeTaxed": t.get("docFeeTaxed"), "destinationTaxed": t.get("destinationTaxed"),
            "minTaxDollars": t.get("minTaxDollars"), "maxTaxDollars": t.get("maxTaxDollars"),
            "priceTiers": t.get("priceTiers") or [], "surcharges": t.get("surcharges") or [],
            "local": {"applies": bool(loc.get("applies")), **clean(loc, ["typicalPercent", "minPercent", "maxPercent", "capBasisDollars", "capNote", "note"])},
            "note": t.get("note") or "",
        },
        "fees": fees,
        "docFee": {"typicalDollars": (r.get("docFee") or {}).get("typicalDollars"), "capDollars": (r.get("docFee") or {}).get("capDollars"), "note": (r.get("docFee") or {}).get("note") or ""},
        "notes": r.get("notes") or [],
        "confidence": r.get("confidence") or "low",
    }
# The website carries no offers at all, and scripts/check-offer-words.py keeps the words out of the built site. A
# sentence about rebates or the like stays in the research record and the sign-off sheet, not in the calculator's file.
import re
BAN = re.compile(r"\b(offer|incentive|rebate|special)", re.I)
def scrub(v):
    if isinstance(v, dict): return {k: scrub(x) for k, x in v.items()}
    if isinstance(v, list): return [scrub(x) for x in v]
    if not isinstance(v, str) or not BAN.search(v): return v
    v = re.sub(r"special[- ]district", "district", v, flags=re.I)
    v = re.sub(r"special equipment", "added equipment", v, flags=re.I)
    v = re.sub(r"specialty plates?", "other plate designs", v, flags=re.I)
    return " ".join(x for x in re.split(r"(?<=[.;]) +", v) if not BAN.search(x)).strip()
rules = scrub(rules)
json.dump(rules, open(f"{ROOT}/src/data/state-rules.json", "w"), separators=(",", ":"), ensure_ascii=False)

# The sign-off sheet: what the site will compute for each state, in words, with what is still unconfirmed.
money = lambda n: f"${n:,.2f}".replace(".00", "")
out = ["# State taxes and fees: sign-off sheet", "",
       "Built by `scripts/build-state-rules.py` from `docs/state-taxes/research/`. One section per state. Texas, California,",
       "Virginia, New York and Florida are not here: they have their own rules in `src/lib/estimate.ts`.", "",
       f"States with a record: {len(rules)} of {len(ALL) - len(CORE)}.", ""]
for code in ALL:
    if code not in final: continue
    r = final[code]; t = r["tax"]; loc = t.get("local") or {}
    out += [f"## {r['name']} ({code})  ·  confidence: {r.get('confidence')}", ""]
    out.append(f"- **Tax:** {t['label']}, {t['stateRate']}%" + (f" (electric: {t['evStateRate']}%)" if t.get("evStateRate") is not None else "") +
               (f", at least {money(t['minTaxDollars'])}" if t.get("minTaxDollars") else "") + (f", at most {money(t['maxTaxDollars'])}" if t.get("maxTaxDollars") else ""))
    for x in t.get("priceTiers") or []: out.append(f"  - {x['rate']}% on the {'whole taxed amount' if x['appliesTo']=='whole' else 'part'} over {money(x['priceOverDollars'])}")
    for x in t.get("surcharges") or []: out.append(f"  - plus {x['label']}: {x['percent']}%" + (f" over {money(x['priceOverDollars'])}" if x.get("priceOverDollars") else "") + (f". {x['note']}" if x.get("note") else ""))
    out.append(f"- **Trade-in:** {'comes off the taxed amount' if t['tradeIn']=='full' else 'does not reduce the tax' if t['tradeIn']=='none' else 'comes off up to ' + money(t.get('tradeInCapDollars') or 0)}" + (f". {t['tradeInNote']}" if t.get("tradeInNote") else ""))
    yn = lambda v: "yes" if v is True else "no" if v is False else "NOT CONFIRMED (treated as " 
    out.append(f"- **Dealer fee taxed:** {'yes' if t.get('docFeeTaxed') is True else 'no' if t.get('docFeeTaxed') is False else 'NOT CONFIRMED (left untaxed)'}  ·  **Destination taxed:** {'yes' if t.get('destinationTaxed') is True else 'no' if t.get('destinationTaxed') is False else 'NOT CONFIRMED (taxed)'}")
    out.append("- **Local tax:** " + ("none on vehicles" if not loc.get("applies") else f"yes; typical {loc.get('typicalPercent')}%, range {loc.get('minPercent')}% to {loc.get('maxPercent')}%. {loc.get('capNote') or ''} The shopper types their rate; cards show state tax only."))
    d = r.get("docFee") or {}
    out.append(f"- **Dealer documentary fee:** typical {money(d['typicalDollars']) if d.get('typicalDollars') is not None else 'unknown'}" + (f", legal limit {money(d['capDollars'])}" if d.get("capDollars") is not None else ", no legal limit on record") + (f". {d['note']}" if d.get("note") else ""))
    out.append("- **Government fees:**")
    for f in r.get("fees", []):
        amt = "not included" if f["kind"] == "notIncluded" or (f["kind"] != "percentOfMsrp" and f.get("amount") is None) else f"{f.get('percent')}% of MSRP" + (f" + {money(f['amount'])}" if f.get("amount") else "") if f["kind"] == "percentOfMsrp" else money(f["amount"]) + (" (typical" + (f", {money(f['low'])} to {money(f['high'])}" if f.get("low") is not None and f.get("high") is not None else "") + ")" if f["kind"] == "typical" else "")
        who = " [electric only]" if f.get("evOnly") else " [hybrid only]" if f.get("hybridOnly") else ""
        out.append(f"  - {f['label']}{who}: {amt}" + (f". {f['note']}" if f.get("note") else ""))
    if t.get("note"): out.append(f"- **Note:** {t['note']}")
    for n in r.get("notes") or []: out.append(f"- **Shopper note:** {n}")
    if r.get("unconfirmed"): out.append("- **Not confirmed:**"); out += [f"  - {u}" for u in r["unconfirmed"]]
    if overrides.get(code): out.append(f"- **Corrected after research:** {overrides[code].get('why', '')}")
    if code in LEASES: out.append("- **Lease:** " + lease_line(LEASES[code]) + "  (full detail in LEASES-AND-TRADES.md)")
    out.append("- **Sources:** " + "; ".join(f"[{s.get('what','source')}]({s['url']})" for s in r.get("sources", []) if s.get("url")))
    out.append("")
open(f"{ROOT}/docs/state-taxes/SIGN-OFF.md", "w").write("\n".join(out))
print(len(rules), "states written;", len(problems), "problems")
for p in problems: print("  ", p)
