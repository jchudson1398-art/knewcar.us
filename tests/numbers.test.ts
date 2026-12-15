// Run with: node --test tests/numbers.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DEFAULTS, clean, deal, deals, dollars } from "../src/lib/numbers.ts";

const rates = JSON.parse(readFileSync(new URL("../src/data/rates.json", import.meta.url), "utf8"));

test("no answers: the whole out-the-door amount, 60 months at the prime rate (the card back before My Numbers)", () => {
  const d = deal(3537000, DEFAULTS, rates);
  assert.equal(d.financed, 3537000);
  assert.equal(d.apr, 6.15);
  assert.equal(d.term, 60);
  assert.equal(Math.round(d.payment / 100), 686);
  assert.equal(d.overGoal, null);
});

test("a trade-in with a loan on it, and a down payment, both come off what is financed", () => {
  const d = deal(3500000, { ...DEFAULTS, trade: 12000, owed: 4000, down: 2000 }, rates);
  assert.equal(d.equity, 800000);
  assert.equal(d.financed, 2500000);
});

test("owing more than the trade-in is worth adds to what is financed", () => {
  const d = deal(3500000, { ...DEFAULTS, trade: 10000, owed: 13000 }, rates);
  assert.equal(d.equity, -300000);
  assert.equal(d.financed, 3800000);
});

test("financed never goes below zero", () => {
  assert.equal(deal(2000000, { ...DEFAULTS, trade: 30000 }, rates).financed, 0);
  assert.equal(deal(2000000, { ...DEFAULTS, trade: 30000 }, rates).payment, 0);
});

test("credit range and loan length pick the rate: super prime, 72 months", () => {
  const d = deal(3000000, { ...DEFAULTS, credit: "super_prime", terms: [72] }, rates);
  assert.equal(d.apr, 4.63);
  assert.equal(d.term, 72);
});

test("the goal: over and under", () => {
  const over = deal(3537000, { ...DEFAULTS, goal: 600 }, rates);
  assert.equal(over.overGoal, over.payment - 60000);
  assert.ok(over.overGoal! > 0);
  assert.ok(deal(3537000, { ...DEFAULTS, goal: 700 }, rates).overGoal! <= 0);
});

test("stored answers are cleaned", () => {
  assert.deepEqual(clean({ trade: -5, owed: "x", goal: 450.4, term: 61, credit: 7 }), { ...DEFAULTS, goal: 450 });
  assert.deepEqual(clean({ term: 72 }).terms, [72]);                       // one length, as first stored
  assert.deepEqual(clean({ terms: [84, 60, 60, 13] }).terms, [60, 84]);    // sorted, no repeats, only real lengths
  assert.deepEqual(clean({ terms: [] }).terms, [60]);
  assert.deepEqual(clean(null), DEFAULTS);
  assert.equal(deal(3000000, clean({ credit: "nonsense" }), rates).apr, 6.15);
});

test("typed amounts", () => {
  assert.equal(dollars("$12,500"), 12500);
  assert.equal(dollars(""), 0);
  assert.equal(dollars("abc"), 0);
  assert.equal(dollars("-4"), 0);
});

test("more than one loan length: one deal each, shortest first, each at its own rate", () => {
  const ds = deals(3537000, { ...DEFAULTS, terms: [60, 72, 84], goal: 600 }, rates);
  assert.deepEqual(ds.map((d) => d.term), [60, 72, 84]);
  assert.deepEqual(ds.map((d) => d.apr), [6.15, 6.37, 7.75]);
  assert.ok(ds[0].payment > ds[1].payment && ds[1].payment > ds[2].payment);
  assert.deepEqual(ds.map((d) => d.overGoal! > 0), [true, false, false]);
});
