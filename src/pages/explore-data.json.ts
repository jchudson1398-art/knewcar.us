// Everything the Explore page needs to draw its cards in the browser, as one compact file loaded once
// (2026-12-11: the page used to carry every card as HTML, about 8 MB). Short rows instead of named fields, and each
// repeated string (make, type, fuel, drivetrain, body, fuel-economy line) is stored once and referred to by number.
//   m: one row per model   [key, make, model, year, type, fuel, trims, msrpFrom, msrpTo, configurations]
//   c: one row per build   [model, year, trim, drive, body, msrp, photo id, mpg label, mpg text, mpg kind]
// Numbers that point into a list are -1 when there is none; a missing MSRP is 0. mpg kind: 0 none, 1 the exact EPA
// sticker for the build, 2 an estimate (lib/mpg.ts mpgLine).
import { CATALOG, CONFIGS } from "../lib/catalog";
import { epaFor, mpgLine } from "../lib/mpg";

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
  const c = CONFIGS.map(({ car, config }) => {
    const line = mpgLine(car.key, config);
    return [index.get(car.key), config.year, config.trim, at("drives", config.drive), at("bodies", config.body), config.msrp ?? 0, config.img,
      at("s", line?.label), at("s", line?.text), epaFor(car.key, config) ? 1 : line?.estimated ? 2 : 0];
  });
  return new Response(JSON.stringify({ ...lists, m, c }), { headers: { "Content-Type": "application/json" } });
};
