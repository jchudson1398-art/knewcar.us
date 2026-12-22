# Draft for attorney review: website accounts and website Premium

Status: DRAFT, written 2026-12-19. ON THE WEBSITE since 2026-12-22 (Jacob chose to launch before attorney review), with two changes: website Premium and the app plans are separate (T-2), and My Numbers and saved cars are stored only in the browser (P-2). Still needs attorney review. Launch flag F-04: Jacob agreed (2026-11-18) that his attorney
reviews this wording before real payments are switched on. Nothing here is legal advice; it is proposed wording for
the attorney to correct.

The live pages are `src/pages/terms.astro` and `src/pages/privacy.astro` (both last updated October 16, 2026). They
were written for the iPhone app. This draft lists what would change so they also cover:

- an account made on the website,
- Premium, the website's paid plan ($2.99 a month or $19.99 a year), paid by card on the website,
- the estimates a Premium member sees on the website (payments, tax and fees, lease estimates, fuel cost).

## Questions for Jacob and the attorney (need an answer before launch)

1. **Refunds for website purchases.** The draft says: no refunds for a period already started, except where the law
   requires one, and a person can email within 7 days of a first purchase to ask. Is that the policy Jacob wants?
2. **Automatic renewal.** Several states (California and New York among them) have rules for automatically renewing
   subscriptions: clear disclosure before purchase, the buyer's express agreement, a confirmation email with how to
   cancel, an online way to cancel, and for yearly plans a reminder before renewal. The checkout screen and the
   confirmation email need to match whatever the attorney requires. Does the attorney want specific wording at
   checkout?
3. **Sales tax on the subscription.** Texas taxes some data processing and information services. Does Premium need
   sales tax collected, and in which states? (Stripe can calculate and collect it if switched on.)
4. **The business name** that will appear on card statements and in the Terms ("KnewCar" or the legal entity name).
5. **App plans include website Premium** (decided 2026-11-18). Confirm the wording in section T-2 below.
6. **Arbitration / class-action waiver.** The current Terms have none. Leave as is, or add?

## Terms of Use: proposed changes

### T-1. "Your account" (replace the third bullet)

> - You can delete your account at any time: in the app from the Profile screen, or by emailing us from the address
>   on the account. Deleting an account does not by itself cancel a paid plan; see "Paid plans" below.

### T-2. New section after "Free preview and paid plans": "Premium on the website"

> **Premium on the website**
>
> The website is free to browse. Premium is an optional paid plan for the website. It adds estimated monthly
> payments, estimated tax and fees, lease estimates where we have them, saved configurations and side-by-side
> comparison.
>
> - **Price and renewal.** Premium is sold as a monthly plan or a yearly plan. The price and the renewal period are
>   shown before you buy. Both plans renew automatically at the end of each period, at the price then in effect,
>   until you cancel.
> - **Payment.** Website purchases are paid by card through our payment processor, Stripe, and managed through
>   RevenueCat. We do not receive or store your full card number.
> - **Cancelling.** You can cancel at any time from your account on the website ("Manage subscription") or by
>   emailing us. Cancelling stops the next renewal. Premium continues until the end of the period you have paid for.
> - **Refunds.** Payments are not refunded for a period that has already started, except where the law requires it.
>   If you bought Premium for the first time and it is not what you expected, email us within 7 days and we will
>   review a refund.
> - **Price changes.** If the price of your plan changes, we will email you before your next renewal, and you can
>   cancel before the new price applies.
> - **If you have a plan in the iPhone app.** A paid KnewCar app plan includes Premium on the website while that
>   plan is active, when you sign in on the website with the same KnewCar account. A website Premium plan does not
>   include the app's paid features.
> - **One account.** Premium is for one person. Do not share your sign-in.

### T-3. "Estimates are estimates" (add two paragraphs)

