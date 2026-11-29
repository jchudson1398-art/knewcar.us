// "About this model": a short description written only from facts the site holds for the model (checklist item 4,
// 2026-11-29). Nothing is opinion and nothing is guessed: a fact the site does not have is left out of the sentence.
import { CONFIGS, money, type Car } from "./catalog";
import { epaVersions, extraFor, stickerLine } from "./mpg";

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

  // Fuel economy: one rating is given as the sticker; several are left to the list on the page, never a range.
  const v = epaVersions(car.key);
  const distinct = [...new Set(v.map((s) => stickerLine(s)))];
  if (distinct.length === 1) out.push(`${extraFor(car.key)?.source ? `${extraFor(car.key)!.source} rates it` : "The EPA rates it"} at ${distinct[0].replace(" / ", ", ").replace(" / ", " and ")}.`);
  else if (distinct.length > 1) out.push(extraFor(car.key)?.source ? `${extraFor(car.key)!.source}'s EPA estimate for each version is listed below.` : `The EPA's rating for each version is listed below.`);
  else if (extraFor(car.key)?.estimate) out.push(`The EPA does not rate it; estimated fuel economy is listed below.`);
  return out;
}
