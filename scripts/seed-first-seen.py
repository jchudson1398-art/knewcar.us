"""One-time seed of src/data/first-seen.json from the site's history (run once, 2026-12-14).

No export with configuration ids exists for November: scripts/catalog-export.txt entered the repository on
2026-12-11. So the month each configuration first appeared is worked out from the two snapshots the site has had:
  - a configuration in the current snapshot that matches one in the November 29 snapshot (src/data/configs.json at
    commit 244ce51) on model, model year, trim, drivetrain and body is "2026-11";
  - everything else in the December 11 export is "2026-12".
Where several current configurations share those five values (look-alikes) and the November snapshot had fewer of
them, the match is unclear and the whole group takes the earlier month, so nothing is called new that may not be.

After this seed, scripts/export-catalog.py keeps the file: a new id gets the month of its export, and a month
already recorded is never changed. This script is not part of the monthly refresh.

usage: git show 244ce51:src/data/configs.json > /tmp/configs-nov.json
       python3 scripts/seed-first-seen.py /tmp/configs-nov.json
"""
import collections, json, sys

now = json.load(open("src/data/configs.json"))
nov = json.load(open(sys.argv[1]))
sig = lambda c: (c["key"], c["year"], c["trim"], c["drive"], c["body"])
had = collections.Counter(sig(c) for c in nov)
groups = collections.defaultdict(list)
for c in now: groups[sig(c)].append(c)
assert all(s in groups for s in had), "a November configuration is missing from the current snapshot"

first = {c["id"]: ("2026-11" if sig(c) in had else "2026-12") for c in now}
unclear = {s: g for s, g in groups.items() if s in had and had[s] != len(g)}
open("src/data/first-seen.json", "w").write("{\n" + ",\n".join(f'"{k}":"{v}"' for k, v in sorted(first.items())) + "\n}\n")
count = collections.Counter(first.values())
print(len(first), "ids:", dict(sorted(count.items())))
print(len(unclear), "look-alike groups with an unclear match, all given 2026-11:",
      sum(len(g) for g in unclear.values()), "configurations where November had", sum(had[s] for s in unclear))
