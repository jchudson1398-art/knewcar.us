// Run with: node --test tests/lease.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { leaseLong, leaseText, pick, share, type Quote } from "../src/lib/lease.ts";
import { DEFAULTS, clean, combinedMpg, gasMonthly } from "../src/lib/numbers.ts";

const q: Quote[] = [[24, 10000, 724, 3929], [24, 12000, 741, 0], [36, 10000, 581, 3786], [36, 12000, 592, 0], [36, 15000, 614, 0], [39, 10000, 676, 0]];

test("the exact lease length and mileage, when the manufacturer quoted it", () => {
  assert.deepEqual(pick(q, 36, 12000), [36, 12000, 592, 0]);
  assert.deepEqual(pick(q, 24, 10000), [24, 10000, 724, 3929]);
});

test("the nearest length first, then the nearest mileage; ties go to the shorter length and the lower mileage", () => {
  assert.deepEqual(pick(q, 48, 12000), [39, 10000, 676, 0]);      // 39 is the nearest length; it was only quoted at 10,000
  assert.deepEqual(pick(q, 24, 15000), [24, 12000, 741, 0]);      // 24 months has no 15,000: the nearest mileage it has
  assert.deepEqual(pick([[24, 10000, 1, 0], [48, 10000, 2, 0]], 36, 10000), [24, 10000, 1, 0]);
  assert.deepEqual(pick([[36, 10000, 1, 0], [36, 15000, 2, 0]], 36, 12500), [36, 10000, 1, 0]);
});

test("a car with no quotes has no lease figure at all", () => {
  assert.equal(pick(undefined, 36, 10000), null);
  assert.equal(pick([], 36, 10000), null);
});

test("the words show the quote's own length and mileage", () => {
  const p = { term: 36, miles: 10000, monthly: 1581, due: 3786, dealer: false, exact: true, carPrice: null };
  assert.equal(leaseText(p), "Lease est. $1,581/mo · 36 mo · 10,000 mi/yr");
  assert.equal(leaseLong(p), "$1,581/mo for 36 months, 10,000 miles a year, $3,786 due at signing");
  assert.equal(leaseLong({ ...p, due: null }), "$1,581/mo for 36 months, 10,000 miles a year");
});

test("My Numbers: finance unless lease was chosen; a damaged lease length or mileage falls back", () => {
  assert.equal(DEFAULTS.pay, "finance");
  assert.equal(clean({ pay: "cash" }).pay, "cash");          // paying cash is a choice too: MSRP keeps showing
  assert.deepEqual([clean({}).pay, clean({}).leaseTerm, clean({}).miles], ["finance", 36, 12000]);
  assert.deepEqual([clean({ pay: "lease", leaseTerm: 24, miles: 15000 }).pay, clean({ pay: "lease", leaseTerm: 24, miles: 15000 }).leaseTerm, clean({ pay: "lease", leaseTerm: 24, miles: 15000 }).miles], ["lease", 24, 15000]);
  assert.deepEqual([clean({ pay: "barter", leaseTerm: 30, miles: 1 }).pay, clean({ pay: "barter", leaseTerm: 30, miles: 1 }).leaseTerm, clean({ pay: "barter", leaseTerm: 30, miles: 1 }).miles], ["finance", 36, 12000]);
});

test("gas for a month: miles over MPG times the member's own price; nothing without a price, an MPG, or a yes", () => {
  const n = { ...DEFAULTS, gas: true, gasPrice: 3, miles: 12000 };
  assert.equal(gasMonthly(n, 40), 75);                       // 1,000 miles a month / 40 MPG = 25 gallons at $3
  assert.equal(gasMonthly({ ...n, miles: 15000 }, 25), 150);
  assert.equal(gasMonthly({ ...n, gas: false }, 40), null);
  assert.equal(gasMonthly({ ...n, gasPrice: 0 }, 40), null);                  // no price typed and no state average given
  assert.equal(gasMonthly({ ...n, gasPrice: 0 }, 40, 2.94), 74);              // the state's average stands in: 25 gallons at $2.94
  assert.equal(gasMonthly(n, 40, 2.94), 75);                                  // a typed price wins over the state's average
  assert.equal(gasMonthly(n, null), null);                   // electric, plug-in, or no fuel economy on file
  assert.deepEqual([clean({ gas: true, gasPrice: 3.456 }).gas, clean({ gas: true, gasPrice: 3.456 }).gasPrice], [true, 3.46]);
  assert.deepEqual([clean({ gas: "yes", gasPrice: 99 }).gas, clean({ gas: "yes", gasPrice: 99 }).gasPrice], [false, 0]);
});

