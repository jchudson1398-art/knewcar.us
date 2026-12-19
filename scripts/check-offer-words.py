"""Checks the built site (dist/) for offer wording. The website shows no offers (Jacob, 2026-12-14): the words
"offer", "incentive", "rebate" and "special" may appear only

  - in the approved sentences below, each of which says the offers are in the app or says what an estimate leaves out;
  - on the pages that describe the app (How it works, Pricing) and the legal pages (Privacy, Terms), which also
    cover the app and are not changed without Jacob;
  - inside a manufacturer's own trim name (for example "Special Edition").

It also fails on phrases that must never ship. Run after `npm run build`:  python3 scripts/check-offer-words.py
"""
import glob, html, json, re, sys

APPROVED = [
    "In Texas? This month's manufacturer offers are in the KnewCar app.",
    "This month's manufacturer offers are in the KnewCar app.",
    "In the app, see this month's manufacturer offers before making your final decision.",
    "The KnewCar app is on iPhone, with offers for Texas shoppers.",
    "See every offer and rate",                                    # a step in Home's walk through the app's screens
    "showing the KnewCar app: setting a budget, browsing cars with current offers",   # describes the app video
    "In Texas? Offers are in the app",
    "Offers in the app are for Texas shoppers.",
    "Dealer discounts, rebates, add-ons and offers aren't included.",
    "Offers are in the app",
    "Manufacturer offers and incentives", "Special rates and rebates",                 # the Premium page's app card
    "Estimates are not offers of credit.",
    "trade-in and rebate not deducted",                            # a tax rule in the state fee notes (how California figures a fee)
    "It is not an offer of credit.",                               # the estimator, about its rate estimate
    "Offers and incentives are in the app, for Texas shoppers.",
    "Payment figures on this website are estimates, not offers.",
    "In the KnewCar app, payments also include manufacturer offers for Texas shoppers.",
]
APP_AND_LEGAL = ("dist/how-it-works/", "dist/pricing/", "dist/privacy/", "dist/terms/")
NEVER = ["Includes Premium on the website", "Includes Premium on this website", "each one includes Premium",
         "Website upgrade", "current manufacturer programs"]
WORDS = re.compile(r"\b(offer|incentive|rebate|special)", re.I)

trims = {c["trim"] for c in json.load(open("src/data/configs.json"))} | {t["name"] for c in json.load(open("src/data/catalog.json")) for t in c["trims"]}
trims = sorted((t for t in trims if WORDS.search(t)), key=len, reverse=True)
squash = lambda s: re.sub(r"\s+", " ", s)

def text_of(page):
    s = open(page, encoding="utf-8").read()
    s = re.sub(r"<(script|style)\b.*?</\1>", " ", s, flags=re.S)
    attrs = " | ".join(re.findall(r'(?:alt|content|aria-label|title|placeholder|data-text|data-name-sort)="([^"]*)"', s))
    return squash(html.unescape(re.sub(r"<[^>]+>", " ", s) + " | " + attrs))

bad, never = [], []
for page in sorted(glob.glob("dist/**/*.html", recursive=True)):
    full = text_of(page)
    never += [(page, n) for n in NEVER if n.lower() in full.lower() and not page.startswith(("dist/privacy/", "dist/terms/"))]
    if page.startswith(APP_AND_LEGAL): continue
    left = full
    for phrase in sorted(APPROVED + trims, key=len, reverse=True): left = re.sub(re.escape(squash(phrase)), " ", left, flags=re.I)
    for m in WORDS.finditer(left): bad.append((page, left[max(0, m.start() - 70):m.end() + 50].strip()))
# RevenueCat's checkout library (2026-12-19) carries its own error messages for iPhone "subscription offers"; they are
# never shown on the site. Only that library's file is left out; every other script is still read.
VENDOR = re.compile(r"/Purchases\.es\.[^/]+\.js$")
for js in [f for f in sorted(glob.glob("dist/_astro/*.js")) if not VENDOR.search(f)] + ["dist/explore-data.json", "dist/catalog.json"]:
    left = open(js, encoding="utf-8").read()
    never += [(js, n) for n in NEVER if n.lower() in left.lower()]
    for phrase in sorted(APPROVED + trims, key=len, reverse=True): left = left.replace(phrase, " ")
    for m in re.finditer(r"\b(offers?|incentives?|rebates?|special)\b", left, re.I):
        around = left[max(0, m.start() - 60):m.end() + 40]
        if re.search(r"[\"'`>][^\"'`<>]*$", left[max(0, m.start() - 200):m.start()]): bad.append((js, around))

legal = [(p, n) for p in ("dist/privacy/index.html", "dist/terms/index.html") for n in NEVER if n.lower() in text_of(p).lower()]
print(f"trim names skipped: {trims}")
print(f"legal pages (not changed here; for Jacob): {legal or 'none of the never-phrases'}")
for page, what in never: print("NEVER-PHRASE", page, "|", what)
for page, what in bad: print("OFFER WORD ", page, "|", what)
print("offer-word check:", "FAILED" if bad or never else "passed", f"({len(bad)} stray words, {len(never)} never-phrases)")
sys.exit(1 if bad or never else 0)
