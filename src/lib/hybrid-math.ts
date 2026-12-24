// Hybrid or gas (Jacob, 2026-12-24: "based on the user's driving habits, how long they need to keep the car for it to
// be a better option"). The sum only; the cars come from lib/hybrid.ts.

export interface BreakEven {
  /** What the hybrid costs over the gas version, in dollars (MSRP and destination). Can be zero or less. */
  extra: number;
  /** Gas money the hybrid keeps in the driver's pocket each year, in dollars. Zero when it is rated no better. */
  savedYear: number;
  /** Years of driving until the gas saved covers the extra cost. 0 when the hybrid costs no more; Infinity when it never does. */
  years: number;
}

/** `price` is dollars a gallon; `miles` is miles a year. */
export function breakEven(extra: number, miles: number, price: number, mpgGas: number, mpgHybrid: number): BreakEven {
  const savedYear = mpgGas > 0 && mpgHybrid > mpgGas && miles > 0 && price > 0 ? miles * (1 / mpgGas - 1 / mpgHybrid) * price : 0;
  const years = extra <= 0 ? 0 : savedYear > 0 ? extra / savedYear : Infinity;
  return { extra, savedYear, years };
}

/** "4 years", "4.5 years", "8 months": a length of time in plain words, rounded the way a person would say it. */
export function span(years: number): string {
  if (years < 1) { const m = Math.max(1, Math.round(years * 12)); return `${m} ${m === 1 ? "month" : "months"}`; }
  const y = years >= 10 ? Math.round(years) : Math.round(years * 2) / 2;
  return `${y} ${y === 1 ? "year" : "years"}`;
}

/** The one-line answer. Always an estimate; never calls either car the best. */
export function verdict(b: BreakEven): { head: string; hybridAhead: boolean | null } {
  if (b.extra <= 0) return { head: "The hybrid costs no more up front, so it is ahead from day one.", hybridAhead: true };
  if (!Number.isFinite(b.years)) return { head: "This hybrid has the same EPA rating as the gas version, so gas savings never cover the extra cost.", hybridAhead: false };
  if (b.years > 15) return { head: `You'd need to keep it about ${span(b.years)}. For your driving, the gas version costs less.`, hybridAhead: false };
  return { head: `Keep it about ${span(b.years)} or longer and the hybrid comes out ahead.`, hybridAhead: null };
}
