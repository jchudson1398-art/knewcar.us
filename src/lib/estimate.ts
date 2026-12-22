// Tax and fee estimate for a new-car purchase, for the website upgrade.
//
// One calculator, one set of facts per state. Every fact comes from the official-source research in the platform
// repository (docs/evidence/state-tax-fee/*-2026-11-16) or is a planning number Jacob approved on 2026-11-17.
// Rules that research could not confirm are never guessed: the line is returned with amount null and the tag
// "not_included", so the page can say so. Money is whole cents throughout.

/** The five states with their own hand-written rules below. Every other state runs from src/data/state-rules.json. */
export type CoreState = "TX" | "CA" | "VA" | "NY" | "FL";
/** A two-letter code: any of the 50 states or DC (STATE_NAMES). */
export type StateCode = string;
/** "researched" = read from official and published sources for the 50-state build (2026-12-16); not yet signed off. */
export type Tag = "verified" | "researched" | "assumed" | "estimate" | "not_included";

export interface Line {
  label: string;
  /** Cents. null means the amount is not part of the total. */
  amount: number | null;
  tag: Tag;
  note?: string;
}

export interface EstimateInput {
  state: StateCode;
  /** Vehicle price in cents (MSRP or agreed price), before destination. */
  price: number;
  destination: number;
  tradeValue: number;
  tradePayoff: number;
  /** Combined state and local rate, in percent, for the shopper's county or city. null when none is chosen. */
  localCombinedRate: number | null;
  /** States that run from state-rules.json: the shopper's own county and city add-on, in percent. null when none is entered. */
  localRate?: number | null;
  /** Florida only: the county surtax rate in percent. null when no county is chosen. */
  flSurtaxRate: number | null;
  electric: boolean;
  /** Florida only: the shopper has a Florida plate to transfer. */
  hasPlateToTransfer: boolean;
  /** New York only: the county is in the Metropolitan Commuter Transportation District. */
  nyMctd: boolean;
  /** The day of the purchase, "YYYY-MM-DD"; today when left out. Picks fees that change on a date (California, 2027-01-01). */
  today?: string;
  /** Curb weight in pounds, or null when unknown. */
  weightLb: number | null;
  /** How sure the weight is: read from the manufacturer, from a third party or a range, or typed by the shopper. */
  weightBasis: "manufacturer" | "approximate" | "shopper";
  /** Pickup or van: several states register these by a different rule than cars. */
  truck: boolean;
  /** Sedan, hatchback, coupe or convertible. */
  passengerCar: boolean;
}

export interface Estimate {
  gross: number;
  tax: Line[];
  fees: Line[];
  taxTotal: number;
  feesTotal: number;
  outTheDoor: number;
  /** Lines left out of the total because the rule or an input is not confirmed. */
  notIncluded: Line[];
  notes: string[];
}

/** Planning numbers for the dealer documentary fee, approved by Jacob Hudson on 2026-11-17. Estimates. */
export const DOC_FEE: Record<CoreState, number> = { TX: 22500, CA: 8500, VA: 85000, NY: 17500, FL: 99500 };

/** All 50 states and the District of Columbia. */
export const STATE_NAMES: Record<StateCode, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut", DE: "Delaware",
  DC: "District of Columbia", FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa",
  KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota",
  MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey",
  NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon",
  PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah",
  VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
};
export const CORE_STATES = ["TX", "CA", "VA", "NY", "FL"];
export const isCore = (state: string): state is CoreState => CORE_STATES.includes(state);

/** State rates in percent. */
const STATE_RATE: Record<CoreState, number> = { TX: 6.25, CA: 7.25, VA: 4.15, NY: 4, FL: 6 };

// ---- The other 45 states and DC: one record each in src/data/state-rules.json ----------------------------------
// Researched on 2026-12-16 (docs/state-taxes/). One calculator reads every record: the state rate (with any price
// tier, minimum or maximum), how a trade-in is treated, whether the dealer documentary fee and destination are
// taxed, extra percent charges, the shopper's local rate when they enter one, and the government fees.

