// Everything the Explore page needs to draw its cards in the browser, as one compact file loaded once
// (2026-12-11: the page used to carry every card as HTML, about 8 MB). Short rows instead of named fields, and each
// repeated string (make, type, fuel, drivetrain, body, fuel-economy line) is stored once and referred to by number.
//   m: one row per model   [key, make, model, year, type, fuel, trims, msrpFrom, msrpTo, configurations]
//   c: one row per build   [model, year, trim, drive, body, msrp, photo id, mpg label, mpg text, mpg kind, id8,
//      destination], plus a 13th item 1 on builds the catalog marks provisional. id8 is the first 8 characters of
//      the build's catalog id (/config-ids.json gives the full id); destination is 0 when none is recorded.
//      Read rows through lib/explore-data.ts, not by position.
//   n: under a build's id8, the note that tells it apart from a build with the same trim, drivetrain and body
//      (only those look-alikes have one; scripts/config-notes.txt).
//   r: the MSRP range to show where there is no MSRP of its own, as [low, high, model year or 0]: under "model|year"
//      for the unpriced builds of that model year (the verified MSRPs of the model's other versions), and under
//      "model" for a model whose newest model year has no verified MSRP but another year does (lib/catalog.ts).
// Numbers that point into a list are -1 when there is none; a missing MSRP is 0. mpg kind: 0 none, 1 the exact EPA
// sticker for the build, 2 an estimate (lib/mpg.ts mpgLine).
import { CATALOG, CONFIGS, id8, siblingRange } from "../lib/catalog";
import { mpgLine } from "../lib/mpg";

export const GET = () => {
  const lists: Record<string, string[]> = { makes: [], types: [], fuels: [], drives: [], bodies: [], s: [] };
  const at = (list: string, v: string | null | undefined) => {
    if (v == null || v === "") return -1;
    const l = lists[list];
    const i = l.indexOf(v);
    return i >= 0 ? i : l.push(v) - 1;
  };
  const index = new Map(CATALOG.map((c, i) => [c.key, i]));
  const m = CATALOG.map((c) => [c.key, at("makes", c.make), c.model, c.year, at("types", c.type), at("fuels", c.fuel), c.trims.length, c.msrpFrom ?? 0, c.msrpTo ?? 0, c.configs]);
  const r: Record<string, number[]> = {};
  CATALOG.forEach((car, i) => { if (car.msrpOther) r[i] = [car.msrpOther.low, car.msrpOther.high, car.msrpOther.year ?? 0]; });
  const c = CONFIGS.map(({ car, config }) => {
    const line = mpgLine(car.key, config);
    const others = config.msrp ? null : siblingRange(config);
    if (others) r[`${index.get(car.key)}|${config.year}`] = [others.low, others.high, others.year ?? 0];
    return [index.get(car.key), config.year, config.trim, at("drives", config.drive), at("bodies", config.body), config.msrp ?? 0, config.img,
      at("s", line?.label), at("s", line?.text), !line ? 0 : line.estimated ? 2 : 1,
      id8(config), config.dest ?? 0, ...(config.prov ? [1] : [])];
  });
  // The count of each kind of fuel economy line, printed by the build. They add up to every configuration.
  const kinds = [0, 0, 0];
  for (const row of c) kinds[row[9] as number]++;
  console.log(`\nfuel economy lines: ${kinds[1]} EPA + ${kinds[2]} "Est." + ${kinds[0]} with none = ${c.length} configurations`);
  const n = Object.fromEntries(CONFIGS.filter(({ config }) => config.note).map(({ config }) => ["i" + id8(config), config.note]));
  return new Response(JSON.stringify({ ...lists, m, c, r, n }), { headers: { "Content-Type": "application/json" } });
};
