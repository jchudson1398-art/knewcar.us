// "About this model": a short description written only from facts the site holds for the model (checklist item 4,
// 2026-11-29). Nothing is opinion and nothing is guessed: a fact the site does not have is left out of the sentence.
import { CONFIGS, money, type Car } from "./catalog";
import { epa } from "./mpg";

const article = (w: string) => (/^[aeiou]|^suv/i.test(w) ? "an" : "a");
const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} or ${xs[xs.length - 1]}`);
const DRIVE_WORDS: Record<string, string> = { AWD: "all-wheel drive", "4WD": "four-wheel drive", FWD: "front-wheel drive", RWD: "rear-wheel drive" };
const ORDER = ["FWD", "RWD", "AWD", "4WD"];

export function aboutModel(car: Car): string[] {
  const mine = CONFIGS.filter((c) => c.car.key === car.key).map((c) => c.config);
  const years = [...new Set(mine.map((c) => c.year))].sort();
  const yearText = years.length ? years.join(" and ") : String(car.year);
  const type = car.type ? (car.type === "SUV" ? "SUV" : car.type.toLowerCase()) : null;
  const trims = car.trims.length;
  const price = car.msrpFrom ? (car.msrpTo && car.msrpTo !== car.msrpFrom ? `from ${money(car.msrpFrom)} to ${money(car.msrpTo)} MSRP` : `at ${money(car.msrpFrom)} MSRP`) : null;
  const out: string[] = [];

  let first = `The ${yearText} ${car.make} ${car.model}`;
  first += type ? ` is ${article(type)} ${type}` : " comes";
  first += ` with ${trims} ${trims === 1 ? "trim" : "trims"}`;
  first += price ? `, priced ${price}.` : ".";
  out.push(first);

  const drives = ORDER.filter((d) => car.trims.some((t) => t.drive.includes(d)) || mine.some((c) => c.drive === d));
  let second = "";
  // When the model's own name already says what it is ("Sorento Plug-in Hybrid", "Blazer EV"), it is not repeated.
  const named = /\b(hybrid|plug-in|ev|i-force max)\b/i.test(car.model);
  if (named) second = "";
  else if (car.fuel === "Electric") second = `It is fully electric`;
  else if (car.fuel === "Hybrid") second = `Every ${car.model} is a hybrid`;
  else if (car.fuel === "Hybrid available") second = `A hybrid version is available`;
  if (drives.length) second += second ? `, and it comes with ${list(drives.map((d) => DRIVE_WORDS[d]))}.` : `It comes with ${list(drives.map((d) => DRIVE_WORDS[d]))}.`;
  else if (second) second += ".";
  if (second) out.push(second);

  const e = epa(car.key);
  if (e?.ev?.rangeMiles) {
    const [a, b] = e.ev.rangeMiles;
    out.push(`The EPA rates its range at ${a === b ? a : `${a} to ${b}`} miles, depending on the version.`);
  } else if (e?.plugIn?.electricRangeMiles && e.mpg?.combined) {
    const [a, b] = e.plugIn.electricRangeMiles, [c, d] = e.mpg.combined;
    out.push(`The EPA rates it at ${a === b ? a : `${a} to ${b}`} miles on electricity, then ${c === d ? c : `${c} to ${d}`} MPG combined on gas.`);
  } else if (e?.mpg?.combined) {
    const [a, b] = e.mpg.combined;
    out.push(a === b ? `The EPA rates it at ${a} MPG combined.` : `The EPA rates it at ${a} to ${b} MPG combined, depending on the version.`);
  }
  return out;
}
