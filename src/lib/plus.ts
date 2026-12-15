// Browser-side state for Premium (the website's paid plan): whether this visitor has it, and their saved and compare lists.
//
// TEMPORARY while payments are not connected (PAYMENTS_LIVE = false in src/site.ts): Premium is a flag in this
// browser set by the test unlock on /upgrade, and lists are kept in this browser only. When RevenueCat checkout
// and server-side entitlements exist, isPlus() must ask the server and the lists must move to the account.
//
// Test access has two locks, and both must pass (go-live safety list, 2026-12-15):
//   1. the page was made by a preview build, which writes data-preview on <html> (PREVIEW_BUILD in src/site.ts);
//   2. the address is a preview address: this computer, or a Vercel preview of the KnewCar team.
// On the live site neither passes, so setting kc_plus by hand in the browser unlocks nothing there.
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

export const isPlus = (): boolean => {
  try { return testAccessAllowed() && localStorage.getItem(PLUS) === "1"; } catch { return false; }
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
