// Lease estimates on the website (Jacob, 2026-12-17: "this is an estimator tool"; 2026-12-18: show them, and for a
// car with none say "lease info not available").
//
// The figures are not worked out here. Each one was read from the manufacturer's own lease calculator for Austin,
// Texas, or, for Lexus, from one in-stock car on a Texas dealer's page (src/data/lease-lite.json, made by
// scripts/build-lease.py from a read-only export of the catalog). A member's down payment, trade-in and credit are
// NOT applied to them, and tax is not included. A car with no figure gets no number of any kind.
import type { Numbers } from "./numbers";

/** One quote: [months, miles a year, monthly payment in dollars, due at signing in dollars or 0 when not recorded]. */
export type Quote = [number, number, number, number];
export interface LeasePick { term: number; miles: number; monthly: number; due: number | null; dealer: boolean; exact: boolean; /** For a dealer-read figure: the price of the car it was read from, in dollars. */ carPrice: number | null }
/** What the lease costs against the car's price (Jacob, 2026-12-18: a filled bar on the back of the card, as in the app). */
export interface LeaseShare { paid: number; price: number; pct: number; withDue: boolean }

/**
 * The share of the car's price a member pays over the lease: every monthly payment, plus the amount due at signing
 * when the quote states one, over the price (MSRP + destination; for a dealer-read figure, that car's own price).
 * Plain arithmetic on the quote's own figures. It is NOT the residual value: the payments also carry the lender's
 * charges, so the part not paid for is somewhat less than what the car is expected to be worth at the end.
 * null when there is no price to compare with or the sum is not believable (over 100%).
 */
export function share(p: LeasePick, price: number): LeaseShare | null {
  const base = p.carPrice ?? price;
  if (!base) return null;
  const paid = p.monthly * p.term + (p.due ?? 0);
  const pct = Math.round((paid / base) * 100);
  return pct > 0 && pct < 100 ? { paid, price: base, pct, withDue: !!p.due } : null;
}

export const LEASE_TERMS = [24, 36, 48];
export const LEASE_MILES = [10000, 12000, 15000];
export const NO_LEASE = "Lease info not available";

/** The quote nearest what was asked for: the lease length first (a tie goes to the shorter), then the mileage (a tie goes to the lower). */
export function pick(quotes: Quote[] | undefined, term: number, miles: number): Quote | null {
  if (!quotes?.length) return null;
  const by = (f: (q: Quote) => number, want: number, list: Quote[]) => {
    const near = Math.min(...list.map((q) => Math.abs(f(q) - want)));
    const at = Math.min(...list.filter((q) => Math.abs(f(q) - want) === near).map(f));
    return list.filter((q) => f(q) === at);
  };
  return by((q) => q[1], miles, by((q) => q[0], term, quotes))[0];
}

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
/** "Lease est. $581/mo · 36 mo · 10,000 mi/yr": always the length and mileage of the quote itself, never the ones asked for. */
export const leaseText = (p: LeasePick) => `Lease est. ${usd(p.monthly)}/mo · ${p.term} mo · ${p.miles.toLocaleString("en-US")} mi/yr`;
/** The longer wording for the back of a card and the model page. */
export const leaseLong = (p: LeasePick) => `${usd(p.monthly)}/mo for ${p.term} months, ${p.miles.toLocaleString("en-US")} miles a year${p.due ? `, ${usd(p.due)} due at signing` : ""}`;
/** Where the figures come from and what they leave out, for a page's fine print. */
export const LEASE_ABOUT = "Lease payments are estimates read from each manufacturer's lease calculator for Austin, Texas (Lexus: one in-stock car at a Texas dealer, so its options are in the price). Tax is not included, and your down payment, trade-in and credit are not applied. Some include a manufacturer discount the calculator applied. A car with no figure says so.";

/** Loads the quotes once, then answers for any card by the first 8 characters of its catalog id. */
export async function leaser() {
  const data = (await import("../data/lease-lite.json")).default as unknown as { asOf: string; dealer: string[]; m: Record<string, number>; q: Record<string, Quote[]> };
  const dealers = new Set(data.dealer);
  return {
    asOf: data.asOf,
    of(id8: string | null | undefined, n: Pick<Numbers, "leaseTerm" | "miles">): LeasePick | null {
      const q = id8 ? pick(data.q[id8], n.leaseTerm, n.miles) : null;
      return q ? { term: q[0], miles: q[1], monthly: q[2], due: q[3] || null, dealer: dealers.has(id8!), exact: q[0] === n.leaseTerm && q[1] === n.miles, carPrice: data.m?.[id8!] ?? null } : null;
    },
  };
}
