"""One combined lease list for the website (Jacob, 2026-12-17: "build the combined list on the website side").

The catalog keeps lease numbers in several tables. This reads one read-only export of them (scripts/lease-export.txt)
and writes, for every configuration the website shows, a single answer: its lease quotes, the one to show first, and
where each came from. Nothing is written to the catalog.

Export lines (the SELECT is in docs/lease/README.md):
  B|config id|term|miles a year|monthly|due at signing|basis|cash down|MSRP shown|acquisition fee|captured|status
      the manufacturer calculator's payment for one lease length (lease_term_baseline, SUPPORTED)
  C|config id|term|base miles|base monthly|other miles|other monthly|retrieved|status
      the same calculator at two mileages (lease_mileage_cell, OBSERVED_PAIR)
  R|config id|reasons[|date]   the calculator gave no quote (lease_mileage_cell, SOURCE_REFUSAL)
  U|config id|reasons|date     a lease length the calculator does not show (lease_term_baseline, not SUPPORTED)
  O|config id                  has a current advertised lease deal. A flag only: no amount is exported, and the
                               website shows no deals.

Writes src/data/lease.json (by the first 8 characters of the configuration id, as the website's cards use),
docs/lease/lease-list.csv (one row per card) and docs/lease/COVERAGE.md.
"""
import collections, csv, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
quotes = collections.defaultdict(dict)     # id -> {(term, miles): quote}
no_quote = collections.defaultdict(set)
deal = set()
RANK = {"B": 2, "C": 1}
shown_msrp = {}   # config id -> the MSRP the quote's own page showed (for a dealer's in-stock car, that car's price)

def put(cid, term, miles, monthly, src, date, status, due=None, down=None):
    if not monthly or not term: return
    q = {"term": int(term), "miles": int(miles) if miles else None, "monthly": round(float(monthly), 2), "src": src, "date": date, "checked": status == "VALIDATED"}
    if due: q["due"] = round(float(due))
    if down: q["down"] = round(float(down))
    key = (q["term"], q["miles"])
    old = quotes[cid].get(key)
    if not old or (RANK[src], date) > (RANK[old["src"]], old["date"]): quotes[cid][key] = q

for line in (ROOT / "scripts/lease-export.txt").read_text().splitlines():
    f = line.split("|")
    if f[0] == "B":
        put(f[1], f[2], f[3], f[4], "B", f[10], f[11], f[5], f[7])
        if f[8]: shown_msrp[f[1]] = round(float(f[8]))
    elif f[0] == "C":
        put(f[1], f[2], f[3], f[4], "C", f[7], f[8])
        put(f[1], f[2], f[5], f[6], "C", f[7], f[8])
    elif f[0] in "RU": no_quote[f[1]].update(f[2].split(","))
    elif f[0] == "O": deal.add(f[1])

def best(qs):
    """The quote to show first: 36 months when there is one (else the nearest length), at the lowest mileage,
    and the calculator's own lease-length quote (it carries the amount due at signing) before a mileage one."""
    return min(qs, key=lambda q: (abs(q["term"] - 36), q["src"] != "B", q["miles"] or 0))

# A truck card stands for several builds (scripts/card-builds.txt, cheapest first). When the card's own id has no
# quote, the cheapest build that has one speaks for the card, and the list says so.
by8 = {cid[:8]: cid for cid in list(quotes) + list(no_quote)}
builds = {}
for line in (ROOT / "scripts/card-builds.txt").read_text().splitlines():
    if line and not line.startswith("#"):
        cid, rest = line.split("|", 1)
        builds[cid] = [b.split(",")[0] for b in rest.split(";")]

