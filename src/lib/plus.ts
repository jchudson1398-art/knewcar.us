// Browser-side state for Premium (the website's paid plan): whether this visitor has it, and their saved and compare lists.
//
// Premium comes from the signed-in account's plan in RevenueCat (src/lib/member.ts, 2026-12-19). On a preview the
// test switch on /upgrade still works too. Saved and compare lists are kept in this browser only for now; moving
// them to the account needs a new table and Jacob's approval.
//
// Test access has two locks, and both must pass (go-live safety list, 2026-12-15):
//   1. the page was made by a preview build, which writes data-preview on <html> (PREVIEW_BUILD in src/site.ts);
//   2. the address is a preview address: this computer, or a Vercel preview of the KnewCar team.
// On the live site neither passes, so setting kc_plus by hand in the browser unlocks nothing there.
import { memberActive } from "./member";
const PLUS = "kc_plus";
const PREVIEW_HOSTS = [/^localhost$/, /^127\.0\.0\.1$/, /-knew-car\.vercel\.app$/];
export const testAccessAllowed = (): boolean =>
  document.documentElement.dataset.preview === "1" && PREVIEW_HOSTS.some((h) => h.test(location.hostname));
const read = (k: string): string[] => {
  try { return JSON.parse(localStorage.getItem(k) ?? "[]"); } catch { return []; }
};
const write = (k: string, v: string[]) => {
  try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable: nothing is kept */ }
};

/** Premium: the account's own plan (RevenueCat, src/lib/member.ts), or on a preview the test switch. */
export const isPlus = (): boolean => {
  try { return memberActive() || (testAccessAllowed() && localStorage.getItem(PLUS) === "1"); } catch { return false; }
};
export const setPlus = (on: boolean) => {
  try { on ? localStorage.setItem(PLUS, "1") : localStorage.removeItem(PLUS); } catch { /* ignore */ }
};

// Saved holds exact configurations, by the first 8 characters of their catalog id (Jacob, 2026-12-15: "we
// shouldn't have the ability to save a car model but a specific trim"). The older list of saved models
// (kc_saved) is no longer read.
const SAVED = "kc_saved_cfg";
export const saved = () => read(SAVED);
export const compared = () => read("kc_compare");
const toggle = (k: string, key: string, limit = 0): boolean => {
  const list = read(k);
  const i = list.indexOf(key);
  if (i >= 0) list.splice(i, 1);
  else { if (limit && list.length >= limit) list.shift(); list.push(key); }
  write(k, list);
  return i < 0;
};
export const toggleSaved = (id8: string) => toggle(SAVED, id8);
/** Compare holds at most four cars; adding a fifth drops the oldest. */
export const toggleCompared = (key: string) => toggle("kc_compare", key, 4);

/** Send a visitor without Premium to the Premium page (/upgrade), remembering where they were. */
export const requirePlus = (feature: string): boolean => {
  if (isPlus()) return true;
  location.href = `/upgrade?for=${encodeURIComponent(feature)}&back=${encodeURIComponent(location.pathname + location.search)}`;
  return false;
};
