// The estimated monthly payment shown on the front of a configuration card for a Premium member (Jacob,
// 2026-12-15: "when i have my numbers turned on, i want to have each card in the explore page to also show the
// monthly payment on the front"). The same sums as the numbers on the model page: MSRP and destination, the state's
// tax and fees (src/lib/estimate.ts), the member's My Numbers answers (src/lib/numbers.ts), standard rates only
// (src/data/rates.json). Nothing here is an offer.
import { deals, getNumbers } from "./numbers";
import { NO_LEASE, leaseLong, leaseText, leaser } from "./lease";
import type { StateCode } from "./estimate";

export interface PayCar { price: number; dest: number; type: string; electric: boolean }
/** `otd` is the estimated out-the-door price shown on the back of the card (Jacob, 2026-12-15). */
/** `rows` is what the out-the-door price is made of, line by line (Jacob, 2026-12-17: "a breakdown of each of those fees"). */
/** `lease` is the line for the back of the card: the lease estimate in words, or "Lease info not available". `none` marks a front line that is only that note. */
export interface PayLine { text: string; fits: boolean | null; otd: string; rows: PayRow[]; lease: string; none?: boolean }
/** A breakdown row: label, shown amount, and for a state fee its cents (so the smallest can be folded on a short card). */
export type PayRow = [string, string, number?];

/** Writes the breakdown rows into the list on the back of a card. */
export const paintRows = (dl: HTMLElement | null, rows: PayRow[] | undefined) => {
  if (!dl) return;
  dl.hidden = !rows?.length;
  dl.replaceChildren(...(rows ?? []).map(([k, v, c]) => {
    const d = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd");
    dt.textContent = k; dd.textContent = v; d.append(dt, dd); if (c != null) d.dataset.fee = String(c); return d;
  }));
};

export const myState = (): StateCode => { try { return (localStorage.getItem("kc_state") || "TX") as StateCode; } catch { return "TX"; } };

/** Loads the sums once, then answers for any car. `from` marks a card whose MSRP is the lowest of several builds. */
export async function payer() {
  const [lib, stateRates, rates] = await Promise.all([import("./estimate"), import("../data/state-rates.json").then((m) => m.default), import("../data/rates.json").then((m) => m.default)]);
  const rules = (await import("../data/state-rules.json")).default;
  const data = { ...(stateRates as any), rules };
  const leases = await leaser();
  const usd = (cents: number) => `$${Math.round(cents / 100).toLocaleString("en-US")}`;
  return {
    stateName: () => lib.STATE_NAMES[myState()] ?? lib.STATE_NAMES.TX,
    /** The estimated monthly payment in dollars for a car, for the payment search on Explore. null without an MSRP. */
    leasing: () => getNumbers().pay === "lease",
    /** `id8` names the card, so a member who is leasing gets the lease estimate (null when the car has none). */
    monthly(car: PayCar, id8?: string | null): number | null {
      const mine = getNumbers();
      if (mine.pay === "lease") return leases.of(id8, mine)?.monthly ?? null;
      if (!car.price) return null;
      const state = myState() in lib.STATE_NAMES ? myState() : "TX";
      const input = {
        state, price: car.price * 100, destination: car.dest * 100, tradeValue: mine.trade * 100, tradePayoff: mine.owed * 100, localCombinedRate: null, flSurtaxRate: null,
        electric: car.electric, hasPlateToTransfer: false, nyMctd: false, weightLb: null, weightBasis: "approximate" as const,
        truck: car.type === "Truck" || car.type === "Van", passengerCar: ["Sedan", "Hatchback", "Coupe", "Convertible"].includes(car.type),
      };
      const all = deals(lib.estimate(input, lib.feesFor(input, data, null)).outTheDoor, mine, rates);
      const d = all.find((x) => x.overGoal !== null && x.overGoal <= 0) ?? all[0];
      return Math.round(d.payment / 100);
    },
    line(car: PayCar, from: boolean, id8?: string | null): PayLine | null {
      const mine = getNumbers();
      const lp = leases.of(id8, mine);
      const lease = lp ? `Lease est. ${leaseLong(lp)}${lp.dealer ? " (a dealer's in-stock car)" : ""}` : NO_LEASE;
      // Leasing with no MSRP on file: there is still a lease line to show, but no out-the-door sums.
      if (!car.price) return mine.pay === "lease" ? { text: lp ? leaseText(lp) : NO_LEASE, fits: lp && mine.goal ? lp.monthly <= mine.goal : null, otd: "", rows: [], lease, none: !lp } : null;
      const state = myState() in lib.STATE_NAMES ? myState() : "TX";
      const input = {
        state, price: car.price * 100, destination: car.dest * 100, tradeValue: mine.trade * 100, tradePayoff: mine.owed * 100, localCombinedRate: null, flSurtaxRate: null,
        electric: car.electric, hasPlateToTransfer: false, nyMctd: false, weightLb: null, weightBasis: "approximate" as const,
        truck: car.type === "Truck" || car.type === "Van", passengerCar: ["Sedan", "Hatchback", "Coupe", "Convertible"].includes(car.type),
      };
      const e = lib.estimate(input, lib.feesFor(input, data, null));
      const all = deals(e.outTheDoor, mine, rates);
      // With a goal: the shortest chosen loan length that fits it. Otherwise, or when none fits, the shortest chosen.
      const d = all.find((x) => x.overGoal !== null && x.overGoal <= 0) ?? all[0];
      const front = mine.pay === "lease"
        ? { text: lp ? leaseText(lp) : NO_LEASE, fits: lp && mine.goal ? lp.monthly <= mine.goal : null, none: !lp }
        : { text: `Est. ${from ? "from " : ""}${usd(d.payment)}/mo · ${d.term} months`, fits: d.overGoal === null ? null : d.overGoal <= 0 };
      return { ...front, lease, otd: `${from ? "From " : ""}${usd(e.outTheDoor)}`,
        rows: [["Destination", usd(car.dest * 100)],
          ...e.tax.filter((l) => l.amount).map((l): PayRow => [l.label, usd(l.amount!)]),
          ...e.fees.filter((l) => l.amount).map((l): PayRow => [l.label, usd(l.amount!), l.amount!])] };
    },
  };
}