export interface RuleFee {
  label: string;
  /** flat: everyone pays it. percentOfMsrp: MSRP x percent, plus amount. typical: varies; a fair figure with its range. notIncluded: cannot be estimated. */
  kind: "flat" | "percentOfMsrp" | "typical" | "notIncluded";
  amount?: number | null; percent?: number | null; low?: number | null; high?: number | null;
  /** percentOfMsrp only: the least it can be, in dollars. */
  min?: number | null;
  note?: string; evOnly?: boolean; gasOnly?: boolean; hybridOnly?: boolean; truckOnly?: boolean; carOnly?: boolean;
}
export interface StateRule {
  name: string;
  tax: {
    label: string;
    stateRate: number;
    evStateRate?: number | null;
    tradeIn: "full" | "none" | "cap";
    tradeInCapDollars?: number | null;
    tradeInNote?: string;
    docFeeTaxed: boolean | null;
    destinationTaxed: boolean | null;
    minTaxDollars?: number | null;
    maxTaxDollars?: number | null;
    /** The rate depends on price: on the whole taxed amount, or only on the part over the line. */
    priceTiers?: { priceOverDollars: number; rate: number; appliesTo: "whole" | "excess" }[];
    /** Extra percent charges. beforeTradeIn: figured on the price with destination, not reduced by a trade-in. */
    surcharges?: { label: string; percent: number; priceOverDollars?: number | null; beforeTradeIn?: boolean; evExempt?: boolean; onExcess?: boolean; flatDollars?: number | null; note?: string }[];
    local: { applies: boolean; typicalPercent?: number | null; minPercent?: number | null; maxPercent?: number | null; capBasisDollars?: number | null; capNote?: string; note?: string };
    note?: string;
  };
  fees: RuleFee[];
  docFee: { typicalDollars: number | null; capDollars: number | null; note?: string };
  notes: string[];
  confidence: "high" | "medium" | "low";
}
export type Rules = Record<string, StateRule>;

/** What the tax on the purchase is called in a state, for a short row label ("Georgia title ad valorem tax"). */
export const taxLabel = (state: string, rules?: Rules) => rules?.[state]?.tax.label ?? `${STATE_NAMES[state] ?? state} sales tax`;

const docCents = (r: StateRule) => (r.docFee.typicalDollars === null ? null : Math.round(Math.min(r.docFee.typicalDollars, r.docFee.capDollars ?? Infinity) * 100));

