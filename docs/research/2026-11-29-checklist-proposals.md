# Checklist items 3, 4, 5 and 9: findings and proposals

2026-11-29. Nothing here is built yet. Each section ends with the decisions that are Jacob's. Quotes and sources are in
`2026-11-29-epa-and-consumer-reports.md`.

## 3. MPG and EV range

**Source.** The U.S. Department of Energy and EPA publish every new vehicle's official ratings at fueleconomy.gov,
as one free data file (last updated November 20, 2026). It holds 1,197 records for model year 2026 and 851 for 2027,
with city, highway and combined MPG (MPGe for electric), electric range, and plug-in hybrid electric range. The site
asks for the credit line "Courtesy of FuelEconomy.gov, U.S. Dept. of Energy."

**How well it fits the catalog.** A first, simple match by year, make and model name finds 126 of the site's 145
models. The 19 not found are partly naming differences that a better match would fix (for example Mazda3, MX-5
Miata, Silverado 1500) and partly vehicles the file has no record for (for example Silverado 2500 HD and 3500 HD,
Super Duty, Express, Transit).

The file lists vehicles by engine and transmission, not by trim. So for one configuration there is often more than
one possible rating: by drivetrain and hybrid or not, 286 of 1,106 configurations match exactly one rating, 697 could
be one of several, and 123 match none.

**Proposal for website v1.**
- Model page and the model card: the EPA range for that model, for example "EPA 27 to 40 MPG combined" or "EPA range
  up to 300 miles", with the credit line. Every model that matches gets it.
- Back of a configuration card: the exact rating when only one fits; otherwise the range for that drivetrain, labelled
  as a range.
- Later: an MPG or range filter on Explore.
- Effort: about a day for model level. Exact ratings for every configuration need engine details for each build; the
  catalog has them for only part of the builds, so that is a bigger job.

**The app.** The same file could feed the app, but storing it in the catalog database is a schema change, which needs
Jacob's go-ahead.

**Jacob decides:** (a) model-level ranges on the website now? (b) put MPG and range into the app's catalog database
too (schema change)?

## 4. A description on each model page

The rule that matters: nothing on the site may be made up, and every fact needs a source. So:

- **"About this model" (facts we can prove).** Two or three sentences built from verified data: body type, price
  range, number of trims and configurations, drivetrains, hybrid or electric versions, EPA MPG or range (item 3), and
  weight. For example: "The 2026 Toyota RAV4 is a compact SUV with six trims from $31,900 to $43,300 MSRP. Every RAV4
  is a hybrid, and it comes with front-wheel or all-wheel drive." These can be written for every model automatically
  and stay right when prices change.
- **"Good to know" (short facts, from the manufacturer's own pages).** For example seating, towing, cargo space,
  standard safety features. Each needs to be read from the manufacturer's site, so it is model-by-model work.
- **"Why people buy it" and pros and cons.** These are opinions. Options: Jacob writes them in KnewCar's own voice,
  clearly as KnewCar's take; or leave them out for v1. They cannot be copied from reviewers or Consumer Reports
  (see 5).

**Jacob decides:** (a) start with the automatic "About this model" lines for all 145 models? (b) who writes "Why
people buy it" and pros and cons, or leave them out for now?

## 5. Consumer Reports

From Consumer Reports' own No Commercial Use Policy and User Agreement:

- **Allowed:** linking to their free, current content (posted within the last three years) "using neutral
  language", for example "See what Consumer Reports says about ______."
- **Not allowed without a license:** showing their ratings or scores, the "CR Recommended" mark, their logo or
  name to promote a product, or discussing a specific rating. Licensing is requested at
  consumerreports.org/licensing.

**Proposal.** On each model page, one neutral line: "See what Consumer Reports says about the 2026 Toyota RAV4,"
linking to that model's page on their site. No ratings, no logo. Each link has to be checked by hand to make sure it
goes to the right model. If ratings are wanted on the site, that means applying for a license.

**Jacob decides:** (a) add the neutral links? (b) apply to Consumer Reports for a license?

## 9. The Saved page, free and Premium

**How it works today.** Saving and comparing are Premium only: a free visitor who taps a heart is sent to the
upgrade page. Until checkout is connected, Premium is a test switch on the upgrade page. Saved cars are kept in the
browser only, so they are lost on another device or if the browser is cleared. The heart on a configuration card saves
the whole model, not that build, and the Saved page shows the model's "from" price.

**Proposed Premium Saved page.**
1. **Save the exact build.** A heart on a configuration saves that build (trim, drivetrain, its own photo and MSRP);
   a heart on a model saves the model.
2. **Your state, once.** Choose your state (and county) at the top of Saved; each saved car then shows its estimated
   total with tax and fees from the website's estimator, with "Example estimate" wording like slide 3.
3. **Payment estimate.** With a down payment, credit range and term set once, each car shows an estimated monthly
   payment from the website's rate table.
4. **Compare.** Tick two to four cars and compare side by side, including the estimated totals.
5. **Sort.** By date saved, MSRP or estimated total.
6. **Kept on the account.** Once sign-in exists, the list lives on the account, not the browser.

**What a free visitor sees.** Recommended: a free visitor can save up to three cars, and Saved shows them without
estimates, with one clear "Unlock estimates and compare" panel. That lets people try it before paying. The
alternative is today's behaviour: the heart goes straight to the upgrade page.

**Needs, before it is real:** Stripe and RevenueCat (F-01), sign-in, and saved lists stored on the account. The page
itself can be built now and tested with the test switch.

**Jacob decides:** (a) free visitors save up to three cars, or the heart goes straight to the upgrade page? (b) is
the Premium list above right, anything to add or drop? (c) build the page now with the test switch?
