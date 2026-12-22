// Official EPA fuel economy and electric range, from src/data/mpg.json (built by scripts/build-mpg.py from
// fueleconomy.gov). Shown like a window sticker: one set of numbers per version, never a range (Jacob, 2026-11-29).
import data from "../data/mpg.json";
import byIdData from "../data/mpg-by-id.json";
import exactByIdData from "../data/mpg-exact-by-id.json";
import type { Config } from "./catalog";

export interface Sticker {
  kind: "gas" | "hybrid" | "plugIn" | "electric";
  name?: string;
  city?: number | null; highway?: number | null; combined?: number | null;
  rangeMiles?: number | null; mpge?: number | null; cityMpge?: number | null; highwayMpge?: number | null;
  electricRangeMiles?: number | null;
  source?: string;
  /** The manufacturer words the range as "up to". */
  upTo?: boolean;
  /** The manufacturer's own estimate, where the EPA does not rate the vehicle. */
  makerEstimate?: boolean;
}
/**
 * One exact figure per configuration id (Jacob, 2026-12-20: every car its EPA rating, else the manufacturer's own
 * published figure): the EPA row for the build's own engine, drive and body, or the manufacturer's page
 * (scripts/epa/exact/). It comes before every other line, so it replaces "Est." and "No EPA rating yet".
 */
const EXACT_BY_ID = exactByIdData as unknown as Record<string, Sticker>;
/** A model the EPA file does not list: the manufacturer's own EPA estimates, or Jacob's "Est." figures. */
export interface Extra { source?: string; sourceUrl?: string; note?: string; estimate?: { name: string; parts: [string, string][] }[] }
const D = data as unknown as {
  models: Record<string, { years?: number[]; versions?: Sticker[] } & Extra>;
  configs: Record<string, Sticker>;
  estimates: Record<string, (Sticker & { estimate: "leastEfficient" }) | { estimate: "owner"; text: string }>;
};
/** Lines by configuration id for the configurations mpg.json leaves out (scripts/build-mpg-by-id.py). */
const BY_ID = byIdData as unknown as Record<string, (Sticker & { estimate?: "leastEfficient" | "sameCar" }) | { estimate: "owner"; text: string }>;
/** Where a model's numbers come from, when not the EPA file. */
export const extraFor = (key: string): Extra | null => (D.models[key] && !D.models[key].years ? D.models[key] : null);

/** The credit line fueleconomy.gov asks for. */
export const EPA_CREDIT = "Courtesy of FuelEconomy.gov, U.S. Dept. of Energy.";
export const KIND_LABEL: Record<Sticker["kind"], string> = { gas: "Gas", hybrid: "Hybrid", plugIn: "Plug-in hybrid", electric: "Electric" };

/** Every EPA version of a model, gas first. Empty when the EPA file does not list the model. */
export const epaVersions = (key: string): Sticker[] => D.models[key]?.versions ?? [];

/** The exact sticker for one configuration, or null when more than one EPA rating could fit it. */
export const epaFor = (key: string, c: Config): Sticker | null => D.configs[`${key}|${c.year}|${c.trim}|${c.drive ?? ""}|${c.body ?? ""}`] ?? null;

/**
 * The figure every configuration shows (Jacob, 2026-12-02: every configuration must have MPG): its exact EPA
 * sticker, or else an estimate labelled "Est.": the model's least efficient EPA version for that drivetrain and
 * powertrain, or, for models the EPA does not rate, the unloaded owner figure.
 */
export function mpgLine(key: string, c: Config): { label: string; text: string; estimated: boolean } | null {
  // An electric or plug-in look-alike of a gas version: no figure rather than the gas one (scripts/build-mpg-by-id.py).
  const own = EXACT_BY_ID[c.id];
  if (own) return { label: own.source ? (own.makerEstimate ? `${own.source} est.` : `${own.source} EPA est.`) : "EPA", text: stickerLine(own), estimated: false };
  if ((BY_ID[c.id] as { none?: boolean } | undefined)?.none) return null;
  const exact = epaFor(key, c);
  if (exact) return { label: exact.source ? `${exact.source} EPA est.` : "EPA", text: stickerLine(exact), estimated: false };
  // A line by configuration id comes first: it is for this exact configuration, where the other is model-wide.
  const e = BY_ID[c.id] ?? D.estimates?.[`${key}|${c.year}|${c.trim}|${c.drive ?? ""}|${c.body ?? ""}`];
  if (!e) return null;
  if (!e.estimate) return { label: "EPA", text: stickerLine(e), estimated: false };
  if (e.estimate === "owner") return { label: "MPG", text: e.text, estimated: true };
  return { label: "MPG", text: `Est. ${stickerLine(e)}`, estimated: true };
}