cards = json.loads((ROOT / "src/data/configs.json").read_text())
catalog = {c["key"]: c for c in json.loads((ROOT / "src/data/catalog.json").read_text())}
out, rows, tally = {}, [], collections.defaultdict(collections.Counter)
for c in cards:
    car = catalog[c["key"]]
    use = c["id"]
    if not quotes.get(use):
        use = next((by8[b] for b in builds.get(c["id"], []) if quotes.get(by8.get(b, ""))), use)
    via = use != c["id"]
    qs = sorted(quotes.get(use, {}).values(), key=lambda q: (q["term"], q["miles"] or 0))
    why = sorted(set(no_quote.get(c["id"], ())) | {w for b in builds.get(c["id"], []) for w in no_quote.get(by8.get(b, ""), ())})
    state = "number" if qs else "no quote" if why else "never tried"
    tally[car["make"]][state] += 1
    b = best(qs) if qs else None
    if qs: out[c["id"][:8]] = {"best": b, "quotes": qs, **({"build": use[:8]} if via else {})}
    rows.append([car["make"], car["model"], c["year"], c["trim"], c.get("drive") or "", c["id"], state,
                 b["term"] if b else "", b["miles"] if b else "", b["monthly"] if b else "", b.get("due", "") if b else "",
                 b["date"] if b else "", {"B": "calculator, by lease length", "C": "calculator, by mileage"}[b["src"]] if b else "",
                 len(qs), "" if qs else "; ".join(why), "yes" if c["id"] in deal else "", use[:8] if via else ""])

(ROOT / "src/data/lease.json").write_text(json.dumps(out, separators=(",", ":")))
# What the pages load (Jacob, 2026-12-18: show the lease estimates). Small on purpose: per card, the quotes at the
# lease lengths and mileages a member can choose, as [months, miles a year, monthly payment, due at signing or 0].
# "dealer" lists the cards whose quote was read from one in-stock car on a dealer's page (Lexus), not a calculator.
KEEP_T, KEEP_M = (24, 36, 39, 48), (7500, 10000, 12000, 15000)
makes = {c["id"][:8]: catalog[c["key"]]["make"] for c in cards}
lite = {}
for k, v in out.items():
    qs = [q for q in v["quotes"] if q["term"] in KEEP_T and q["miles"] in KEEP_M]
    if v["best"] not in qs: qs.append(v["best"])
    lite[k] = [[q["term"], q["miles"] or 0, round(q["monthly"]), round(q.get("due") or 0)] for q in sorted(qs, key=lambda q: (q["term"], q["miles"] or 0))]
(ROOT / "src/data/lease-lite.json").write_text(json.dumps({"asOf": max(v["best"]["date"] for v in out.values())[:7],
    "dealer": sorted(k for k in lite if makes.get(k) == "Lexus"),
    # For a dealer-read figure, the price of the car it was read from (MSRP + delivery), so the share-of-price bar is honest.
    "m": {k: shown_msrp[c] for k, c in ((c["id"][:8], c["id"]) for c in cards) if k in lite and makes.get(k) == "Lexus" and c in shown_msrp},
    "q": lite}, separators=(",", ":")))
d = ROOT / "docs/lease"; d.mkdir(parents=True, exist_ok=True)
with open(d / "lease-list.csv", "w", newline="") as fh:
    w = csv.writer(fh)
    w.writerow(["make", "model", "year", "trim", "drive", "configuration id", "lease status", "term (months)", "miles a year", "monthly payment",
                "due at signing", "captured", "source", "quotes on file", "why no quote", "has a current advertised deal (not shown on the website)", "quote is from this build of the trim"])
    w.writerows(sorted(rows, key=lambda r: [str(x) for x in r[:5]]))

tot = collections.Counter()
for t in tally.values(): tot.update(t)
old = sorted(r for r in rows if r[11])
md = ["# Lease numbers: what the website's cards have", "",
      f"Made by `scripts/build-lease.py` from a read-only export of the catalog. {len(cards):,} cards.", "",
      "| Brand | Cards | With a lease number | Tried, no quote | Never tried |", "|---|---|---|---|---|"]
for mk in sorted(tally):
    t = tally[mk]; md.append(f"| {mk} | {sum(t.values())} | {t['number']} | {t['no quote']} | {t['never tried']} |")
md += [f"| **All** | **{sum(tot.values()):,}** | **{tot['number']:,}** | **{tot['no quote']:,}** | **{tot['never tried']:,}** |", "",
       "\"Tried, no quote\" is what the catalog recorded when the manufacturer's calculator gave nothing for that exact car "
       "(or the car could not be matched to it). The reason for each is in `lease-list.csv`.", "",
       "Every card, its quote and its source: `lease-list.csv`. The website reads `src/data/lease.json`."]
(d / "COVERAGE.md").write_text("\n".join(md) + "\n")
print(dict(tot)); print("\n".join(md[4:]))
dates = collections.Counter(r[11][:7] for r in rows if r[11]); print("best quote captured in:", dict(sorted(dates.items())))
whys = collections.Counter(w for r in rows if r[6] == "no quote" for w in r[14].split("; ")); print(whys)
