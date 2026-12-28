// The estimated monthly payment shown on the front of a configuration card for a Premium member (Jacob,
// 2026-12-15: "when i have my numbers turned on, i want to have each card in the explore page to also show the
// monthly payment on the front"). The same sums as the numbers on the model page: MSRP and destination, the state's
// tax and fees (src/lib/estimate.ts), the member's My Numbers answers (src/lib/numbers.ts), standard rates only
// (src/data/rates.json). Nothing here is an offer.
import { deals, gasMonthly, getNumbers } from "./numbers";
import { NO_LEASE, leaseLong, leaseText, leaser, share } from "./lease";
import type { StateCode } from "./estimate";

/** `mpg` is the car's combined MPG when it has one (lib/numbers.ts combinedMpg), for the gas estimate. */
export interface PayCar { price: number; dest: number; type: string; electric: boolean; mpg?: number | null }
/** `otd` is the estimated out-the-door price shown on the back of the card (Jacob, 2026-12-15). */
/** `rows` is what the out-the-door price is made of, line by line (Jacob, 2026-12-17: "a breakdown of each of those fees"). */
/** `lease` is the line for the back of the card: the lease estimate in words, or "Lease info not available". `none` marks a front line that is only that note. */
export interface PayLine { versus?: Versus | null; text: string; fits: boolean | null; otd: string; rows: PayRow[]; lease: string; none?: boolean; big: LeaseBig | null; /** The gas line for the back of the card, or "" when gas is not figured for this car. */ gas: string; /** A little over the payment goal: $1 to $50 a month over (Jacob, 2026-12-18: sprinkled in, in yellow). */ stretch?: boolean; /** The member chose Lease in My Numbers. */ leasing?: boolean }
/**
 * Lease against finance for one car, for the switch on the back of its card (Jacob, 2026-12-28: "a trigger on the back
 * of the cards where you can toggle it and it shows lease vs finance costs"). Dollars. The finance side is the member's
 * own loan sums; the lease side is the manufacturer's quote as read (lib/lease.ts), which leaves out tax and does not
 * take their down payment, trade-in or credit. Only for a car that has both.
 */
export interface Versus {
  fin: { monthly: number; term: number; down: number; total: number };
  lease: { monthly: number; term: number; miles: number; due: number | null; total: number; dealer: boolean };
}
/** How far over the monthly goal still counts as "a little over", in dollars. */
export const STRETCH = 50;
/** " · $23 over" for a payment a little over the goal; "" otherwise. `total` and `goal` in dollars. */
const overWords = (total: number, goal: number) => (goal > 0 && total > goal && total - goal <= STRETCH ? ` · $${Math.round(total - goal)} over` : "");
/** The lease on the back of the card, as large as the out-the-door price: the payment, its terms, and the share-of-price bar. */
export interface LeaseBig { amt: string; label: string; pct: number | null; say: string }