function estimateByRule(input: EstimateInput, fees: StateFees, r: StateRule): Estimate {
  const { price, destination, tradeValue } = input;
  const t = r.tax;
  const gross = price + destination;
  const doc = docCents(r);
  const tax: Line[] = [];
  const notIncluded: Line[] = [];
  const notes: string[] = [];
  // Jacob, 2026-12-16: "go live with all states labelled as estimates". Every researched state carries the estimate tag.
  const tag: Tag = "estimate";
  // What is taxed: the price; destination unless the state leaves it out; the dealer fee where the state taxes it.
  const before = price + (t.destinationTaxed === false ? 0 : destination) + (t.docFeeTaxed === true ? doc ?? 0 : 0);
  const off = t.tradeIn === "full" ? tradeValue : t.tradeIn === "cap" ? Math.min(tradeValue, (t.tradeInCapDollars ?? 0) * 100) : 0;
  const basis = Math.max(0, before - off);
  let rate = input.electric && t.evStateRate != null ? t.evStateRate : t.stateRate;
  let amount: number;
  const tiers = [...(t.priceTiers ?? [])].sort((a, b) => a.priceOverDollars - b.priceOverDollars);
  const whole = tiers.filter((x) => x.appliesTo === "whole" && basis > x.priceOverDollars * 100).pop();
  if (whole) rate = whole.rate;
  amount = pct(basis, rate);
  let tierNote = "";
  for (const x of tiers.filter((y) => y.appliesTo === "excess")) {
    const over = Math.max(0, basis - x.priceOverDollars * 100);
    if (over > 0) { amount += pct(over, x.rate) - pct(over, rate); tierNote = ` ${x.rate}% on the part over $${x.priceOverDollars.toLocaleString("en-US")}.`; }
  }
  if (t.minTaxDollars != null) amount = Math.max(amount, t.minTaxDollars * 100);
  const capped = t.maxTaxDollars != null && amount > t.maxTaxDollars * 100;
  if (capped) amount = t.maxTaxDollars! * 100;
  const rateWords = rate === 0 && amount === 0 ? "none" : capped ? `${rate}%, $${t.maxTaxDollars!.toLocaleString("en-US")} at most` : `${rate}%`;
  tax.push({ label: `${t.label} (${rateWords})`, amount, tag, note: `State tax, included.${tierNote}` });
  for (const x of t.surcharges ?? []) {
    if (x.evExempt && input.electric) continue;
    if (x.priceOverDollars != null && gross <= x.priceOverDollars * 100) continue;
    // onExcess: only on the part of the price over the line. flatDollars: a fixed amount (Tennessee's single article tax).
    if (x.flatDollars != null) { tax.push({ label: x.label, amount: Math.round(x.flatDollars * 100), tag, note: x.note }); continue; }
    const on = Math.max(0, (x.beforeTradeIn ? gross : basis) - (x.onExcess ? (x.priceOverDollars ?? 0) * 100 : 0));
    tax.push({ label: `${x.label} (${x.percent}%${x.onExcess ? ` of the part over $${(x.priceOverDollars ?? 0).toLocaleString("en-US")}` : ""})`, amount: pct(on, x.percent), tag, note: x.note });
  }
  if (t.local.applies) {
    const range = t.local.minPercent != null && t.local.maxPercent != null ? ` Local rates here run from ${t.local.minPercent}% to ${t.local.maxPercent}%.` : "";
    const cap = t.local.capNote ? ` ${t.local.capNote}` : "";
    if (input.localRate != null && input.localRate > 0) {
      const localBasis = t.local.capBasisDollars != null ? Math.min(basis, t.local.capBasisDollars * 100) : basis;
      tax.push({ label: `Local tax (${input.localRate}%)`, amount: pct(localBasis, input.localRate), tag: "assumed", note: `The local rate you entered, not verified.${cap}` });
    } else {
      const typical = t.local.typicalPercent != null ? ` A typical add-on is about ${t.local.typicalPercent}%.` : "";
      notIncluded.push({ label: "Local tax", amount: null, tag: "not_included", note: `Counties and cities in ${r.name} add their own tax on a vehicle. Enter your local rate to add it.${typical}${range}${cap}` });
    }
  } else {
    tax.push({ label: "Local tax", amount: 0, tag, note: t.local.note || `None on vehicles in ${r.name}` });
  }
  if (tradeValue > 0) {
    notes.push(
      t.tradeIn === "full" ? `${r.name} taxes the price less your trade-in's value.`
      : t.tradeIn === "cap" ? `${r.name} takes up to $${(t.tradeInCapDollars ?? 0).toLocaleString("en-US")} of your trade-in's value off the taxed amount.`
      : `${r.name} does not reduce the tax for a trade-in. Your trade-in still lowers what you finance.`);
    if (t.tradeInNote) notes.push(t.tradeInNote);
  }
  if (t.docFeeTaxed === true && doc) notes.push(`${r.name} taxes the dealer documentary fee, so it is part of the taxed amount.`);
  if (t.destinationTaxed === false) notes.push(`${r.name} does not tax the destination charge.`);
  if (t.note) notes.push(t.note);
  notes.push(...r.notes);

  const feeLines: Line[] = fees.fixed.map((f) => ({ label: f.label, amount: Math.round(f.amount * 100), tag: f.tag ?? tag, note: f.note }));
  if (doc === null) notIncluded.push({ label: "Dealer documentary fee", amount: null, tag: "not_included", note: r.docFee.note || "No typical amount on record for this state." });
  else feeLines.push({ label: "Dealer documentary fee", amount: doc, tag: "estimate", note: `${r.docFee.capDollars != null ? `The legal limit is $${r.docFee.capDollars.toLocaleString("en-US")}. ` : ""}A typical amount. Your dealer's fee may differ.` });
  for (const f of fees.notIncluded) notIncluded.push({ label: f.label, amount: null, tag: "not_included", note: f.note });
  const sum = (ls: Line[]) => ls.reduce((n, l) => n + (l.amount ?? 0), 0);
  const taxTotal = sum(tax), feesTotal = sum(feeLines);
  return { gross, tax, fees: feeLines, taxTotal, feesTotal, outTheDoor: gross + taxTotal + feesTotal, notIncluded, notes };
}

