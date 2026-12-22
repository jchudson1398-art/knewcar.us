// The cars the website shows: a snapshot of the KnewCar catalog (scripts/build-catalog.py). One entry per model,
// with its body type and powertrain. Verified MSRP only; no payments or offers: those live in the app.
import data from "../data/catalog.json";
import configData from "../data/configs.json";

export interface Car {
  key: string;
  make: string;
  model: string;
  year: number;
  type: string | null;
  fuel: string | null;
  /** How many configurations (trim, drivetrain, body) of this model the app has, across its model years. */
  configs: number;
  /** Model years in the app, newest first. */
  years: number[];
  /** Trims of the newest model year, with the drivetrains each comes in when the catalog records them. */
  /** lbMin/lbMax: lightest and heaviest published curb weight in pounds. lbThird: from a third-party source. */
  trims: { name: string; drive: string[]; msrp: number | null; photo?: boolean; lbMin?: number; lbMax?: number; lbThird?: boolean }[];
  /**
   * Lowest and highest verified MSRP of the newest model year (destination excluded); null when none is verified.
   * The snapshot gives each trim's lowest MSRP, so the high is raised here to the dearest priced configuration.
   */
  msrpFrom: number | null;
  msrpTo: number | null;
  /** Only when the newest model year has no verified MSRP but another model year does: that range, and its year. */
  msrpOther?: Range;
}
/** A low and a high verified MSRP. `year` is set when every price in it is from one model year other than the one shown. */
export interface Range { low: number; high: number; year?: number }

const span = (list: { msrp: number | null; to?: number; year: number }[], shownYear: number): Range | null => {
  const priced = list.filter((c) => c.msrp);
  if (!priced.length) return null;
  const years = [...new Set(priced.map((c) => c.year))];
  const prices = priced.flatMap((c) => [c.msrp!, c.to ?? c.msrp!]);
  return { low: Math.min(...prices), high: Math.max(...prices), ...(years.length === 1 && years[0] !== shownYear ? { year: years[0] } : {}) };
};
const configsOf = new Map<string, Config[]>();
for (const c of configData as Config[]) configsOf.set(c.key, [...(configsOf.get(c.key) ?? []), c]);

export const CATALOG: Car[] = (data as Car[]).map((car): Car => {
  const mine = configsOf.get(car.key) ?? [];
  if (car.msrpFrom) {
    const top = Math.max(car.msrpTo ?? car.msrpFrom, ...mine.filter((c) => c.year === car.year && c.msrp).map((c) => c.to ?? c.msrp!));
    return { ...car, msrpTo: top };
  }
  // The snapshot has no price for a model whose cards take their MSRP from the builds folded into them (GM and
  // Ram trucks, vans and big SUVs): its range is then the low and high of its newest model year's cards.
  const own = span(mine.filter((c) => c.year === car.year), car.year);
  if (own) return { ...car, msrpFrom: own.low, msrpTo: own.high };
  const other = span(mine, car.year);
  return other ? { ...car, msrpOther: other } : car;
});

/** One configuration the app has: a trim in a model year, with its drivetrain and body where the catalog records them. */
export interface Config {
  /** The model's key in CATALOG. */
  key: string;
  year: number;
  trim: string;
  drive: string | null;
  body: string | null;
  /** Verified current MSRP without destination, or null. On a card with `builds`, the lowest of its builds. */
  msrp: number | null;
  /** Only on a card that folds several builds with different prices (a truck trim with its cabs, beds, engines and
   *  drives): the highest verified MSRP among them. The card then reads "From $X MSRP". See scripts/build-configs.py. */
  to?: number;
  /** How many priced builds are folded into the card, when its MSRP comes from them. */
  builds?: number;
  /** Photo id: the picture is /img/cfg/<img>.webp. Configurations that look the same share one photo. */
  img: string;
  /** The configuration's id in the catalog (a uuid). It never changes while the catalog keeps the row. */
  id: string;
  /** Destination charge in whole dollars as the catalog records it, or null when none is recorded. */
  dest: number | null;
  /** Present only on configurations the catalog still marks provisional. */
  prov?: true;
  /** What sets this configuration apart from another with the same trim, drivetrain and body (for example
   *  "6-speed manual" or "CrewMax, 5.5-ft bed"), in the catalog's words. Only on those look-alikes (scripts/config-notes.txt). */
  note?: string;
}
/** The line under a configuration's name: trim, drivetrain, body, and the note that tells look-alikes apart. */
export const configSub = (c: Config) => [c.trim, c.drive, c.body, c.note].filter(Boolean).join(" · ");
/** The short form of a configuration id used in links and data files: its first 8 characters (unique; checked by scripts/build-configs.py). */
export const id8 = (c: Config) => c.id.slice(0, 8);
/** A plug-in hybrid by its own name or note: "Plug-in", PHEV, 4xe, Porsche's E-Hybrid, Volvo's T8 (Jacob 2026-12-20: "the T8 and the Porsche hybrid, definitely add those to the plugins"). */
export const PLUG_IN_NAME = /plug-in|phev|4xe|e-hybrid|^T8\b/i;
export const plugInByName = (car: Car, c: Config) => PLUG_IN_NAME.test(car.key) || PLUG_IN_NAME.test(c.trim) || /plug-in hybrid/i.test(c.note ?? "");
/** An open-top build: the model is a convertible, or the build's own name says Convertible, Cabriolet or Roadster (Jacob 2026-12-20: "Definitely add Cabriolet as a convertible ... across all convertibles, even in the body style"). */
export const OPEN_TOP = /convertible|cabriolet|roadster/i;
export const openTop = (car: Car, c: Config) => car.type === "Convertible" || OPEN_TOP.test(c.trim) || OPEN_TOP.test(c.body ?? "");
const byKey = new Map(CATALOG.map((c) => [c.key, c]));
export const CONFIGS = (configData as Config[]).map((config) => ({ config, car: byKey.get(config.key)! }));

