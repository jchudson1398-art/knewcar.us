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
/** On since launch (Jacob 2026-12-22). Real card checkout through RevenueCat Web Billing and Stripe; when false the Premium page has no checkout. */
export const PAYMENTS_LIVE = true;

/**
 * RevenueCat web checkout (Jacob, 2026-12-19: "go ahead and build those now"). The website sells its own plan under
 * its own entitlement, knewcar_web, never the app's knewcar_pro: a $2.99 website plan must not unlock the $19.99
 * app. Only the two website plans (knewcar_web_monthly, knewcar_web_yearly) are attached to knewcar_web, in the
 * offering "web" (set up by Jacob 2026-12-21). Both keys are RevenueCat's public keys, made to sit in a web page.
 * RC_WEB_KEY is the live key: it charges real cards. Jacob 2026-12-21: "i want today to be launch day so can i use
 * the other?" A preview build uses the sandbox key from its environment (RC_SANDBOX_KEY) when one is set, else the
 * live key, so the first purchase can be tested on a preview with a real card and refunded in Stripe.
 */
export const RC_WEB_KEY = "rcb_pkxDqcxoGWRBAHadwJXSHbHXYfHT";
export const RC_ENTITLEMENT = "knewcar_web";
export const RC_OFFERING = "web";
const RC_SANDBOX_KEY = (typeof process !== "undefined" ? process.env.RC_SANDBOX_KEY : "") ?? "";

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
/** On since launch (Jacob 2026-12-22: "go ahead and launch", with the draft website Terms and Privacy, attorney to review after). */
export const ACCOUNTS_LIVE = true;
/** Sign-in is offered on preview builds, and on production once ACCOUNTS_LIVE is true. */
export const SHOW_ACCOUNTS = ACCOUNTS_LIVE || PREVIEW_BUILD;
/** The key the checkout uses on this build: on a preview the sandbox key if set, else the live key; on production the live key once payments are live, else none. */
export const CHECKOUT_KEY = PREVIEW_BUILD ? RC_SANDBOX_KEY || RC_WEB_KEY : PAYMENTS_LIVE ? RC_WEB_KEY : "";

export const NAV = [
  { href: "/explore", label: "Explore" },
  { href: "/lifestyle", label: "Lifestyle" },
  { href: "/saved", label: "Saved" },
  { href: "/upgrade", label: "Premium" },
  { href: "/how-it-works", label: "The app" },
] as const;

/**
 * Brands shoppers can see in the app today, A to Z (carried over from the old site's main branch, 2026-12-19, plus
 * Volvo, switched on for shoppers 2026-12-20). Keep this in step with the app: when a brand is switched on
 * (manufacturers.shopper_visible in Supabase), add its name here; if one is switched off, remove it.
 * The "Which brands are included?" answer on The app page reads this list.
 */
export const BRANDS = [
  "Acura", "Alfa Romeo", "Audi", "BMW", "Buick", "Cadillac", "Chevrolet", "Chrysler", "Dodge", "Ford", "Genesis",
  "GMC", "Honda", "Hyundai", "Jeep", "Kia", "Land Rover", "Lexus", "Lincoln", "Mazda", "Mercedes-Benz", "Mitsubishi", "Nissan", "Porsche",
  "Ram", "Subaru", "Tesla", "Toyota", "Volkswagen", "Volvo",
] as const;