function feesByRule(input: EstimateInput, r: StateRule): StateFees {
  const fixed: StateFees["fixed"] = [];
  const notIncluded: StateFees["notIncluded"] = [];
  const msrp = input.price / 100;
  for (const f of r.fees) {
    if (f.evOnly && !input.electric) continue;
    if (f.gasOnly && input.electric) continue;
    if (f.truckOnly && !input.truck) continue;
    if (f.carOnly && input.truck) continue;
    if (f.hybridOnly) { notIncluded.push({ label: f.label, note: `${f.amount != null ? `$${f.amount.toLocaleString("en-US")}. ` : ""}Hybrids only. ${f.note ?? ""}`.trim() }); continue; }
    if (f.kind === "notIncluded" || (f.kind !== "percentOfMsrp" && f.amount == null)) { notIncluded.push({ label: f.label, note: f.note ?? "Varies; not estimated here." }); continue; }
    if (f.kind === "flat") fixed.push({ label: f.label, amount: f.amount!, note: f.note });
    else if (f.kind === "percentOfMsrp") fixed.push({ label: f.label, amount: Math.max(Math.round(msrp * (f.percent ?? 0)) / 100 + (f.amount ?? 0), f.min ?? 0), tag: "estimate", note: f.note });
    else fixed.push({ label: f.label, amount: f.amount!, tag: "estimate", note: `A typical amount${f.low != null && f.high != null ? `; it runs from $${f.low.toLocaleString("en-US")} to $${f.high.toLocaleString("en-US")}` : ""}. ${f.note ?? ""}`.trim() });
  }
  return { fixed, notIncluded, rule: r };
}

/** Exact percent of a cents amount: the rate is carried as thousandths of a percent. */
export const pct = (cents: number, rate: number) => Math.round((cents * Math.round(rate * 1000)) / 100000);