export const carName = (c: Car) => `${c.year} ${c.make} ${c.model}`;
export const CONFIG_TOTAL = CATALOG.reduce((n, c) => n + c.configs, 0);
export const carUrl = (c: Car) => `/cars/${c.key}/`;
export const configsLabel = (n: number) => `${n} ${n === 1 ? "configuration" : "configurations"} in the app`;
export const money = (n: number) => `$${n.toLocaleString("en-US")}`;

/** A price as shown: the bold amount and the small word after it. With no amount, `unit` is the whole line, shown faint. */
export interface PriceText { amount: string; unit: string }
export const NO_MSRP = "MSRP not yet verified";
export const rangeText = (low: number, high: number) => (low === high ? money(low) : `${money(low)} to ${money(high)}`);
/** What to call the prices of a model's other versions: a range, or one figure when they all share it. */
export const othersWord = (r: Range) => (r.low === r.high ? "MSRP of other versions" : "MSRP range");
/** `own` is a price of the car itself; otherwise it is the range of the model's other versions and says so. */
export const priceText = (r: Range | null | undefined, own: boolean): PriceText =>
  r ? { amount: rangeText(r.low, r.high), unit: `${own ? "MSRP" : othersWord(r)}${r.year ? ` (${r.year})` : ""}` } : { amount: "", unit: NO_MSRP };
/** A model: the low and high verified MSRP of its newest model year, or of the model year that has prices. */
export const modelRange = (c: Car): Range | null => (c.msrpFrom ? { low: c.msrpFrom, high: c.msrpTo ?? c.msrpFrom } : c.msrpOther ?? null);
export const modelPrice = (c: Car): PriceText => priceText(modelRange(c), true);
/**
 * A version without a verified MSRP of its own: the low and high verified MSRP of the model's other versions, from
 * the same model year when any is priced there, otherwise from the model overall. Null when the model has none.
 * Never an estimate: only verified prices of real versions go in.
 */
export function siblingRange(config: Config): Range | null {
  const mine = configsOf.get(config.key) ?? [];
  return span(mine.filter((c) => c.year === config.year), config.year) ?? span(mine, config.year);
}
/**
 * A configuration shows one MSRP: its own. With none verified it says so. It never borrows the low and high of
 * the model's other versions (Jacob, 2026-12-15: a card must not show two MSRPs).
 */
export const configPrice = (config: Config): PriceText =>
  !config.msrp ? priceText(null, false) : config.to ? { amount: `From ${money(config.msrp)}`, unit: "MSRP" } : priceText({ low: config.msrp, high: config.msrp }, true);
/** One line of plain text, for labels and sentences. */
export const priceLine = (p: PriceText) => [p.amount, p.unit].filter(Boolean).join(" ");
/** A brand's page: /brands/toyota, /brands/mercedes-benz. */
export const brandSlug = (make: string) => make.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const brandUrl = (make: string) => `/brands/${brandSlug(make)}/`;
/** The brands listed under "Luxury" on /brands; every other brand is under "Mainstream". A grouping for browsing only. */
export const LUXURY_BRANDS = ["Acura", "Audi", "BMW", "Cadillac", "Genesis", "Lexus", "Lincoln", "Mercedes-Benz"];
export const carImage = (c: Car) => `/img/cars/${c.key}.webp`;
// A "+" is kept as "plus", so "PREMIUM" and "PREMIUM+" have their own photos (same rule as scripts/fetch-trim-photos.py).
const trimSlug = (s: string) => s.toLowerCase().replace(/\+/g, " plus ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/** The trim's own photo when one was exported, else the model's photo. */
export const trimImage = (c: Car, t: Car["trims"][number]) => (t.photo ? `/img/trims/${c.key}--${trimSlug(t.name)}.webp` : carImage(c));

/** Words a shopper might type for each kind of car, added to what search matches. */
const ALSO: Record<string, string> = {
  Truck: "pickup",
  SUV: "crossover",
  Minivan: "van family",
  Convertible: "sports",
  Coupe: "sports",
  Electric: "ev",
  Hybrid: "hybrid",
  "Hybrid available": "hybrid",
};

/** Lower-case text that search matches against. */
export const carSearchText = (c: Car) =>
  [c.make, c.model, c.year, c.type, c.fuel, ALSO[c.type ?? ""], ALSO[c.fuel ?? ""]].filter(Boolean).join(" ").toLowerCase();

export const FILTERS = ["All", "SUV", "Truck", "Sedan", "Hatchback", "Minivan", "Coupe", "Convertible", "Van", "Electric", "Hybrid"] as const;
