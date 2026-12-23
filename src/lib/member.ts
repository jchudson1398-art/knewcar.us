// Premium through RevenueCat (Jacob, 2026-12-19: the "browser check" route, approved for launch). RevenueCat knows
// each person by their KnewCar account id, the same id the app uses, so it can say whether the signed-in account has
// the website entitlement (knewcar_web): bought here, or included with an app plan.
//
// The answer is kept in this browser (kc_member) so pages know straight away, and asked again now and then. A
// technical person could change what is kept here; what that would unlock is the payment maths on public prices.
// Jacob accepted that for launch. RevenueCat's library is large, so it is loaded only when it is needed.
import type { CustomerInfo, Purchases } from "@revenuecat/purchases-js";
import { isDemo, who } from "./account";

const ENTITLEMENT = "knewcar_web";
const OFFERING = "web";
const CACHE = "kc_member";
const FRESH = 30 * 60 * 1000;   // ask RevenueCat again after half an hour

export interface Member { uid: string; active: boolean; until: string | null; renews: boolean; plan: string; store: string; manage: string | null; sandbox: boolean; checked: number }

/** The checkout key this page was built with (written on <html> by the Base layout), or "" when checkout is not connected. */
export const checkoutKey = (): string => document.documentElement.dataset.rc ?? "";
export const checkoutReady = (): boolean => !!checkoutKey();

export function cached(): Member | null {
  try {
    const m = JSON.parse(localStorage.getItem(CACHE) ?? "null") as Member | null;
    const me = who();
    return m && me && m.uid === me.id ? m : null;
  } catch { return null; }
}
/** Premium from the account: an active entitlement for the signed-in account that has not run out. */
export function memberActive(): boolean {
  const m = cached();
  return !!m && m.active && (!m.until || new Date(m.until).getTime() > Date.now());
}
const keep = (m: Member | null) => { try { m ? localStorage.setItem(CACHE, JSON.stringify(m)) : localStorage.removeItem(CACHE); } catch { /* ignore */ } };
const tell = () => document.dispatchEvent(new CustomEvent("kc:plus"));

let rc: { uid: string; p: Purchases } | undefined;
async function purchases(uid: string): Promise<Purchases> {
  const { Purchases } = await import("@revenuecat/purchases-js");
  if (rc && rc.uid === uid) return rc.p;
  if (rc) { await rc.p.changeUser(uid); rc = { uid, p: rc.p }; return rc.p; }
  rc = { uid, p: Purchases.configure({ apiKey: checkoutKey(), appUserId: uid }) };
  return rc.p;
}

function fromInfo(uid: string, info: CustomerInfo): Member {
  const e = info.entitlements.active[ENTITLEMENT];
  return {
    uid, active: !!e, until: e?.expirationDate ? e.expirationDate.toISOString() : null, renews: !!e?.willRenew,
    plan: e?.productIdentifier ?? "", store: e ? String(e.store) : "", manage: info.managementURL, sandbox: !!e?.isSandbox, checked: Date.now(),
  };
}

/** Asks RevenueCat about the signed-in account (unless asked recently) and tells the page when the answer changed. */
export async function refresh(force = false): Promise<Member | null> {
  const me = who();
  if (!me) { if (localStorage.getItem(CACHE)) { keep(null); tell(); } return null; }
  const old = cached();
  if (isDemo()) {   // the demo account: Premium is simply on, and RevenueCat is never asked
    const m: Member = { uid: me.id, active: true, until: null, renews: false, plan: "demo", store: "demo", manage: null, sandbox: false, checked: Date.now() };
    keep(m); if (!old?.active) tell();
    return m;
  }
  if (!checkoutReady()) return old;
  if (!force && old && Date.now() - old.checked < FRESH) return old;
  try {
    const m = fromInfo(me.id, await (await purchases(me.id)).getCustomerInfo());
    keep(m);
    if (!old || old.active !== m.active) tell();
    return m;
  } catch { return old; }   // offline or RevenueCat unreachable: keep what we had
}

export type Plan = "monthly" | "yearly";
/** The two plans' prices as RevenueCat has them, e.g. { monthly: "$2.99", yearly: "$19.99" }; null when they cannot be read. */
export async function prices(): Promise<Record<Plan, string> | null> {
  const me = who();
  if (!me || isDemo() || !checkoutReady()) return null;
  try {
    const o = await (await purchases(me.id)).getOfferings({ offeringIdentifier: OFFERING });
    const off = o.all[OFFERING] ?? o.current;
    const m = off?.monthly?.webBillingProduct?.currentPrice?.formattedPrice, y = off?.annual?.webBillingProduct?.currentPrice?.formattedPrice;
    return m && y ? { monthly: m, yearly: y } : null;
  } catch { return null; }
}

/**
 * Promo codes (Jacob 2026-12-22: 100% off for friends, codes for launch and creators). A link with ?code=NAME on
 * any page keeps the code on this device; the checkout opens with it applied, and always has a box to type one.
 * The codes themselves are made in RevenueCat (Product catalog, Web discounts); the website never lists them.
 */
const CODE = "kc_code";
export function promoCode(): string | undefined {
  try {
    const fromUrl = new URLSearchParams(location.search).get("code")?.trim();
    if (fromUrl && /^[A-Za-z0-9_-]{2,40}$/.test(fromUrl)) localStorage.setItem(CODE, fromUrl.toUpperCase());
    return localStorage.getItem(CODE) ?? undefined;
  } catch { return undefined; }
}

/** RevenueCat's own checkout, over the page. "done": Premium is on; "cancelled": the person closed it. */
export async function buy(plan: Plan): Promise<{ result: "done" | "cancelled" | "error"; message?: string }> {
  const me = who();
  if (!me) return { result: "error", message: "Sign in first." };
  if (isDemo()) { await refresh(true); return { result: "done" }; }   // no checkout, no charge
  if (!checkoutReady()) return { result: "error", message: "Checkout isn't connected yet." };
  try {
    const p = await purchases(me.id);
    const o = await p.getOfferings({ offeringIdentifier: OFFERING });
    const off = o.all[OFFERING] ?? o.current;
    const pkg = plan === "yearly" ? off?.annual : off?.monthly;
    if (!pkg) return { result: "error", message: "That plan isn't available right now. Try again later." };
    const { customerInfo } = await p.purchase({
      rcPackage: pkg, customerEmail: me.email || undefined,
      showDiscountCodeField: true, discountCode: promoCode(),
      onDiscountCodeChanged: (c) => { try { c ? localStorage.setItem(CODE, c) : localStorage.removeItem(CODE); } catch { /* ignore */ } },
    });
    const m = fromInfo(me.id, customerInfo);
    keep(m); tell();
    return m.active ? { result: "done" } : { result: "error", message: "The payment went through, but Premium didn't switch on. Email us and we'll fix it." };
  } catch (e) {
    const code = (e as { errorCode?: number }).errorCode;
    if (code === 1) return { result: "cancelled" };   // ErrorCode.UserCancelledError
    return { result: "error", message: "The payment didn't go through. Nothing was charged. Try again, or use another card." };
  }
}

export const forget = () => { keep(null); rc?.p.close(); rc = undefined; };