const usd = (cents: number) => `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export interface StateFees {
  /** Fixed government fees that apply to every new purchase, in dollars. */
  fixed: { label: string; amount: number; note?: string; tag?: Tag }[];
  /** Government fees that could not be worked out here, with the reason. */
  notIncluded: { label: string; note: string }[];
  /** Set for a state that runs from state-rules.json: its record. */
  rule?: StateRule;
}

export function estimate(input: EstimateInput, fees: StateFees): Estimate {
  if (fees.rule) return estimateByRule(input, fees, fees.rule);
  const { price, destination, tradeValue } = input;
  const state = input.state as CoreState;
  const gross = price + destination;
  const doc = DOC_FEE[state];
  const tax: Line[] = [];
  const notIncluded: Line[] = [];
  const notes: string[] = [];
  const rate = STATE_RATE[state];
  const hasTrade = tradeValue > 0;
  let basis = 0;

  if (state === "TX") {
    // Tax on price with destination, less the trade-in's value. Doc fee is not taxed.
    basis = Math.max(0, gross - tradeValue);
    tax.push({ label: `Texas motor vehicle tax (${rate}%)`, amount: pct(basis, rate), tag: "verified", note: "State tax, included" });
    tax.push({ label: "Local tax", amount: 0, tag: "verified", note: "None on vehicles in Texas" });
    if (hasTrade) notes.push("Texas taxes the price with destination, less your trade-in's value.");
  }

  if (state === "CA" || state === "VA") {
    // Doc fee is taxed. A trade-in does not reduce the tax.
    // Destination is taxed: Jacob Hudson's ruling, 2026-11-20. The research had this as unknown for both states,
    // so the official citation is still to be attached (flag log R-12).
    basis = gross + doc;
    if (hasTrade) notes.push(`${STATE_NAMES[state]} does not reduce sales tax for a trade-in. Your trade-in still lowers what you finance.`);
  }

  if (state === "CA") {
    tax.push({ label: `California sales tax, statewide (${rate}%)`, amount: pct(basis, rate), tag: "verified", note: "State tax, included" });
    pushLocal(tax, notIncluded, basis, rate, input.localCombinedRate, "district tax");
    notes.push("California taxes the dealer documentary fee, so it is part of the taxed amount.");
  }

  if (state === "VA") {
    const amount = Math.max(pct(basis, rate), 7500);
    tax.push({ label: `Virginia motor vehicle sales and use tax (${rate}%, $75 minimum)`, amount, tag: "verified", note: "State tax, included" });
    tax.push({ label: "Local sales tax", amount: 0, tag: "verified", note: "None on vehicles in Virginia" });
    notes.push("Virginia counties and cities charge a yearly personal property tax on vehicles. It is not part of the purchase and is not shown here.");
  }

  if (state === "NY") {
    // Destination is taxed, the doc fee is not. Tax is on the difference between the new vehicle and the
    // trade-in's value, whether or not the trade-in has a loan: Jacob Hudson's ruling, 2026-11-20. The research
    // had the loan case as unknown, so the official citation is still to be attached (flag log R-12).
    basis = Math.max(0, gross - tradeValue);
    if (hasTrade) notes.push("New York taxes the price with destination, less your trade-in's value.");
    tax.push({ label: `New York State sales tax (${rate}%)`, amount: pct(basis, rate), tag: "verified", note: "State tax, included" });
    pushLocal(tax, notIncluded, basis, rate, input.localCombinedRate, "sales tax");
  }

  if (state === "FL") {
    // Destination and the doc fee are taxed. Tax is on the purchase price less the trade-in allowance: Jacob
    // Hudson's ruling, 2026-11-20. The research found official wording that differs on how the trade-in is
    // measured, so the official citation is still to be attached (flag log R-12).
    basis = Math.max(0, gross + doc - tradeValue);
    if (hasTrade) notes.push("Florida taxes the price less your trade-in allowance. We use the trade-in value you enter as the allowance.");
    tax.push({ label: `Florida sales tax (${rate}%)`, amount: pct(basis, rate), tag: "verified", note: "State tax, included" });
    if (input.flSurtaxRate === null) {
      notIncluded.push({ label: "County surtax", amount: null, tag: "not_included", note: "Choose your county to add it. It is at most 2% of the first $5,000, so no more than $100." });
    } else {
      tax.push({
        label: `County surtax (${input.flSurtaxRate}% of the first $5,000)`,
        amount: pct(Math.min(basis, 500000), input.flSurtaxRate),
        tag: "assumed",
        note: "Local tax, assumed from your county, not verified",
      });
    }
    notes.push("Florida taxes the dealer fee, so it is part of the taxed amount.");
  }

  const feeLines: Line[] = fees.fixed.map((f) => ({ label: f.label, amount: Math.round(f.amount * 100), tag: f.tag ?? ("verified" as Tag), note: f.note }));
  feeLines.push({ label: "Dealer documentary fee", amount: doc, tag: "estimate", note: "Planning estimate. Your dealer's fee may differ." });
  for (const f of fees.notIncluded) notIncluded.push({ label: f.label, amount: null, tag: "not_included", note: f.note });

  const sum = (ls: Line[]) => ls.reduce((n, l) => n + (l.amount ?? 0), 0);
  const taxTotal = sum(tax);
  const feesTotal = sum(feeLines);
  return { gross, tax, fees: feeLines, taxTotal, feesTotal, outTheDoor: gross + taxTotal + feesTotal, notIncluded, notes };
}

// ---- Government fees -------------------------------------------------------------------------------------------
// Amounts are read from src/data/state-rates.json (extracted from the research on 2026-11-20). A fee that depends
// on something the website does not know yet (vehicle weight, MPG, county fee schedules) is listed as not included.

export interface RatesFile {
  /** The other 45 states and DC (src/data/state-rules.json), passed in beside the five states' own tables. */
  rules?: Rules;
  CA: { fees: { registration: { amount: number }; chp: { amount: number }; from2027?: { from: string; registration: number; chp: number; transportationImprovementFee: { valueFrom: number; valueTo: number | null; fee: number }[] }; vlfPercentOfPrice: number; transportationImprovementFee: { valueFrom: number; valueTo: number | null; fee: number }[]; smogAbatement: { amount: number }; tireFeePerTire: number; tiresCharged: number; plate: number } };
  NY: { fees: { title: number; plates: number; tireFeePerTire: number; tiresCharged: number; mctdFeeTwoYears: number; registrationByWeight: WeightBand<{ twoYearFee: number }>[]; countyUseTaxTwoYears: { county: string; amount: number; amountOver3500lb: number }[] } };
  FL: { fees: { title: number; newPlate: number; initialRegistration: number; tempTag: number; tireFeePerTire: number; registrationByWeight: WeightBand<{ annualFee: number }>[] } };
  VA: { fees: { titleDmv: number; titleCode: number; highwayUseFeeEv: number; registrationByWeight: WeightBand<{ annualFee: number }>[] } };
}

type WeightBand<T> = { lbFrom: number; lbTo: number | null } & T;
function band<T>(bands: WeightBand<T>[], lb: number): WeightBand<T> | undefined {
  return bands.find((b) => lb >= b.lbFrom && (b.lbTo === null || lb <= b.lbTo));
}

export function feesFor(input: EstimateInput, data: RatesFile, county: string | null): StateFees {
  const rule = isCore(input.state) ? undefined : data.rules?.[input.state];
  if (rule) return feesByRule(input, rule);
  const fixed: StateFees["fixed"] = [];
  const notIncluded: StateFees["notIncluded"] = [];
  const dollars = input.price / 100;
  const lb = input.weightLb;
  const weightTag: Tag = input.weightBasis === "manufacturer" ? "verified" : "estimate";
  const weightText = lb === null ? "" : `${input.weightBasis === "approximate" ? "~" : ""}${lb.toLocaleString("en-US")} lb${input.weightBasis === "shopper" ? ", as you entered" : ""}`;

  if (input.state === "TX") {
    fixed.push({ label: "Title and registration", amount: 300, tag: "estimate", note: "Planning estimate for both together." });
  }

  if (input.state === "CA") {
    const f = data.CA.fees;
    // California's DMV fees go up every January 1; the new amounts are kept beside the old and used from their date.
    const day = input.today ?? new Date().toISOString().slice(0, 10);
    const next = f.from2027 && day >= f.from2027.from ? f.from2027 : null;
    fixed.push({ label: "Registration fee", amount: next?.registration ?? f.registration.amount });
    fixed.push({ label: "California Highway Patrol fee", amount: next?.chp ?? f.chp.amount });
    fixed.push({ label: `Vehicle license fee (${f.vlfPercentOfPrice}% of the price)`, amount: Math.round(dollars * f.vlfPercentOfPrice) / 100, tag: "estimate", note: "The DMV reads this from a price table, so the exact amount may differ slightly. Charged again every year." });
    const tier = (next?.transportationImprovementFee ?? f.transportationImprovementFee).find((t) => dollars >= t.valueFrom && (t.valueTo === null || dollars < t.valueTo + 1));
    if (tier) fixed.push({ label: "Transportation improvement fee", amount: tier.fee, note: "Set by the vehicle's price." });
    if (input.electric) notIncluded.push({ label: "Smog abatement fee", note: `We have not confirmed whether an electric vehicle pays the $${f.smogAbatement.amount} fee.` });
    else fixed.push({ label: "Smog abatement fee", amount: f.smogAbatement.amount });
    fixed.push({ label: "Tire fee", amount: f.tireFeePerTire * f.tiresCharged, tag: "estimate", note: `$${f.tireFeePerTire} a tire, counting four tires and a spare.` });
    fixed.push({ label: "License plate fee", amount: f.plate });
    notIncluded.push({ label: "County fees", note: "Small fees that differ by county." });
    notIncluded.push({ label: "Title fee", note: "We have not confirmed the title fee on a new registration." });
    notIncluded.push({ label: "Weight fee", note: "Pickups pay an extra fee by weight." });
  }

  if (input.state === "VA") {
    const f = data.VA.fees;
    notIncluded.push({ label: "Title fee", note: `The DMV lists $${f.titleDmv}; the Code of Virginia lists $${f.titleCode}.` });
    const vaBand = lb !== null && !input.truck ? band(f.registrationByWeight, lb) : undefined;
    if (vaBand) fixed.push({ label: "Registration fee, first year", amount: vaBand.annualFee, tag: weightTag, note: `By weight: ${weightText}.` });
    else notIncluded.push({ label: "Registration fee", note: input.truck ? "Pickups and vans are charged by gross weight, which we do not have." : "$30.75 or $35.75 a year, by vehicle weight. Higher above 6,500 lb. Enter the weight to include it." });
    if (input.electric) fixed.push({ label: "Highway use fee, electric vehicle", amount: f.highwayUseFeeEv, note: "Yearly. This amount is in effect through June 30, 2027." });
    else notIncluded.push({ label: "Highway use fee", note: "Charged on fuel-efficient vehicles (25 MPG and up), by MPG." });
    notIncluded.push({ label: "Local vehicle license fee", note: "Set by your county or city." });
  }

  if (input.state === "NY") {
    const f = data.NY.fees;
    fixed.push({ label: "Title certificate fee", amount: f.title });
    fixed.push({ label: "License plates", amount: f.plates });
    fixed.push({ label: "Waste tire fee", amount: f.tireFeePerTire * f.tiresCharged, tag: "estimate", note: `$${f.tireFeePerTire.toFixed(2)} a tire, counting four tires and a spare.` });
    if (input.nyMctd) fixed.push({ label: "Commuter transportation district fee", amount: f.mctdFeeTwoYears, note: "For two years." });
    const nyBand = lb !== null && !input.truck ? band(f.registrationByWeight, lb) : undefined;
    if (nyBand) fixed.push({ label: "Registration fee, two years", amount: input.electric ? Math.max(nyBand.twoYearFee, 32.5) : nyBand.twoYearFee, tag: weightTag, note: `By weight: ${weightText}. The minimum is $32.50 for a vehicle with six or more cylinders.` });
    else notIncluded.push({ label: "Registration fee", note: input.truck ? "By weight. Pickups and vans can be registered in a different class, which we have not confirmed." : "$26 to $140 for two years, by vehicle weight. Enter the weight to include it." });
    const use = county ? f.countyUseTaxTwoYears.find((c) => c.county === county) : undefined;
    if (use && lb !== null) fixed.push({ label: "County vehicle use tax, two years", amount: lb > 3500 ? use.amountOver3500lb : use.amount, tag: weightTag, note: `By weight: ${weightText}.` });
    else if (use) notIncluded.push({ label: "County vehicle use tax", note: use.amount === use.amountOver3500lb ? `$${use.amount} for two years.` : `$${use.amount} or $${use.amountOver3500lb} for two years, by vehicle weight.` });
    else if (!county) notIncluded.push({ label: "County vehicle use tax", note: "Up to $60 for two years in some counties. Choose your county." });
    notIncluded.push({ label: "Inspection", note: "Up to $10." });
  }

  if (input.state === "FL") {
    const f = data.FL.fees;
    fixed.push({ label: "Title fee", amount: f.title, note: "Electronic title, no loan. Add $2 with a loan." });
    if (!input.hasPlateToTransfer) {
      fixed.push({ label: "Initial registration fee", amount: f.initialRegistration, note: "Charged when you have no Florida plate to transfer." });
      fixed.push({ label: "New license plate", amount: f.newPlate });
    }
    fixed.push({ label: "Temporary tag", amount: f.tempTag });
    // SUVs and pickups are registered by weight at the same rates as cars: Jacob Hudson's ruling, 2026-11-21.
    // The research had the class for these as unknown, so the official citation is still to be attached (R-15).
    const flBand = lb !== null ? band(f.registrationByWeight, lb) : undefined;
    if (flBand) fixed.push({ label: "Registration fee, first year", amount: flBand.annualFee, tag: weightTag, note: `By weight: ${weightText}.` });
    else notIncluded.push({ label: "Registration fee", note: "$27.60 to $45.60 a year, by vehicle weight. Enter the weight to include it." });
    notIncluded.push({ label: "Tire fee", note: `$${f.tireFeePerTire} for each new tire.` });
  }

  return { fixed, notIncluded };
}

/** Local tax from the published combined rate for the shopper's county or city. Labeled as assumed. */
function pushLocal(tax: Line[], notIncluded: Line[], basis: number, stateRate: number, combined: number | null, name: string) {
  if (combined === null) {
    notIncluded.push({ label: `Local ${name}`, amount: null, tag: "not_included", note: "Choose your county to add it." });
    return;
  }
  const local = Math.round((combined - stateRate) * 1000) / 1000;
  tax.push({
    label: `Local ${name} (${local}%)`,
    amount: pct(basis, local),
    tag: "assumed",
    note: "Local tax, assumed from your county, not verified",
  });
}
