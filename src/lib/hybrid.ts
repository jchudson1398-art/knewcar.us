// The models that come as both a gas car and a hybrid, each with one pair of versions to set side by side.
// Built from the catalog and the EPA ratings the site already holds. A pair is the same trim and drivetrain where the
// trim and drivetrain as gas and as hybrid (Kia Sportage LX FWD), so the only thing the extra money buys is the hybrid
// system. A model whose hybrid starts at a higher trim (Honda CR-V, Accord, Toyota Corolla Cross) is left out, and so is
// one with no shared drivetrain. Nothing is guessed: a version with no MSRP or no EPA combined figure is left out.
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
    // Same trim and drivetrain only (Jacob, 2026-12-26: "you could compare one trim vs another and it still be factored
    // in"), so the hybrid system is the only difference. The same model year before a mixed pair. A model with no such
    // pair is left out.
    const tries: [boolean, (h: Side, g: Side) => boolean][] = [
      [true, (h, g) => g.year === h.year && plain(g.trim) === plain(h.trim) && plain(h.trim) !== ""],
      [true, (h, g) => plain(g.trim) === plain(h.trim) && plain(h.trim) !== ""],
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
