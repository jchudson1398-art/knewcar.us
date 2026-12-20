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
//   f: under a build's id8, the highest MSRP among the builds folded into the card, when it folds several with
//      different prices (a truck trim): the card's own MSRP is then the lowest and reads "From $X MSRP".
//   r: for a model with no verified MSRP in its newest model year, the range to show from another model year,
//      as [low, high, model year or 0], under the model's position in m. Configurations have no entry: a
//      configuration shows its own MSRP or says none is verified (Jacob, 2026-12-15).
// Numbers that point into a list are -1 when there is none; a missing MSRP is 0. mpg kind: 0 none, 1 the exact EPA
// sticker for the build, 2 an estimate (lib/mpg.ts mpgLine).
import { CATALOG, CONFIGS, id8, openTop, plugInByName } from "../lib/catalog";
import { epaFor, mpgLine } from "../lib/mpg";
import { COLLECTIONS } from "../lib/collections";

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
    return [index.get(car.key), config.year, config.trim, at("drives", config.drive), at("bodies", config.body), config.msrp ?? 0, config.img,
      at("s", line?.label), at("s", line?.text), !line ? 0 : line.estimated ? 2 : 1,
      id8(config), config.dest ?? 0, ...(config.prov ? [1] : [])];
  });
  // The count of each kind of fuel economy line, printed by the build. They add up to every configuration.
  const kinds = [0, 0, 0];
  for (const row of c) kinds[row[9] as number]++;
  console.log(`\nfuel economy lines: ${kinds[1]} EPA + ${kinds[2]} "Est." + ${kinds[0]} with none = ${c.length} configurations`);
  const n = Object.fromEntries(CONFIGS.filter(({ config }) => config.note).map(({ config }) => ["i" + id8(config), config.note]));
  const f = Object.fromEntries(CONFIGS.filter(({ config }) => config.to).map(({ config }) => ["i" + id8(config), config.to]));
  // k: the builds whose own EPA sticker says plug-in hybrid, by id8 (for the fuel filter).
  // A build whose own name or note says it is a plug-in (E-Hybrid, T8, PHEV ...) counts too (Jacob, 2026-12-20).
  const k = CONFIGS.filter(({ car, config }) => epaFor(car.key, config)?.kind === "plugIn" || plugInByName(car, config)).map(({ config }) => id8(config));
  // v: open-top builds of models that are not convertibles themselves (911 Cabriolet, CLE Cabriolet, SL Roadster ...),
  // so the Convertible body style finds them (Jacob, 2026-12-20).
  const v = CONFIGS.filter(({ car, config }) => car.type !== "Convertible" && openTop(car, config)).map(({ config }) => id8(config));
  console.log(`plug-in hybrid builds: ${k.length}`);
  // l: the collections, as [slug, name, the id8 of every build in it] (lib/collections.ts decides build by build).
  const l = COLLECTIONS.map((x) => [x.slug, x.name, x.ids]);
  console.log("collections: " + COLLECTIONS.map((x) => `${x.name} ${x.keys.length} models / ${x.ids.length} builds`).join("; "));
  return new Response(JSON.stringify({ ...lists, m, c, r, n, f, k, v, l }), { headers: { "Content-Type": "application/json" } });
};