/** Paints the lease block on the back of a card: the big payment and its bar, or the small "Lease info not available". */
export const paintLease = (tile: HTMLElement, line: PayLine | null | undefined) => {
  const box = tile.querySelector<HTMLElement>("[data-lease]"), none = tile.querySelector<HTMLElement>("[data-lease-none]");
  if (!box || !none) return;
  // Only a member who chose Lease sees the lease block on the back (Jacob, 2026-12-18: "only show the lease estimate
  // bar when the customer clicks on leases").
  const big = line?.leasing ? line.big : null;
  box.hidden = !big; none.hidden = !line?.leasing || !!big;
  const gasEl = tile.querySelector<HTMLElement>("[data-gas]");
  if (gasEl) { gasEl.hidden = !line?.gas; gasEl.textContent = line?.gas ?? ""; }
  paintVersus(tile, line?.versus ?? null);
  if (!big) return;
  box.querySelector("[data-lease-amt]")!.textContent = big.amt;
  box.querySelector("[data-lease-label]")!.textContent = big.label;
  const bar = box.querySelector<HTMLElement>("[data-lease-bar]")!, say = box.querySelector<HTMLElement>("[data-lease-say]")!;
  bar.hidden = say.hidden = big.pct === null;
  if (big.pct !== null) { bar.style.setProperty("--pct", `${big.pct}%`); bar.setAttribute("aria-label", big.say); say.textContent = big.say; }
};
/** Fills the lease-against-finance table on the back of a card and shows its switch; with nothing to compare, both go. */
export const paintVersus = (tile: HTMLElement, v: Versus | null) => {
  const btn = tile.querySelector<HTMLElement>("[data-vs-btn]"), box = tile.querySelector<HTMLElement>("[data-vs]");
  if (!btn || !box) return;
  btn.hidden = !v;
  if (!v) { tile.classList.toggle("vs", false); btn.setAttribute("aria-pressed", "false"); return; }
  const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
  const set = (k: string, text: string) => { const el = box.querySelector(`[data-vs-${k}]`); if (el) el.textContent = text; };
  set("fm", `${usd(v.fin.monthly)}/mo`); set("lm", `${usd(v.lease.monthly)}/mo`);
  set("ft", `${v.fin.term} months`); set("lt", `${v.lease.term} months`);
  set("fu", v.fin.down ? `${usd(v.fin.down)} down` : "$0 down"); set("lu", v.lease.due ? `${usd(v.lease.due)} at signing` : "Not listed");
  set("fa", usd(v.fin.total)); set("la", usd(v.lease.total));
  set("note", `Estimates. Finance: your numbers, with tax and fees. Lease: the manufacturer's figure${v.lease.dealer ? " for one in-stock dealer car" : ""}, ${v.lease.miles.toLocaleString("en-US")} mi/yr, no tax; your down payment, trade-in and credit are not applied${v.lease.due ? "" : ", and the total leaves out what is due at signing"}.`);
  set("short", `Estimates. Lease is the manufacturer's figure${v.lease.dealer ? " for one dealer car" : ""}: no tax, and your down payment, trade-in and credit are not applied.`);
};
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
/** The lease line on the front of a card; with gas in the budget the two are added and the line says so. */
const leaseFront = (lp: { term: number; miles: number; monthly: number }, gas: number, withGas: string) =>
  gas ? `Lease est. $${(lp.monthly + gas).toLocaleString("en-US")}/mo${withGas} · ${lp.term} mo · ${lp.miles.toLocaleString("en-US")} mi/yr` : leaseText(lp as any);

