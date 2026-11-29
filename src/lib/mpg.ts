// Official EPA fuel economy and electric range for each model, from src/data/mpg.json (built by
// scripts/build-mpg.py from fueleconomy.gov). A model the EPA file does not list has no entry and shows nothing.
import data from "../data/mpg.json";

interface Entry {
  years: number[];
  versions: number;
  mpg?: { combined: [number, number] | null; city: [number, number] | null; highway: [number, number] | null };
  ev?: { rangeMiles: [number, number] | null; mpge: [number, number] | null };
  plugIn?: { electricRangeMiles: [number, number] | null; mpge: [number, number] | null };
}
const MPG = data as unknown as Record<string, Entry>;

/** The credit line fueleconomy.gov asks for. */
export const EPA_CREDIT = "Courtesy of FuelEconomy.gov, U.S. Dept. of Energy.";
const span = (r: [number, number] | null | undefined, unit: string) => (r ? (r[0] === r[1] ? `${r[0]} ${unit}` : `${r[0]} to ${r[1]} ${unit}`) : null);

export const epa = (key: string): Entry | null => MPG[key] ?? null;

/** One short line, for cards: "EPA 38 to 43 MPG combined", or for an electric model "EPA range 283 to 312 miles". */
export function epaShort(key: string): string | null {
  const e = MPG[key];
  if (!e) return null;
  if (e.ev?.rangeMiles) return `EPA range ${span(e.ev.rangeMiles, "miles")}`;
  if (e.plugIn?.electricRangeMiles) return `EPA ${span(e.plugIn.electricRangeMiles, "miles")} electric`;
  if (e.mpg?.combined) return `EPA ${span(e.mpg.combined, "MPG")} combined`;
  return null;
}

/** The full set of lines for a model page. */
export function epaLines(key: string): [string, string][] {
  const e = MPG[key];
  if (!e) return [];
  const out: [string, string][] = [];
  if (e.ev?.rangeMiles) out.push(["Electric range", span(e.ev.rangeMiles, "miles")!]);
  if (e.ev?.mpge) out.push(["Efficiency", span(e.ev.mpge, "MPGe")!]);
  if (e.plugIn?.electricRangeMiles) out.push(["Electric range", span(e.plugIn.electricRangeMiles, "miles")!]);
  if (e.mpg?.combined) out.push([e.plugIn ? "On gas, combined" : "Combined", span(e.mpg.combined, "MPG")!]);
  if (e.mpg?.city) out.push(["City", span(e.mpg.city, "MPG")!]);
  if (e.mpg?.highway) out.push(["Highway", span(e.mpg.highway, "MPG")!]);
  return out;
}