test("the state gas prices: all 50 states and DC, in dollars and cents, with the day AAA gave them", () => {
  const g = JSON.parse(readFileSync(new URL("../src/data/gas-prices.json", import.meta.url), "utf8"));
  assert.equal(Object.keys(g.regular).length, 51);
  assert.match(g.asOf, /^20\d\d-\d\d-\d\d$/);
  for (const [st, price] of Object.entries(g.regular)) { assert.match(st, /^[A-Z]{2}$/); assert.ok((price as number) > 1.5 && (price as number) < 9, st); assert.equal(Math.round((price as number) * 100) / 100, price); }
});

test("the combined MPG is read from a card's fuel-economy text; MPGe and missing figures give none", () => {
  assert.equal(combinedMpg("EPA 47 city / 45 hwy / 46 combined MPG"), 46);
  assert.equal(combinedMpg("Est. 21 city / 28 hwy / 24 combined MPG"), 24);
  assert.equal(combinedMpg("EPA 120 combined MPGe · 300 mi range"), null);
  assert.equal(combinedMpg("34 mi electric, then 22 city / 28 hwy / 25 combined MPG"), null);   // a plug-in hybrid
  assert.equal(combinedMpg("Est. 11–13 MPG combined (6.4L HEMI gas V8, unloaded)"), null);       // a range, not a figure
  assert.equal(combinedMpg("47 combined MPG"), 47);
  assert.equal(combinedMpg(""), null);
  assert.equal(combinedMpg(undefined), null);
});

test("the data the pages load: every card has at least one quote, each a whole-dollar payment", () => {
  const d = JSON.parse(readFileSync(new URL("../src/data/lease-lite.json", import.meta.url), "utf8"));
  const ids = Object.keys(d.q);
  assert.ok(ids.length > 1500);
  for (const id of ids) { assert.ok(d.q[id].length >= 1); for (const x of d.q[id]) { assert.equal(x.length, 4); assert.ok(Number.isInteger(x[2]) && x[2] > 50 && x[2] < 10000, id); } }
  for (const id of d.dealer) assert.ok(d.q[id], id);
});

test("the share of the car's price a lease costs: every payment plus what is due at signing, over the price", () => {
  const p = { term: 36, miles: 10000, monthly: 500, due: 2000, dealer: false, exact: true, carPrice: null };
  assert.deepEqual(share(p, 40000), { paid: 20000, price: 40000, pct: 50, withDue: true });
  assert.deepEqual(share({ ...p, due: null }, 40000), { paid: 18000, price: 40000, pct: 45, withDue: false });
  // A dealer-read figure is compared with that car's own price, never the base version's.
  assert.equal(share({ ...p, dealer: true, carPrice: 50000 }, 40000)!.pct, 40);
  // No price to compare with, or a sum over the whole price: no bar at all.
  assert.equal(share(p, 0), null);
  assert.equal(share({ ...p, monthly: 2000 }, 40000), null);
});

test("the front of a card shows the combined figure only", async () => {
  const { shortMpg, combinedMpg } = await import("../src/lib/numbers.ts");
  assert.equal(shortMpg("EPA 25 city / 33 hwy / 28 combined MPG"), "EPA 28 combined MPG");
  assert.equal(shortMpg("Est. 18 city / 25 hwy / 21 combined MPG"), "Est. 21 combined MPG");
  assert.equal(shortMpg("EPA 34 mi electric, then 22 city / 28 hwy / 25 combined MPG"), "EPA 34 mi electric, then 25 combined MPG");
  assert.equal(shortMpg("Est. 273 mi range / 112 MPGe"), "Est. 273 mi range / 112 MPGe");
  assert.equal(shortMpg("No EPA rating yet"), "No EPA rating yet");
  assert.equal(combinedMpg(shortMpg("EPA 25 city / 33 hwy / 28 combined MPG")), 28);
});
