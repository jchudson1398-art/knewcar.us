// "My Numbers" (Jacob, 2026-12-15): a Premium member's trade-in and payment goal, asked once when they join and
// always one tap away. The answers change the numbers on the back of every configuration card.
//
// TEMPORARY, like the rest of Premium (see plus.ts): the answers are kept in this browser only, until membership
// accounts exist. Standard rates only (src/data/rates.json); nothing here is an offer.

export interface Numbers {
  /** What the trade-in is worth, in dollars. 0 when there is none. */
  trade: number;
  /** What is still owed on the trade-in, in dollars. */
  owed: number;
  /** Monthly payment goal, in dollars. 0 when none was given. */
  goal: number;
  /** The low end of a payment range, in dollars (Jacob, 2026-12-17: "a range like the app"). 0 for a single payment; then `goal` is the top of the range. */
  goalMin: number;
  /** Down payment, in dollars. */
  down: number;
  /** A credit range id from rates.json. */
  credit: string;
  /** The loan lengths to show, in months, shortest first. At least one (Jacob, 2026-12-15: more than one can be chosen). */
  terms: number[];
  /** How the member means to pay (Jacob, 2026-12-17: "a lease or finance question"; 2026-12-18: cash too, which keeps MSRP showing and no monthly payment). */
  pay: "cash" | "finance" | "lease";
  /** Lease length asked for, in months. The card shows the nearest length the manufacturer quoted. */
  leaseTerm: number;
  /** Roughly how many miles a year the member drives. A lease card shows the nearest mileage the manufacturer quoted; gas is figured on this. */
  miles: number;
  /** Add an estimate of gas to the monthly figure (Jacob, 2026-12-18: "gas mileage computed with their monthly budget"). */
  gas: boolean;
  /** The member's own price for a gallon of gas, in dollars. 0 when not given: then their state's average is used (src/data/gas-prices.json). */
  gasPrice: number;
}

export const DEFAULTS: Numbers = { trade: 0, owed: 0, goal: 0, goalMin: 0, down: 0, credit: "prime", terms: [60], pay: "finance", leaseTerm: 36, miles: 12000, gas: false, gasPrice: 0 };
export const MILES = [7500, 10000, 12000, 15000, 20000];

/**
 * Gas for a month, in whole dollars: the miles driven in a month, over the car's combined MPG, times the price a
 * gallon: the member's own when they typed one, otherwise the average for their state (Jacob, 2026-12-18:
 * "based off the average fuel price in Texas of $x.XX"). null when gas was not asked for, or the car has no MPG figure to use
 * (an electric or plug-in car, or one with no fuel economy on file).
 */
export const gasMonthly = (n: Numbers, mpg: number | null | undefined, statePrice = 0): number | null => {
  const price = n.gasPrice > 0 ? n.gasPrice : statePrice;
  return n.gas && price > 0 && mpg && mpg > 0 ? Math.round((n.miles / 12 / mpg) * price) : null;
};
/** The combined MPG in a card's fuel-economy text ("47 city / 45 hwy / 46 combined MPG"). null for an electric or plug-in car, a figure given as a range ("11–13 MPG"), or no figure. */
export const combinedMpg = (text: string | null | undefined): number | null => {
  // A plug-in hybrid's text ("34 mi electric, then ... 25 combined MPG") is left out: how much gas it burns depends on charging.
  if (/electric|MPGe/i.test(text ?? "")) return null;
  const m = /(\d+(?:\.\d+)?)\s*combined\s*MPG/i.exec(text ?? "");
  return m ? Number(m[1]) : null;
};
export const TERMS = [36, 48, 60, 72, 84];

export interface RateTable {
  bands: { id: string; label: string; rate: number }[];
  termAdjust: Record<string, number>;
}

export interface Deal {
  /** Trade-in value less what is owed on it, in cents. Negative when more is owed than it is worth. */
  equity: number;
  down: number;
  /** Out the door, less the trade-in's equity and the down payment, in cents. Never below zero. */
  financed: number;
  apr: number;
  term: number;
  creditLabel: string;
  /** Monthly payment in cents. */
  payment: number;
  /** Cents over (positive) or under (negative or zero) the monthly goal. null when there is no goal. */
  overGoal: number | null;
}

/** The loan sums for one car and one loan length: what is left to finance after the trade-in and down payment, and its payment. */
export function deal(outTheDoor: number, n: Numbers, rates: RateTable, months: number = n.terms[0]): Deal {
  const band = rates.bands.find((b) => b.id === n.credit) ?? rates.bands.find((b) => b.id === DEFAULTS.credit)!;
  const term = TERMS.includes(months) ? months : DEFAULTS.terms[0];
  const apr = Math.round((band.rate + (rates.termAdjust[String(term)] ?? 0)) * 100) / 100;
  const equity = Math.round((n.trade - n.owed) * 100);
  const down = Math.round(n.down * 100);
  const financed = Math.max(0, outTheDoor - equity - down);
  const r = apr / 1200;
  const payment = Math.round(r === 0 ? financed / term : (financed * r) / (1 - Math.pow(1 + r, -term)));
  return { equity, down, financed, apr, term, creditLabel: band.label, payment, overGoal: n.goal > 0 ? payment - Math.round(n.goal * 100) : null };
}

