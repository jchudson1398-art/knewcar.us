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

export const NAV = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/how-it-works#faq", label: "FAQ" },
] as const;

/**
 * Brands shoppers can see in the app today, A to Z. Keep this in step with the app: when a brand is switched on
 * (manufacturers.shopper_visible in Supabase), add its name here; if one is switched off, remove it.
 * The home page and the "Which brands are included?" FAQ both read this list.
 */
export const BRANDS = [
  "Acura", "Alfa Romeo", "Audi", "BMW", "Buick", "Cadillac", "Chevrolet", "Chrysler", "Dodge", "Ford", "Genesis",
  "GMC", "Honda", "Hyundai", "Jeep", "Kia", "Land Rover", "Lexus", "Lincoln", "Mazda", "Mercedes-Benz", "Mitsubishi", "Nissan", "Porsche",
  "Ram", "Subaru", "Tesla", "Toyota", "Volkswagen",
] as const;
