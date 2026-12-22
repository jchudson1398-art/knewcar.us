// Every state and DC gives a whole-cents estimate, and the rules that are easy to get wrong are pinned.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { STATE_NAMES, estimate, feesFor, isCore, type EstimateInput } from "../src/lib/estimate.ts";

const rules = JSON.parse(readFileSync(new URL("../src/data/state-rules.json", import.meta.url), "utf8"));
const data = { ...JSON.parse(readFileSync(new URL("../src/data/state-rates.json", import.meta.url), "utf8")), rules };
const input = (state: string, over: Partial<EstimateInput> = {}): EstimateInput => ({
  state, price: 4000000, destination: 150000, tradeValue: 0, tradePayoff: 0, localCombinedRate: null, flSurtaxRate: null, localRate: null,
  electric: false, hasPlateToTransfer: false, nyMctd: false, weightLb: null, weightBasis: "approximate", truck: false, passengerCar: false, ...over,
});
const run = (state: string, over: Partial<EstimateInput> = {}) => { const i = input(state, over); return estimate(i, feesFor(i, data, null)); };

test("all 50 states and DC are listed and every one computes", () => {
  assert.equal(Object.keys(STATE_NAMES).length, 51);
  for (const code of Object.keys(STATE_NAMES)) {
    assert.ok(isCore(code) || rules[code], `${code} has rules`);
    for (const over of [{}, { electric: true }, { tradeValue: 1500000, tradePayoff: 500000 }, { localRate: 2 }, { truck: true }]) {
      const e = run(code, over);
      for (const n of [e.taxTotal, e.feesTotal, e.outTheDoor]) assert.ok(Number.isInteger(n) && n >= 0, `${code} whole cents`);
      assert.equal(e.outTheDoor, e.gross + e.taxTotal + e.feesTotal);
      assert.ok(e.outTheDoor >= e.gross && e.outTheDoor < e.gross * 1.25, `${code} out the door is within 25% of the price`);
    }
  }
});

test("the five original states are unchanged", () => {
  assert.equal(run("TX").taxTotal, 259375);          // 6.25% of $41,500
  assert.equal(run("TX", { tradeValue: 1500000 }).taxTotal, 165625);
  assert.equal(run("VA").tax[0].amount, Math.round((4150000 + 85000) * 0.0415));
});

test("a trade-in comes off the taxed amount only where the state allows it", () => {
  for (const [code, r] of Object.entries<any>(rules)) {
    const a = run(code).taxTotal, b = run(code, { tradeValue: 1500000 }).taxTotal;
    if (r.tax.tradeIn === "none" || r.tax.stateRate === 0) assert.equal(a, b, `${code}: no trade-in credit`);
    else assert.ok(b <= a, `${code}: trade-in does not raise the tax`);
  }
});

test("state-specific rules", () => {
  assert.equal(run("SC").tax[0].amount, 50000);                      // South Carolina: 5%, $500 at most
  assert.equal(run("MT").taxTotal, 0);
  assert.equal(run("NH").taxTotal, 0);
  assert.equal(run("OR").tax[0].amount, Math.round(4150000 * 0.005));
  const ct = (price: number) => run("CT", { price }).tax[0].label;
  assert.match(ct(4000000), /6\.35%/); assert.match(ct(6000000), /7\.75%/);
  const mi = rules.MI.tax;                                           // Michigan: the trade-in credit has a ceiling
  assert.equal(run("MI", { tradeValue: 3000000 }).tax[0].amount, Math.round((4150000 + (mi.docFeeTaxed ? rules.MI.docFee.typicalDollars * 100 : 0) - mi.tradeInCapDollars * 100) * mi.stateRate / 100));
  const tn = run("TN", { localRate: 2.75 });                         // Tennessee: local tax on the first $1,600; $44 single article tax
  assert.equal(tn.tax.find((l) => /single article/.test(l.label))!.amount, 4400);
  assert.equal(tn.tax.find((l) => /^Local tax/.test(l.label))!.amount, 4400);
  const wa = run("WA", { price: 12000000 });                         // Washington: 8% of the part over the line
  assert.equal(wa.tax.find((l) => /Luxury/.test(l.label))!.amount, Math.round((12150000 - 10200000) * 0.08));
  assert.equal(run("WA").tax.some((l) => /Luxury/.test(l.label)), false);
});

test("California's fees switch to the 2027 amounts on January 1, 2027", () => {
  const fee = (today: string, label: string) => feesFor(input("CA", { today, price: 3000000 }), data, null).fixed.find((f) => f.label === label)?.amount;
  assert.equal(fee("2026-12-31", "Registration fee"), 73);
  assert.equal(fee("2027-01-01", "Registration fee"), 76);
  assert.equal(fee("2026-12-31", "California Highway Patrol fee"), 34);
  assert.equal(fee("2027-01-01", "California Highway Patrol fee"), 35);
  assert.equal(fee("2026-12-31", "Transportation improvement fee"), 132);
  assert.equal(fee("2027-01-01", "Transportation improvement fee"), 138);
});