/** A typed amount ("12,500", "$12500") as whole dollars. Anything that is not a number of zero or more is 0. */
export const dollars = (s: string): number => {
  const v = Number(s.replace(/[$,\s]/g, ""));
  return Number.isFinite(v) && v > 0 ? Math.min(Math.round(v), 9_999_999) : 0;
};

/** The chosen loan lengths, shortest first, without repeats. With none chosen it is 60 months. */
export const cleanTerms = (list: unknown[]): number[] => {
  const picked = TERMS.filter((t) => list.includes(t));
  return picked.length ? picked : [...DEFAULTS.terms];
};

/** One deal per chosen loan length, shortest first. */
export const deals = (outTheDoor: number, n: Numbers, rates: RateTable): Deal[] => n.terms.map((t) => deal(outTheDoor, n, rates, t));

/** Cleans whatever was stored, so a damaged or hand-edited entry can never break a page. */
export function clean(raw: unknown): Numbers {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const num = (k: string) => (typeof o[k] === "number" && Number.isFinite(o[k]) && (o[k] as number) > 0 ? Math.round(o[k] as number) : 0);
  // A range is kept low end first; a low end with no top, or one equal to the top, is a single payment.
  const a = num("goalMin"), b = num("goal"), goal = Math.max(a, b), goalMin = a && b && a !== b ? Math.min(a, b) : 0;
  return {
    trade: num("trade"), owed: num("owed"), goal, goalMin, down: num("down"),
    credit: typeof o.credit === "string" ? o.credit : DEFAULTS.credit,
    terms: cleanTerms(Array.isArray(o.terms) ? o.terms : [o.term]),   // "term" is how one length was stored at first
    pay: o.pay === "lease" ? "lease" : o.pay === "cash" ? "cash" : "finance",
    leaseTerm: [24, 36, 48].includes(o.leaseTerm as number) ? (o.leaseTerm as number) : DEFAULTS.leaseTerm,
    miles: MILES.includes(o.miles as number) ? (o.miles as number) : DEFAULTS.miles,
    gas: o.gas === true,
    gasPrice: typeof o.gasPrice === "number" && Number.isFinite(o.gasPrice) && o.gasPrice > 0 && o.gasPrice < 20 ? Math.round(o.gasPrice * 100) / 100 : 0,
  };
}

// ---- Kept in this browser ---------------------------------------------------------------------------------------
const KEY = "kc_numbers";
const ASKED = "kc_numbers_asked";

export const getNumbers = (): Numbers => {
  try { return clean(JSON.parse(localStorage.getItem(KEY) ?? "{}")); } catch { return clean(null); }
};
/** Saves the answers and tells the page, so open card backs redo their sums. */
export const setNumbers = (n: Numbers) => {
  try { localStorage.setItem(KEY, JSON.stringify(clean(n))); } catch { /* storage unavailable: nothing is kept */ }
  document.dispatchEvent(new CustomEvent("kc:numbers"));
};
/** True once the two questions have been shown (answered or skipped), so they do not pop up again by themselves. */
export const wasAsked = (): boolean => { try { return localStorage.getItem(ASKED) === "1"; } catch { return true; } };
export const markAsked = () => { try { localStorage.setItem(ASKED, "1"); } catch { /* ignore */ } };
export const hasAny = (n: Numbers): boolean => n.trade > 0 || n.owed > 0 || n.goal > 0 || n.down > 0 || n.credit !== DEFAULTS.credit || n.terms.join() !== DEFAULTS.terms.join() || n.pay !== DEFAULTS.pay || n.leaseTerm !== DEFAULTS.leaseTerm || n.miles !== DEFAULTS.miles || n.gas || n.gasPrice > 0;
/** The payment goal in words: "$500" or "$400 to $500". */
export const goalWords = (n: Numbers): string => { const m = (v: number) => `$${v.toLocaleString("en-US")}`; return n.goalMin ? `${m(n.goalMin)} to ${m(n.goal)}` : m(n.goal); };

/** The fuel economy line for the front of a card: the combined figure only (Jacob, 2026-12-19: "show only the combined
 *  mpg and not each individual"). "EPA 25 city / 33 hwy / 28 combined MPG" becomes "EPA 28 combined MPG". Lines with
 *  no city and highway pair (electric range, owner-reported estimates) are left as they are. */
export const shortMpg = (text: string): string => text.replace(/\d+\s*city\s*\/\s*\d+\s*hwy\s*\/\s*/i, "");