export async function payer() {
  const [lib, stateRates, rates] = await Promise.all([import("./estimate"), import("../data/state-rates.json").then((m) => m.default), import("../data/rates.json").then((m) => m.default)]);
  const rules = (await import("../data/state-rules.json")).default;
  const data = { ...(stateRates as any), rules };
  const leases = await leaser();
  const gasTable = (await import("../data/gas-prices.json")).default as { asOf: string; regular: Record<string, number> };
  /** The price a gallon the gas estimate uses, and where it came from, in the words Jacob asked for. */
  const gasBasis = () => {
    const n = getNumbers(), st = myState() in lib.STATE_NAMES ? myState() : "TX";
    const avg = gasTable.regular[st] ?? 0;
    return n.gasPrice > 0 ? { price: n.gasPrice, words: `based off your fuel price of $${n.gasPrice.toFixed(2)}` }
      : { price: avg, words: `based off the average fuel price in ${lib.STATE_NAMES[st]} of $${avg.toFixed(2)}` };
  };
  const usd = (cents: number) => `$${Math.round(cents / 100).toLocaleString("en-US")}`;
  return {
    stateName: () => lib.STATE_NAMES[myState()] ?? lib.STATE_NAMES.TX,
    /** The estimated monthly payment in dollars for a car, for the payment search on Explore. null without an MSRP. */
    leasing: () => getNumbers().pay === "lease",
    /** Paying cash: cards keep showing MSRP and no monthly payment (Jacob, 2026-12-18). */
    cash: () => getNumbers().pay === "cash",
    /** True when the member asked for gas in the budget and gave a price. */
    gasOn: () => getNumbers().gas && gasBasis().price > 0,
    /** The gas small print for a page: what the estimate is based off, and what it is left off. */
    gasAbout: () => ` Gas is an estimate ${gasBasis().words}${getNumbers().gasPrice > 0 ? "" : ` (AAA, regular, ${new Date(gasTable.asOf + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })})`}, your miles a year and each car's combined MPG. It is left off electric and plug-in cars.`,
    /** `id8` names the card, so a member who is leasing gets the lease estimate (null when the car has none). */
    monthly(car: PayCar, id8?: string | null): number | null {
      const mine = getNumbers();
      if (mine.pay === "cash") return null;
      const gas = gasMonthly(mine, car.electric ? null : car.mpg, gasBasis().price) ?? 0;
      if (mine.pay === "lease") { const l = leases.of(id8, mine); return l ? l.monthly + gas : null; }
      if (!car.price) return null;
      const state = myState() in lib.STATE_NAMES ? myState() : "TX";
      const input = {
        state, price: car.price * 100, destination: car.dest * 100, tradeValue: mine.trade * 100, tradePayoff: mine.owed * 100, localCombinedRate: null, flSurtaxRate: null,
        electric: car.electric, hasPlateToTransfer: false, nyMctd: false, weightLb: null, weightBasis: "approximate" as const,
        truck: car.type === "Truck" || car.type === "Van", passengerCar: ["Sedan", "Hatchback", "Coupe", "Convertible"].includes(car.type),
      };
      const all = deals(lib.estimate(input, lib.feesFor(input, data, null)).outTheDoor, mine, rates);
      // With gas in the budget, a loan length fits when its payment and the gas together are within the goal.
      const d = all.find((x) => x.overGoal !== null && x.overGoal + gas * 100 <= 0) ?? all[0];
      return Math.round(d.payment / 100) + gas;
    },
    line(car: PayCar, from: boolean, id8?: string | null): PayLine | null {
      const mine = getNumbers();
      const lp = leases.of(id8, mine);
      // Gas (Jacob, 2026-12-18), when the member asked for it and this car has a combined MPG: added to the monthly
      // figure on the front, counted in "fits my payment", and spelled out on the back.
      const basis = gasBasis();
      const gasAmt = gasMonthly(mine, car.electric ? null : car.mpg, basis.price);
      const gas = gasAmt === null ? "" : `Gas est. $${gasAmt.toLocaleString("en-US")}/mo, ${basis.words} (${mine.miles.toLocaleString("en-US")}${mine.miles >= 20000 ? "+" : ""} mi/yr at ${car.mpg} MPG)`;
      const g = gasAmt ?? 0, withGas = gasAmt === null ? "" : " with gas";
      const lease = lp ? `Lease est. ${leaseLong(lp)}${lp.dealer ? " (a dealer's in-stock car)" : ""}` : NO_LEASE;
      const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
      const sh = lp ? share(lp, car.price + car.dest) : null;
      const big: LeaseBig | null = lp ? {
        amt: `${money(lp.monthly)}/mo`,
        label: `${lp.term} months · ${lp.miles.toLocaleString("en-US")} mi/yr${lp.due ? ` · ${money(lp.due)} due at signing` : ""}${lp.dealer ? " · a dealer's in-stock car" : ""}`,
        pct: sh?.pct ?? null,
        say: sh ? `You pay about ${money(sh.paid)} over the lease: ${sh.pct}% of ${lp.dealer ? "that car's" : "the car's"} ${money(sh.price)} price` : "",
      } : null;
      // Leasing with no MSRP on file: there is still a lease line to show, but no out-the-door sums.
      if (!car.price) return mine.pay === "lease" ? { text: lp ? leaseFront(lp, g, withGas) + overWords(lp.monthly + g, mine.goal) : NO_LEASE, fits: lp && mine.goal ? lp.monthly + g <= mine.goal : null, stretch: !!lp && !!overWords(lp.monthly + g, mine.goal), otd: "", rows: [], lease, none: !lp, big, leasing: true, gas: lp ? gas : "" } : null;
      const state = myState() in lib.STATE_NAMES ? myState() : "TX";
      const input = {
        state, price: car.price * 100, destination: car.dest * 100, tradeValue: mine.trade * 100, tradePayoff: mine.owed * 100, localCombinedRate: null, flSurtaxRate: null,
        electric: car.electric, hasPlateToTransfer: false, nyMctd: false, weightLb: null, weightBasis: "approximate" as const,
        truck: car.type === "Truck" || car.type === "Van", passengerCar: ["Sedan", "Hatchback", "Coupe", "Convertible"].includes(car.type),
      };
      const e = lib.estimate(input, lib.feesFor(input, data, null));
      // Lease against finance, for a car with a lease figure: the loan length that fits the goal, as on the front.
      const loans = deals(e.outTheDoor, mine, rates), loan = loans.find((x) => x.overGoal !== null && x.overGoal <= 0) ?? loans[0];
      const versus: Versus | null = lp && loan ? {
        fin: { monthly: Math.round(loan.payment / 100), term: loan.term, down: mine.down, total: Math.round((loan.payment * loan.term) / 100) + mine.down },
        lease: { monthly: lp.monthly, term: lp.term, miles: lp.miles, due: lp.due, total: lp.monthly * lp.term + (lp.due ?? 0), dealer: lp.dealer },
      } : null;
      // Paying cash: no monthly payment on the front; the back still has the out-the-door price, line by line.
      if (mine.pay === "cash") return { versus, text: "", fits: null, lease, big: null, gas: "", leasing: false, otd: `${from ? "From " : ""}${usd(e.outTheDoor)}`,
        rows: [["Destination", usd(car.dest * 100)],
          ...e.tax.filter((l) => l.amount).map((l): PayRow => [l.label, usd(l.amount!)]),
          ...e.fees.filter((l) => l.amount).map((l): PayRow => [l.label, usd(l.amount!), l.amount!])] };
      const all = deals(e.outTheDoor, mine, rates);
      // With a goal: the shortest chosen loan length that fits it. Otherwise, or when none fits, the shortest chosen.
      const d = all.find((x) => x.overGoal !== null && x.overGoal + g * 100 <= 0) ?? all[0];
      const front = mine.pay === "lease"
        ? { text: lp ? leaseFront(lp, g, withGas) + overWords(lp.monthly + g, mine.goal) : NO_LEASE, fits: lp && mine.goal ? lp.monthly + g <= mine.goal : null, none: !lp, stretch: !!lp && !!overWords(lp.monthly + g, mine.goal) }
        : { text: `Est. ${from ? "from " : ""}${usd(d.payment + g * 100)}/mo${withGas} · ${d.term} months${overWords(Math.round(d.payment / 100) + g, mine.goal)}`, fits: d.overGoal === null ? null : d.overGoal + g * 100 <= 0, stretch: !!overWords(Math.round(d.payment / 100) + g, mine.goal) };
      return { ...front, versus, lease, big, leasing: mine.pay === "lease", gas: mine.pay === "lease" && !lp ? "" : gas, otd: `${from ? "From " : ""}${usd(e.outTheDoor)}`,
        rows: [["Destination", usd(car.dest * 100)],
          ...e.tax.filter((l) => l.amount).map((l): PayRow => [l.label, usd(l.amount!)]),
          ...e.fees.filter((l) => l.amount).map((l): PayRow => [l.label, usd(l.amount!), l.amount!])] };
    },
  };
}
