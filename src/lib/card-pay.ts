// The estimated monthly payment shown on the front of a configuration card for a Premium member (Jacob,
// 2026-12-15: "when i have my numbers turned on, i want to have each card in the explore page to also show the
// monthly payment on the front"). The same sums as the numbers on the model page: MSRP and destination, the state's
// tax and fees (src/lib/estimate.ts), the member's My Numbers answers (src/lib/numbers.ts), standard rates only
// (src/data/rates.json). Nothing here is an offer.
import { deals, getNumbers } from "./numbers";
import type { StateCode } from "./estimate";

export interface PayCar { price: number; dest: number; type: string; electric: boolean }
/** `otd` is the estimated out-the-door price shown on the back of the card (Jacob, 2026-12-15). */
export interface PayLine { text: string; fits: boolean | null; otd: string }

export const myState = (): StateCode => { try { return (localStorage.getItem("kc_state") || "TX") as StateCode; } catch { return "TX"; } };

/** Loads the sums once, then answers for any car. `from` marks a card whose MSRP is the lowest of several builds. */
export async function payer() {
  const [lib, stateRates, rates] = await Promise.all([import("./estimate"), import("../data/state-rates.json").then((m) => m.default), import("../data/rates.json").then((m) => m.default)]);
  const rules = (await import("../data/state-rules.json")).default;
  const data = { ...(stateRates as any), rules };
  const usd = (cents: number) => `$${Math.round(cents / 100).toLocaleString("en-US")}`;
  return {
    stateName: () => lib.STATE_NAMES[myState()] ?? lib.STATE_NAMES.TX,
    /** The estimated monthly payment in dollars for a car, for the payment search on Explore. null without an MSRP. */
    monthly(car: PayCar): number | null {
      if (!car.price) return null;
      const mine = getNumbers();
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
    line(car: PayCar, from: boolean): PayLine | null {
      if (!car.price) return null;
      const mine = getNumbers();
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
      return { text: `Est. ${from ? "from " : ""}${usd(d.payment)}/mo · ${d.term} months`, fits: d.overGoal === null ? null : d.overGoal <= 0, otd: `${from ? "From " : ""}${usd(e.outTheDoor)}` };
    },
  };
}
