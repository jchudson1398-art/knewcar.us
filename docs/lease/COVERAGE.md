# Lease numbers: what the website's cards have

Made by `scripts/build-lease.py` from a read-only export of the catalog. 2,384 cards.

| Brand | Cards | With a lease number | Tried, no quote | Never tried |
|---|---|---|---|---|
| Acura | 24 | 24 | 0 | 0 |
| Audi | 57 | 0 | 57 | 0 |
| BMW | 89 | 60 | 29 | 0 |
| Buick | 31 | 25 | 6 | 0 |
| Cadillac | 109 | 103 | 6 | 0 |
| Chevrolet | 140 | 84 | 56 | 0 |
| Chrysler | 14 | 14 | 0 | 0 |
| Dodge | 43 | 37 | 6 | 0 |
| Ford | 95 | 71 | 22 | 2 |
| GMC | 101 | 51 | 50 | 0 |
| Genesis | 58 | 56 | 2 | 0 |
| Honda | 96 | 94 | 2 | 0 |
| Hyundai | 168 | 103 | 65 | 0 |
| Jeep | 159 | 147 | 12 | 0 |
| Kia | 162 | 99 | 15 | 48 |
| Lexus | 139 | 66 | 0 | 73 |
| Lincoln | 17 | 16 | 1 | 0 |
| Mazda | 75 | 53 | 22 | 0 |
| Mercedes-Benz | 123 | 0 | 0 | 123 |
| Nissan | 139 | 128 | 11 | 0 |
| Ram | 56 | 2 | 54 | 0 |
| Subaru | 96 | 89 | 7 | 0 |
| Tesla | 22 | 8 | 14 | 0 |
| Toyota | 314 | 313 | 1 | 0 |
| Volkswagen | 57 | 37 | 20 | 0 |
| **All** | **2,384** | **1,680** | **458** | **246** |

"Tried, no quote" is what the catalog recorded when the manufacturer's calculator gave nothing for that exact car (or the car could not be matched to it). The reason for each is in `lease-list.csv`.

Every card, its quote and its source: `lease-list.csv`. The website reads `src/data/lease.json`.
