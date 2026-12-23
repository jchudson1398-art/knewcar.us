// Website accounts (Jacob, 2026-12-19: "go ahead and build those now"). The same accounts as the KnewCar app: the
// same Supabase project and the same sign-in, so an app user's email and password work here too.
//
// The Supabase library is large, so it is loaded only when a page needs it (signing in or out, making an account,
// a password reset). Which account is signed in is read straight from the session the library keeps in this
// browser, so every page can know it without loading the library.
import type { SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "../site";

/** The app asks for at least 8 characters; the website asks the same. */
export const MIN_PASSWORD = 8;
const SESSION_KEY = `sb-${new URL(SUPABASE_URL).hostname.split(".")[0]}-auth-token`;

export interface Who { id: string; email: string }

/** The signed-in account in this browser, or null. Read from storage: no network, no library. */
export function who(): Who | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    const user = s?.user ?? s?.currentSession?.user;
    // An expired session with a refresh token is still signed in: the library renews it when it next loads.
    return user?.id ? { id: String(user.id), email: String(user.email ?? "") } : null;
  } catch { return null; }
}

/**
 * The demo account, for recording walk-throughs (Jacob, 2026-12-22: "every time I log in it asks me the onboarding ...
 * just for like a test account", "I don't want it to charge me either"). One exact address, made by Jacob before this
 * went live, so nobody else can register it (new accounts are not asked to confirm their email). Premium is on without RevenueCat or Stripe, checkout never opens,
 * and nothing it enters is kept with the account, so each sign-in starts from the first question.
 */
export const isDemo = (): boolean => who()?.email.toLowerCase() === "jake+demo@knewcar.us";

let client: Promise<SupabaseClient> | undefined;
export const supabase = () => (client ??= import("@supabase/supabase-js").then(({ createClient }) => createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)));

/** Tells the page (header, Premium, My Numbers) that the signed-in account changed. */
export const announce = () => document.dispatchEvent(new CustomEvent("kc:account"));

/** Supabase's messages, in the site's plain words. */
export function plainError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login")) return "That email and password don't match. Check them and try again.";
  if (m.includes("email not confirmed")) return "Confirm your email first: open the link we sent you, then sign in.";
  if (m.includes("already registered") || m.includes("already been registered")) return "There's already an account with that email. Sign in instead, or reset your password.";
  if (m.includes("password") && m.includes("characters")) return `Choose a password of at least ${MIN_PASSWORD} characters.`;
  if (m.includes("rate limit") || m.includes("too many")) return "Too many tries. Wait a minute and try again.";
  return "Something went wrong. Try again in a moment.";
}

export async function signIn(email: string, password: string): Promise<string | null> {
  const { error } = await (await supabase()).auth.signInWithPassword({ email, password });
  if (!error) announce();
  return error ? plainError(error.message) : null;
}

/** Makes an account. "confirm": the project asks new accounts to confirm their email before they can sign in. */
export async function signUp(email: string, password: string): Promise<{ error: string | null; confirm: boolean }> {
  const { data, error } = await (await supabase()).auth.signUp({ email, password, options: { emailRedirectTo: `${location.origin}/account` } });
  if (error) return { error: plainError(error.message), confirm: false };
  // Supabase answers an address that already has an account with a user that has no identities, and sends nothing.
  if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    return { error: "There's already an account with that email. Sign in instead, or reset your password.", confirm: false };
  }
  if (data.session) announce();
  return { error: null, confirm: !data.session };
}

export async function signOut() {
  await (await supabase()).auth.signOut();
  announce();
}

export async function sendReset(email: string): Promise<string | null> {
  const { error } = await (await supabase()).auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/reset-password` });
  return error ? plainError(error.message) : null;
}
