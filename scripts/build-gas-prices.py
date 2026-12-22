"""Average price of regular gasoline in each state, for the gas estimate (Jacob, 2026-12-18: "the average gas/fuel
cost in each state ... as the standard on small print").

Source: AAA, https://gasprices.aaa.com/state-gas-price-averages/ . Save the page into docs/gas/ and run:
    python3 scripts/build-gas-prices.py docs/gas/<saved page>.html
It reads the 51 rows of the page's own table (regular, per gallon) and writes src/data/gas-prices.json, rounded to
the cent. It refuses unless it finds all 50 states and the District of Columbia and the page's "Price as of" date.
"""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
page = pathlib.Path(sys.argv[1]).read_text(errors="replace")
names = json.loads((ROOT / "src/data/state-rules.json").read_text())
code_of = {v["name"]: k for k, v in names.items()}
rows = re.findall(r'<a href="https://gasprices\.aaa\.com\?state=([A-Z]{2})">\s*([A-Za-z .]+?)\s*</a>\s*</td>\s*<td class="regular"[^>]*>\s*\$([\d.]+)', page)
date = re.search(r"Price as of\s*(\d{1,2})/(\d{1,2})/(\d{2})", page)
assert date, "no 'Price as of' date on the page"
prices = {}
for code, name, price in rows:
    assert code_of.get(name, code) == code, (code, name)
    prices[code] = round(float(price) + 1e-9, 2)
missing = sorted(set(names) - set(prices))
assert len(prices) == 51 and not missing, (len(prices), missing)
assert all(1.5 < p < 9 for p in prices.values()), prices
m, d, y = (int(x) for x in date.groups())
out = {"source": "AAA state gas price averages, regular unleaded, dollars a gallon", "url": "https://gasprices.aaa.com/state-gas-price-averages/",
       "asOf": f"20{y:02d}-{m:02d}-{d:02d}", "page": pathlib.Path(sys.argv[1]).name, "regular": dict(sorted(prices.items()))}
(ROOT / "src/data/gas-prices.json").write_text(json.dumps(out, indent=1) + "\n")
print(out["asOf"], len(prices), "TX", prices["TX"], "CA", prices["CA"], "lowest", min(prices.items(), key=lambda x: x[1]), "highest", max(prices.items(), key=lambda x: x[1]))
