// The models that come as both a gas car and a hybrid, each with one pair of versions to set side by side.
// Built from the catalog and the EPA ratings the site already holds. A pair is the same trim and drivetrain where the
// two share a trim name (Kia Sportage LX FWD); otherwise the lowest-priced version of each with the same drivetrain,
// and the page says which. A model with no gas and hybrid version on the same drivetrain is left out. Nothing is guessed: a version with no MSRP or no EPA combined figure is left out.
import { CATALOG, CONFIGS, carImage, carUrl } from "./catalog";
import { epaFor } from "./mpg";

export interface Side { trim: string; drive: string | null; year: number; msrp: number; dest: number; mpg: number }
export interface Pair { key: string; name: string; img: string; url: string; gas: Side; hybrid: Side; sameTrim: boolean }

const byKey = new Map(CATALOG.map((c) => [c.key, c]));
const plain = (trim: string) => trim.toLowerCase().replace(/hybrid|i-force max|\bhev\b/g, "").replace(/\s+/g, " ").trim();

function build(): Pair[] {
  const sides = new Map<string, { gas: Side[]; hybrid: Side[] }>();
  for (const { car, config } of CONFIGS) {
    const epa = epaFor(car.key, config);
    if (!epa || !(epa.kind === "gas" || epa.kind === "hybrid") || !epa.combined || !config.msrp) continue;
    const base = car.key.replace(/-hybrid$/, "");
    const slot = sides.get(base) ?? { gas: [], hybrid: [] };
    slot[epa.kind].push({ trim: config.trim, drive: config.drive ?? null, year: config.year, msrp: config.msrp, dest: config.dest ?? 0, mpg: epa.combined });
    sides.set(base, slot);
  }
  const out: Pair[] = [];
  for (const [base, s] of sides) {
    const car = byKey.get(base);
    if (!car || !s.gas.length || !s.hybrid.length) continue;
    const cheap = (a: Side, b: Side) => a.msrp - b.msrp;
    const hybrids = [...s.hybrid].sort(cheap), gases = [...s.gas].sort(cheap);
    let gas: Side | undefined, hybrid: Side | undefined, sameTrim = false;
    // Same trim and drivetrain first, the same model year before a mixed pair; then the lowest-priced of each with the
    // same drivetrain. A model whose gas and hybrid versions share no drivetrain is left out: it would not be a fair pair.
    const tries: [boolean, (h: Side, g: Side) => boolean][] = [
      [true, (h, g) => g.year === h.year && plain(g.trim) === plain(h.trim) && plain(h.trim) !== ""],
      [true, (h, g) => plain(g.trim) === plain(h.trim) && plain(h.trim) !== ""],
      [false, (h, g) => g.year === h.year],
      [false, () => true],
    ];
    for (const [same, ok] of tries) {
      for (const h of hybrids) { const g = gases.find((x) => x.drive === h.drive && ok(h, x)); if (g) { gas = g; hybrid = h; sameTrim = same; break; } }
      if (gas) break;
    }
    if (!gas || !hybrid) continue;
    out.push({ key: base, name: `${car.make} ${car.model}`, img: carImage(car), url: carUrl(car), gas, hybrid, sameTrim });
  }
  return out.sort((a, b) => a.name.localeCompare(b.name));
}
export const HYBRID_PAIRS: Pair[] = build();
