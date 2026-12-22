// Run with: node --test tests/explore-data.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { decodeRow } from "../src/lib/explore-data.ts";

test("a row with an id and a destination charge (2026 Toyota Camry LE AWD)", () => {
  const car = decodeRow([259, 2026, "LE", 0, -1, 31125, "455847", 0, 344, 1, "455847e4", 1295]);
  assert.equal(car.id8, "455847e4");
  assert.equal(car.dest, 1295);
  assert.equal(car.prov, false);
  assert.equal(car.msrp, 31125);
  assert.equal(car.trim, "LE");
});

test("a provisional row carries a 13th item", () => {
  assert.equal(decodeRow([1, 2027, "XLE", -1, -1, 37980, "b5b24a", 0, 1, 2, "b5b24a17", 1655, 1]).prov, true);
});

test("no destination recorded is null, not 0", () => {
  assert.equal(decodeRow([1, 2026, "XLE", -1, -1, 0, "dc1eda", -1, -1, 0, "dc1edac4", 0, 1]).dest, null);
});

test("an old 10-item row has no id", () => {
  const car = decodeRow([259, 2026, "LE", 0, -1, 31125, "455847", 0, 344, 1]);
  assert.equal(car.id8, null);
  assert.equal(car.dest, null);
  assert.equal(car.prov, false);
});
