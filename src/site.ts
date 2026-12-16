// Site-wide settings. Change these in one place.

/**
 * Waitlist sign-ups go to Supabase: the form calls public.join_waitlist(email, zip, source), which is the only
 * thing this public key can do with the waitlist (vehicle-intelligence-platform
 * supabase/migrations/20261014200000_website_waitlist.sql). The publishable key is meant to be public.
 * This is the launch environment (vehicle-intelligence-platform-sandbox, Jacob 2026-10-15): there is no separate
 * production project to switch to.
 */
export const SUPABASE_URL = "https://fmuyjfhucjtjzkweeqyd.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_UJp_9QSmhxb6jnk5U68TRQ_Zd17Doyk";
export const WAITLIST_ENDPOINT = `${SUPABASE_URL}/rest/v1/rpc/join_waitlist`;

/** KnewCar on the App Store (live 2026-11-06). */
export const APP_STORE_URL = "https://apps.apple.com/us/app/knewcar/id6822044416";

/** Public contact address shown in the footer, Privacy and Terms. */
export const CONTACT_EMAIL = "jake@knewcar.us";

/** Launch prices (owner, 2026-10-14). */
export const PRICES = {
  monthly: "$19.99",
  pass: "$44.99",
  yearly: "$99.99",
} as const;

/** Premium, the website's paid plan, once called the website upgrade (owner, 2026-11-16; yearly price changed to $19.99 on 2026-11-18). Separate from the app's plans in PRICES. */
export const WEB_PLAN = { monthly: "$2.99", yearly: "$19.99" } as const;
/** False until RevenueCat web checkout is connected: the Premium page (/upgrade) then offers a test unlock, no charge. */
export const PAYMENTS_LIVE = false;

/**
 * True only in a preview build: Vercel's preview deployments, the local dev server, or a local build run with
 * KC_PREVIEW=1. A production build never sets it. It is the first of two locks on test access to Premium; the
 * second is the list of preview addresses in src/lib/plus.ts. Both must pass. The production deployment also
 * answers on its own .vercel.app address, so an address check alone would not be enough.
 */
// Read at build time only. In the browser there is no process, so this is false there: browser code must use
// testAccessAllowed() in src/lib/plus.ts, which reads what the build wrote into the page.
const buildEnv: Record<string, string | undefined> = typeof process !== "undefined" ? process.env : {};
export const PREVIEW_BUILD = buildEnv.VERCEL_ENV === "preview" || buildEnv.KC_PREVIEW === "1" || import.meta.env.DEV === true;
/** False until the Privacy page covers website accounts (launch flag F-04): on a production build the sign-in links and form are then left out. */
export const ACCOUNTS_LIVE = false;
/** Sign-in is offered on preview builds, and on production once ACCOUNTS_LIVE is true. */
export const SHOW_ACCOUNTS = ACCOUNTS_LIVE || PREVIEW_BUILD;

export const NAV = [
  { href: "/explore", label: "Explore" },
  { href: "/collections", label: "Collections" },
  { href: "/saved", label: "Saved" },
  { href: "/upgrade", label: "Premium" },
  { href: "/how-it-works", label: "The app" },
] as const;
