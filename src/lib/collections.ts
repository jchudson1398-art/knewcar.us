// The lifestyle collections (Jacob approved the names and the cars, 2026-12-16). The lists are made by
// scripts/build-collections.mjs from the catalog. Membership is decided here for each configuration, never for a whole
// model: a collection with a price or fuel-economy limit only takes the configurations that meet it (Jacob,
// 2026-12-17: "only cars w an msrp of 25k or less are allowed in that one").
import fs from "node:fs";
import data from "../data/collections.json";
import { CATALOG, CONFIGS, id8, plugInByName } from "./catalog";
import { mpgLine, epaFor } from "./mpg";

type Raw = { slug: string; name: string; line: string; group: string; how: string; models: string[]; trims: string[]; cap?: number; floor?: number; mpg?: number; evCap?: number; awd?: boolean; plug?: boolean; hybrid?: boolean; withBody?: string; withNote?: string; ids?: string[] };
/** `from` is the lowest MSRP among the collection's configurations (null when none has one). `makes` is its brands, the ones with the most models first, at most four; `moreMakes` counts the rest. */
export interface Collection extends Raw { count: number; cover: string; href: string; ids: string[]; keys: string[]; from: number | null; makes: string[]; moreMakes: number }
const byKey = new Map(CATALOG.map((c) => [c.key, c]));
/** EPA combined MPG of a configuration, from the same line its card shows; null for electric cars and where there is none. */
const combined = (key: string, config: (typeof CONFIGS)[number]["config"]): number | null => {
  const m = mpgLine(key, config)?.text.match(/(\d+) combined/);
  return m ? Number(m[1]) : null;
};
export const COLLECTIONS: Collection[] = (data as Raw[]).map((c) => {
  const whole = new Set(c.models), trims = new Set(c.trims);
  const limited = c.cap != null || c.floor != null || c.mpg != null;
  const list = CONFIGS.filter(({ car, config }) => {
    // withBody: any build with that body joins too, whatever its model (the Mazda3 and Civic hatchbacks).
    const byNote = !!c.withNote && new RegExp(c.withNote, "i").test(config.note ?? "");
    if (!whole.has(car.key) && !trims.has(`${car.key}|${config.trim}`) && !(c.withBody && config.body === c.withBody) && !byNote && !c.ids?.includes(id8(config))) return false;
    // All-wheel drive only, where the drivetrain is on record (some brands do not list it; those stay in).
    if (c.awd && config.drive && !["AWD", "4WD"].includes(config.drive)) return false;
    const kind = epaFor(car.key, config)?.kind;
    if (c.plug && !(kind === "plugIn" || plugInByName(car, config))) return false;
    if (c.hybrid && !(car.fuel === "Hybrid" || kind === "hybrid" || kind === "plugIn" || plugInByName(car, config) || /hybrid|i-force max|phev|plug-in/i.test(`${car.key} ${config.trim}`))) return false;
    if (!limited) return true;
    const price = config.msrp ?? 0;
    if ((c.cap != null || c.floor != null) && !price) return false;          // no MSRP on record: cannot say it fits
    if (c.floor != null && price < c.floor) return false;
    if (c.mpg != null) {
      const n = combined(car.key, config);
      const ev = c.evCap != null && car.fuel === "Electric" && price > 0 && price <= c.evCap;
      if (!ev && !(n !== null && n >= c.mpg)) return false;
    }
    return c.cap == null || price <= c.cap;
  });
  const keys = [...new Set(list.map(({ car }) => car.key))];
  // A collection shows its own background picture (public/img/collections) when it has one.
  const own = fs.existsSync(`public/img/collections/${c.slug}.webp`);
  // What the card says about the cars inside (Jacob, 2026-12-19: the cards looked plain): the brands and the lowest MSRP.
  const prices = list.map(({ config }) => config.msrp ?? 0).filter((n) => n > 0);
  const perMake = new Map<string, Set<string>>();
  for (const { car } of list) (perMake.get(car.make) ?? perMake.set(car.make, new Set()).get(car.make)!).add(car.key);
  const makesAll = [...perMake.entries()].sort((a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0])).map(([m]) => m).filter((m) => fs.existsSync(`public/brands/${m.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.svg`));
  return { ...c, from: prices.length ? Math.min(...prices) : null, makes: makesAll.slice(0, 4), moreMakes: Math.max(0, perMake.size - Math.min(4, makesAll.length)),
    ids: list.map(({ config }) => id8(config)), keys, count: keys.length, cover: own ? `/img/collections/${c.slug}.webp` : `/img/cars/${keys[0]}.webp`, href: `/explore?collection=${c.slug}` };
});
export const GROUPS = [...new Set(COLLECTIONS.map((c) => c.group))].map((g) => ({ name: g, list: COLLECTIONS.filter((c) => c.group === g) }));
/** The four on the home page. */
export const FEATURED = ["out-of-office", "growing-together", "the-scenic-route", "under-25k-club"].map((s) => COLLECTIONS.find((c) => c.slug === s)!).filter(Boolean);