> On the website, a monthly payment is an estimate worked out from the manufacturer's suggested retail price
> (MSRP), the destination charge, your state's tax and standard fees as we have them, and the answers you give
> (trade-in, down payment, credit range, loan length), at an average interest rate for that credit range. It is not
> a quote and not a loan or lease approval. A lease estimate, where shown, comes from a manufacturer's or dealer's
> own online payment calculator on the day we collected it, for one example vehicle; it can include a manufacturer
> discount that the calculator applied, and it may no longer be available. A fuel cost is an estimate from the EPA
> combined rating, the miles a year you enter and an average fuel price.
>
> Tax and fee figures are estimates that we are still verifying. Local taxes, county fees and dealer fees vary and
> some are not included. The dealer and the state set the final amounts.

### T-4. "Free preview and paid plans" (small edits)

- Change "Refunds for app purchases are handled by Apple under its policies." to stay as is, and add: "Refunds for
  website purchases are described under Premium on the website."
- Change "you'll be told in advance as required by the app store" to "you'll be told in advance (by the app store
  for app purchases, or by email for website purchases)".

### T-5. Third-party links (new short section)

> **Links to other sites.** The website links to other organisations' pages, such as Consumer Reports and the EPA's
> FuelEconomy.gov. We are not affiliated with them and are not responsible for their content.

## Privacy Policy: proposed changes

### P-1. "The short version"

- Replace "Your estimated credit score is saved only on your phone." with: "In the app, your estimated credit
  score is saved only on your phone. On the website you choose a credit range, not a score."
- Replace "You can delete your account and saved data at any time in the app." with: "You can delete your account
  and saved data at any time, in the app or by emailing us."

### P-2. "Information you give us" (add and edit bullets)

> - **Website numbers ("My Numbers"):** on the website a Premium member can enter their state, how they plan to pay
>   (cash, finance or lease), trade-in value and amount owed, monthly payment goal, down payment, credit range,
>   loan or lease length, miles driven a year and, optionally, a fuel price. [CHOOSE ONE, to match what is built at
>   launch:] These are stored only in your browser on your device and are not sent to us. / These are stored with
>   your account so they follow you between devices.
> - **Saved configurations on the website:** the cars you save and compare. [Same choice as above.]
> - **Purchases:** which KnewCar plan you have and when it started or ends. App purchases are handled by Apple.
>   Website purchases are handled by Stripe. We never see your full card details.

### P-3. "How we share information" (edit the provider list)

> - **Apple** (App Store purchases), **Stripe** (card payments for website purchases; it receives your email
>   address, payment details and the plan you bought) and **RevenueCat** (keeping track of which plan your account
>   has; it receives your KnewCar account ID, your email address for website purchases, and your purchase history,
>   not your card details).
> - **Vercel** (hosting the website; it receives the technical information any website host receives, such as IP
>   address and browser type).

### P-4. "Information collected automatically" (add)

> The website stores a small amount of information in your browser so it works: whether you are signed in, your My
> Numbers answers, your saved and compared cars, and a few display choices. We do not use advertising cookies or
> sell data to advertisers. [Confirm at launch that no analytics or advertising script has been added.]

### P-5. "Your choices" (edits)

- "Canceling a subscription is done in your Apple ID settings, not by deleting your account." becomes: "Cancelling
  a plan bought in the app is done in your Apple ID settings. Cancelling Premium bought on the website is done
  from your account on the website or by emailing us. Deleting your account does not by itself cancel a plan."
- Add: "**Clear website data** kept in your browser by clearing your browser's site data for knewcar.us."

### P-6. "Data retention and security" (edit)

- "Purchase records are also kept by Apple and RevenueCat" becomes "Purchase records are also kept by Apple,
  Stripe and RevenueCat".

### P-7. Date

- Both pages: "Last updated" changes to the launch date.

## What must be true on the site for this wording to be accurate

- A "Manage subscription" link exists for members, and cancelling online works.
- A confirmation email goes out after purchase and says how to cancel (Stripe / RevenueCat receipts).
- The checkout screen shows the price, that it renews, how often, and how to cancel, before the buy button.
- App subscribers who sign in on the website get Premium (or section T-2's bullet is removed).
- The P-2 choice matches where My Numbers and saved cars are actually kept on launch day.