/** Shown where a configuration has no figure of any kind. */
export const NO_MPG = "No EPA rating yet";
/** The one fuel economy line on the front of a configuration card and in a configuration row: "EPA 29 city / 37 hwy / 32 combined MPG", "Est. …", or NO_MPG. */
export function mpgFront(key: string, c: Config): string {
  const line = mpgLine(key, c);
  return !line ? NO_MPG : line.estimated ? line.text : `${line.label} ${line.text}`;
}
/** 1: the configuration's own EPA figure; 2: an estimate labelled "Est."; 0: none. */
export const mpgKind = (key: string, c: Config): 0 | 1 | 2 => { const line = mpgLine(key, c); return !line ? 0 : line.estimated ? 2 : 1; };

/** Sticker numbers as short pairs, for example [["City", "29 MPG"], ["Highway", "37 MPG"], ["Combined", "32 MPG"]]. */
export function stickerParts(s: Sticker): [string, string][] {
  const out: [string, string][] = [];
  if (s.kind === "electric") {
    if (s.rangeMiles) out.push(["Range", `${s.rangeMiles} mi`]);
    if (s.mpge) out.push(["Combined", `${s.mpge} MPGe`]);
    return out;
  }
  if (s.kind === "plugIn" && s.electricRangeMiles) out.push(["Electric", `${s.electricRangeMiles} mi`]);
  if (s.kind === "plugIn" && s.mpge) out.push(["Combined", `${s.mpge} MPGe`]);
  if (s.city) out.push(["City", `${s.city} MPG`]);
  if (s.highway) out.push(["Highway", `${s.highway} MPG`]);
  if (s.combined) out.push(["Combined", `${s.combined} MPG`]);
  return out;
}

/** One line: "29 city / 37 highway / 32 combined MPG", or "312 mi range / 104 MPGe". */
export function stickerLine(s: Sticker): string {
  if (s.kind === "electric") return [s.rangeMiles && `${s.upTo ? "Up to " : ""}${s.rangeMiles} mi range`, s.mpge && `${s.mpge} MPGe`].filter(Boolean).join(" / ");
  const mpg = [s.city && `${s.city} city`, s.highway && `${s.highway} hwy`, s.combined && `${s.combined} combined`].filter(Boolean).join(" / ");
  if (s.kind === "plugIn" && !mpg) return [s.electricRangeMiles && `${s.electricRangeMiles} mi electric`, s.mpge && `${s.mpge} MPGe`].filter(Boolean).join(" / ");
  return s.kind === "plugIn" && s.electricRangeMiles ? `${s.electricRangeMiles} mi electric, then ${mpg} MPG` : `${mpg} MPG`;
}

/** One column of the fuel economy table on a model page: its heading, the unit named once above it, and the number. */
export interface StickerColumn { label: string; unit: string; value: (s: Sticker) => number | null | undefined }
const MPG_COLUMNS: StickerColumn[] = [
  { label: "City", unit: "MPG", value: (s) => s.city },
  { label: "Highway", unit: "MPG", value: (s) => s.highway },
  { label: "Combined", unit: "MPG", value: (s) => s.combined },
];
/**
 * The columns for a set of versions, with the same numbers stickerParts gives: city, highway and combined MPG for
 * gas and hybrid; range and combined MPGe for electric; electric miles and MPGe first for plug-in hybrids, then
 * whichever MPG figures at least one version has.
 */
export function stickerColumns(rows: Sticker[]): StickerColumn[] {
  const kind = rows[0]?.kind;
  if (kind === "electric") return [{ label: "Range", unit: "Miles", value: (s) => s.rangeMiles }, { label: "Combined", unit: "MPGe", value: (s) => s.mpge }];
  if (kind !== "plugIn") return MPG_COLUMNS;
  const plug: StickerColumn[] = [{ label: "Electric", unit: "Miles", value: (s) => s.electricRangeMiles }, { label: "Combined", unit: "MPGe", value: (s) => s.mpge }, ...MPG_COLUMNS];
  return plug.filter((c) => rows.some((s) => c.value(s)));
}
