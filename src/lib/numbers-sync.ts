// My Numbers follow the account (Jacob, 2026-12-22: "Make sure when someone inputs their budget goals that it's saved
// into their profile until they log back in. And then if they change it it's saved from the last time").
//
// The answers still live in this browser (src/lib/numbers.ts) so every page reads them at once. When someone is
// signed in, each save is also written to their KnewCar account, in Supabase's own per-user profile field
// (user_metadata.web_numbers): no new table, no server function, no key. On sign-in, and on each visit while signed
// in, the newer of the two copies wins, by the time it was saved. Signing out clears them from this browser; they
// come back on the next sign-in, on any device.
import { isDemo, supabase, who } from "./account";
import { clean, getNumbers } from "./numbers";

const KEY = "kc_numbers", ASKED = "kc_numbers_asked", STATE = "kc_state", AT = "kc_numbers_at";
const FIELD = "web_numbers";

interface Saved { numbers: unknown; state?: string; asked?: boolean; at: number }

const localAt = (): number => { try { return Number(localStorage.getItem(AT)) || 0; } catch { return 0; } };
const localCopy = (): Saved => {
  let state: string | undefined, asked = false;
  try { state = localStorage.getItem(STATE) ?? undefined; asked = localStorage.getItem(ASKED) === "1"; } catch { /* ignore */ }
  return { numbers: getNumbers(), state, asked, at: localAt() };
};

// Set while the demo account is signed in, so signing out also clears its welcome box, saved and compared cars.
const DEMO = "kc_demo";
const markDemo = () => { try { if (isDemo()) localStorage.setItem(DEMO, "1"); } catch { /* ignore */ } };

let applying = false;
let timer: ReturnType<typeof setTimeout> | undefined;

/** Writes this browser's answers to the account, a moment after the last change. */
function push() {
  if (applying || !who() || isDemo()) return;   // the demo account keeps nothing
  try { localStorage.setItem(AT, String(Date.now())); } catch { /* ignore */ }
  clearTimeout(timer);
  timer = setTimeout(async () => {
    if (!who()) return;
    try { await (await supabase()).auth.updateUser({ data: { [FIELD]: localCopy() } }); } catch { /* offline: the next save tries again */ }
  }, 800);
}

/** Brings the account's answers into this browser when they are newer; sends this browser's up when the account has none. */
let pulling: Promise<void> | undefined;
export const pullNumbers = () => (pulling = pull());
/** Done once this page has looked for the account's answers (3 seconds at most), so the questions are not asked again of someone who has answered them on another device. */
export const numbersReady = () => Promise.race([pulling ?? pullNumbers(), new Promise<void>((r) => setTimeout(r, 3000))]);
async function pull() {
  if (!who() || isDemo()) return;
  try {
    const { data } = await (await supabase()).auth.getUser();
    const saved = (data.user?.user_metadata?.[FIELD] ?? null) as Saved | null;
    if (saved && typeof saved.at === "number" && saved.at > localAt()) {
      applying = true;
      try {
        localStorage.setItem(KEY, JSON.stringify(clean(saved.numbers)));
        if (saved.state) localStorage.setItem(STATE, saved.state);
        if (saved.asked) localStorage.setItem(ASKED, "1");
        localStorage.setItem(AT, String(saved.at));
      } catch { /* storage unavailable */ }
      document.dispatchEvent(new CustomEvent("kc:numbers"));
      applying = false;
    } else if (!saved && localAt() > 0) {
      push();
    }
  } catch { /* offline: try again next visit */ }
}

/** Signing out: the answers leave this browser (they stay with the account). */
export function forgetNumbers() {
  try {
    [KEY, ASKED, STATE, AT].forEach((k) => localStorage.removeItem(k));
    if (localStorage.getItem(DEMO)) ["kc_numbers_tour", "kc_saved_cfg", "kc_compare", DEMO].forEach((k) => localStorage.removeItem(k));
  } catch { /* ignore */ }
  document.dispatchEvent(new CustomEvent("kc:numbers"));
}

/** Listens for saves on this page. Call once per page. */
export function watchNumbers() {
  markDemo(); document.addEventListener("kc:account", markDemo);
  document.addEventListener("kc:numbers", push);
}
