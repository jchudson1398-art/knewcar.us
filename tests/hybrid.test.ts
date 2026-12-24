// Hybrid or gas: the break-even sum and its wording.
import { test } from "node:test";
import assert from "node:assert/strict";
import { breakEven, span, verdict } from "../src/lib/hybrid-math.ts";

test("Kia Sportage LX: $1,700 more, 28 against 42 MPG, 12,000 miles at $2.94", () => {
  const b = breakEven(1700, 12000, 2.94, 28, 42);
  assert.equal(Math.round(b.savedYear), 420);
  assert.ok(Math.abs(b.years - 4.05) < 0.01);
  assert.equal(verdict(b).head, "Keep it about 4 years or longer and the hybrid comes out ahead.");
});
test("more miles is a shorter wait, fewer is longer", () => {
  assert.ok(breakEven(1700, 15000, 2.94, 28, 42).years < breakEven(1700, 10000, 2.94, 28, 42).years);
});
test("a hybrid that costs no more is ahead from day one", () => {
  const b = breakEven(-850, 12000, 3, 24, 40);
  assert.equal(b.years, 0); assert.equal(verdict(b).hybridAhead, true);
});
test("the same EPA rating never pays back", () => {
  const b = breakEven(14790, 12000, 3, 23, 23);
  assert.equal(b.years, Infinity); assert.equal(verdict(b).hybridAhead, false);
});
test("a very long wait says the gas version costs less", () => {
  const b = breakEven(4710, 12000, 2.94, 30, 40);
  assert.ok(b.years > 15); assert.match(verdict(b).head, /about 16 years\. For your driving, the gas version costs less\./);
});
test("time in plain words", () => {
  assert.equal(span(0.66), "8 months"); assert.equal(span(1), "1 year"); assert.equal(span(4.3), "4.5 years"); assert.equal(span(12.4), "12 years");
});
