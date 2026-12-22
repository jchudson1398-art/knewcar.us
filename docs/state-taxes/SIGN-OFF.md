# State taxes and fees: sign-off sheet

Built by `scripts/build-state-rules.py` from `docs/state-taxes/research/`. One section per state. Texas, California,
Virginia, New York and Florida are not here: they have their own rules in `src/lib/estimate.ts`.

States with a record: 46 of 46.

## Alabama (AL)  ·  confidence: medium

- **Tax:** Alabama automotive sales tax, 2.0%
- **Trade-in:** comes off the taxed amount. The 2% applies to the net trade difference; the allowance cannot exceed the selling price.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** NOT CONFIRMED (taxed)
- **Local tax:** yes; typical None%, range 0.1% to 5.0%.  The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $702, no legal limit on record. CarEdge doc-fee page average (149 dealers, undated); other CarEdge snapshots $572 (Jul 2026) and $688 (Aug 2026). No cap per CarEdge.
- **Government fees:**
  - Title fee: $18. $15 state title application fee + $1.50 designated agent commission + $1.50 county official commission. The $18 total is inferred from those parts; some dealers processing as designated agent may collect $16.50.
  - Registration fee (standard plate): $24.25 (typical, $24.25 to $106.25). Standard passenger car/pickup plate $23 plus $1.25 issuance fee; state lists passenger cars and pickups at $23-$105 depending on class/weight. Some counties add a local issuance fee.
  - Ad valorem (property) tax: not included. Must be paid before a plate is issued and every year after. Market value x 15% assessment ratio (Class IV) x local millage rate; varies by county and city.
  - Battery electric vehicle fee [electric only]: $203. $203 since July 1, 2023; rises $3 every four years, so a step to $206 on July 1, 2027 is expected.
  - Plug-in hybrid fee [hybrid only]: $103. Plug-in hybrids only; conventional hybrids pay nothing extra.
- **Note:** State automotive rate is 2% (general rate is 4%). The Department of Revenue treats dealer documentation fees as part of the taxable gross proceeds.
- **Shopper note:** Alabama charges a yearly ad valorem (property) tax on vehicles, collected with registration; it is not part of the purchase tax.
- **Shopper note:** Your local automotive tax depends on the city and county; it is well below the general sales tax rate.
- **Not confirmed:**
  - Typical local automotive rate: no statewide figure found. From memory (not source-checked) city+county automotive rates commonly total about 1.5%-3%.
  - Whether the destination/freight charge is taxed (state FAQ 'are freight charges taxable' exists but its text was not retrievable; a manufacturer destination charge is normally part of gross proceeds).
  - Title fee total of $18 is inferred from $15 + two $1.50 commissions.
  - Dealer doc fee typical amount and absence of a cap.
  - Doc fee taxability rests on Tax Tribunal cases stating the Department's position, not a rule quoted directly.
- **Corrected after research:** Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json).
- **Lease:** tax on each monthly payment, 1.5%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: no. Leases are not charged the 2% auto sales tax; a 1.5% state automotive rental/lease tax applies to lease payments, and counties and cities add their own lease tax.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [2% automotive rate, net trade difference](https://www.revenue.alabama.gov/tax-types/sales-use/sales-tax/); [dealer guide: gross proceeds, trade-in limits](https://REVENUE.ALABAMA.GOV/wp-content/uploads/2022/06/Automotive_Sales_Use_Lease_Tax_Guide.pdf); [state rate table (sales tax auto 2.000%)](https://www.revenue.alabama.gov/sales-use/tax-rates/); [Huntsville automotive rate 1.75%](https://www.huntsvilleal.gov/government/finances-budget/city-taxes/tax-types-rates/sales-tax-rates/); [doc fee taxable (Tax Tribunal docket 94-236, Department position)](https://taxtribunal.alabama.gov/wp-content/uploads/2023/05/1195_94-236-1.pdf); [title fee $15 + commissions](https://www.revenue.alabama.gov/faqs/what-is-the-cost-to-make-application-for-alabama-certificate-of-title); [registration $23 + $1.25; range $23-$105](https://www.revenue.alabama.gov/tax-types/motor-vehicle-registration-fees/); [ad valorem valuation, 15% Class IV](https://www.revenue.alabama.gov/property-tax/vehicle-valuation/); [EV fee $203 / PHEV $103](https://www.revenue.alabama.gov/memo-2023-002-registration-fee-increase-battery-electric-and-plug-in-hybrid-vehicles/)

## Alaska (AK)  ·  confidence: medium

- **Tax:** Alaska state sales tax, 0%
- **Trade-in:** does not reduce the tax. No state tax; trade-in treatment under local sales taxes is set by each city or borough and was not confirmed.
- **Dealer fee taxed:** NOT CONFIRMED (left untaxed)  ·  **Destination taxed:** NOT CONFIRMED (taxed)
- **Local tax:** yes; typical 0%, range 0% to None%. Juneau (from Oct 1, 2026): vehicles priced $50,000 or less are taxed only on the first $15,000 (max $750 at 5%); vehicles above $50,000 fall under the general $50,000 cap. Other municipalities have their own per-sale caps. The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $257, no legal limit on record. CarEdge average, July 2026 (62 quotes, 22 dealers); index page shows $262. No cap per third-party table; not officially confirmed.
- **Government fees:**
  - Title fee: $15. Title issuance (DMV fee chart, 2024 edition).
  - Registration fee: $100. Passenger vehicles, pickups and vans; registration is biennial.
  - Motor vehicle registration tax (MVRT): $150 (typical, $0 to $150). Local tax collected by DMV for participating municipalities/boroughs, by vehicle age; many rural areas charge none. Third-party sources put it at about $19-$150 and Anchorage at $150 for a new passenger vehicle. Use the DMV MVRT lookup for the exact amount.
- **Note:** Alaska has no state sales tax. A city or borough sales tax may apply, usually capped.
- **Shopper note:** Alaska has no state sales tax and Anchorage and Fairbanks have no local one; some cities and boroughs (e.g. Juneau) do tax vehicle sales, with a cap.
- **Shopper note:** Registration is for two years, and many boroughs add a motor vehicle registration tax by vehicle age.
- **Not confirmed:**
  - MVRT dollar amounts by borough (the $19-$150 range and Anchorage $150 are third-party only) and whether the quoted amounts are per year or per two-year registration.
  - DMV fee chart found is the 2024 edition; 2026 chart not seen.
  - No statewide EV fee: third-party sources only.
  - Local rates and caps outside Juneau (Wasilla and Kenai figures conflict between sources); Juneau 5% rate is implied by the $750 cap, not read directly.
  - Plate fee (a $5 figure appears only on third-party sites) and lien recording fee.
  - Dealer doc fee typical amount and rules; trade-in and doc-fee treatment under local taxes.
- **Corrected after research:** No state tax, so the trade-in rule is moot; the research left it blank. Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json).
- **Lease:** no tax on a lease, 0%; local tax added: yes; down payment taxed: not confirmed; trade-in lowers lease tax: not confirmed. Alaska has no state sales tax; some cities and boroughs charge local sales tax that can apply to lease payments, often with a per-transaction cap.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [DMV fee chart: $100 biennial, $15 title](https://dmv.alaska.gov/media/jauf4ars/2024.pdf); [two-year registration](https://dmv.alaska.gov/vehicle-services/general-vehicle-registration/); [MVRT lookup](https://online.dmv.alaska.gov/MVRTCost/); [no state sales tax](https://www.commerce.alaska.gov/web/dcra/OfficeoftheStateAssessor/AlaskaSalesTaxInformation); [Juneau vehicle cap from Oct 1, 2026](https://juneau.org/wp-content/uploads/2026/07/HOT-TOPIC-Sales-Tax-Cap-Changes.pdf); [third-party: MVRT range, no EV fee](https://carregistrationfee.com/states/alaska.html)

## Arizona (AZ)  ·  confidence: medium

- **Tax:** Arizona transaction privilege tax (TPT), 5.6%
- **Trade-in:** comes off the taxed amount. Trade-in value comes off the taxed amount (ADOR ruling TPR 96-1 covers trade-ins; confirmed here via third-party summaries).
- **Dealer fee taxed:** no  ·  **Destination taxed:** yes
- **Local tax:** yes; typical 2.9%, range 0% to None%. Some cities (e.g. Phoenix) apply a lower city rate to the part of a single item's price above a threshold (about $14,338 in 2026 per a third-party source). The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $550, no legal limit on record. No legal cap per most sources (one third-party page claims a $499 cap, contradicted elsewhere). CarEdge 2026 averages: $536-$576. A doc fee must be disclosed in advertising (A.R.S. 44-1371).
- **Government fees:**
  - Title fee: $4
  - Registration fee: $8
  - Air quality research fee: $1.50
  - Vehicle license tax (VLT): 1.68% of MSRP. First year: assessed value = 60% of the manufacturer's base retail price, taxed at $2.80 per $100 of assessed value (0.60 x 2.80% = 1.68% of base MSRP). Assessed value drops 16.25% each later year, rate then $2.89 per $100. Two- and five-year registrations multiply this.
- **Note:** Under ADOR ruling TPR 97-2 a dealer doc fee is not taxed if it is reasonable and shown separately on the invoice; some third-party sites say it is taxed.
- **Shopper note:** The vehicle license tax is paid every year with registration in place of a property tax; on a new car it is about 1.68% of base MSRP in year one.
- **Shopper note:** Arizona has no separate electric-vehicle fee; EVs pay the same VLT as other vehicles (the reduced alternative-fuel VLT ended for vehicles bought after 2022).
- **Not confirmed:**
  - Whether the destination charge is taxed (normally part of the selling price, but no ADOR source found).
  - Doc fee taxability: 1997 ruling says not taxed if reasonable and separately stated; third-party sites disagree.
  - Local rates: typical 2.9% is derived from a third-party average; maximum city rate on vehicles and Phoenix's two-tier rates/threshold not confirmed from ADOR tables.
  - ADOT's alternative fuel page announces 'important changes starting Sept. 12, 2026' to VLT formulas for alternative vehicles; content not seen, so EV VLT could differ.
  - Doc fee cap: one third-party page claims $499 cap; others say none.
- **Corrected after research:** Round 4 (research-round4.json): destination charge taxed.
- **Lease:** tax on each monthly payment, 5.6%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: yes. Transaction privilege tax is charged on each lease payment and on cash down payments and rebates used as a cap cost reduction; city and county rates are added.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [state TPT 5.6% and rate tables](https://azdor.gov/sites/default/files/document/TPT_RATETABLE_12012026.pdf); [motor vehicle sales (ADOR)](https://azdor.gov/business/transaction-privilege-tax/motor-vehicle-sales); [doc fee ruling TPR 97-2](https://azdor.gov/sites/default/files/2023-03/RULINGS_TPT_1997_tpr97-2.pdf); [trade-in ruling TPR 96-1](https://azdor.gov/sites/default/files/2023-03/RULINGS_TPT_1996_tpr96-1.pdf); [VLT formula, $4 title, $8 registration, $1.50 air quality](https://azdot.gov/faq/what-fees-are-paid-registration); [VLT statute](https://www.azleg.gov/ars/28/05801.htm); [alternative fuel VLT; changes from Sept 12, 2026](https://azdot.gov/motor-vehicles/vehicle-services/vehicle-registration/alternative-fuel-vehicle); [third-party: local rate ranges, average combined 8.52%, Phoenix tier](https://stripe.com/resources/more/arizona-sales-tax-rate); [third-party: doc fee average](https://caredge.com/fees/in/arizona); [third-party: trade-in, doc fee disclosure](https://otdcheck.com/data/dealer-fees-and-car-sales-tax-by-state)

## Arkansas (AR)  ·  confidence: medium

- **Tax:** Arkansas sales and use tax, 6.5%
- **Trade-in:** comes off the taxed amount. Tax is on the net difference after trade-in; a credit also applies if you privately sell another vehicle within 60 days before or after the purchase.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** yes; typical None%, range None% to None%. City and county tax applies only to the first $2,500 of a motor vehicle's price. The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $129, legal limit $129. Arkansas Motor Vehicle Commission Rule 8 caps the dealer service and handling fee at $129.
- **Government fees:**
  - Title fee: $10
  - Registration fee: $25 (typical, $17 to $30). By weight: $17 for 3,000 lb or less, $25 for 3,001-4,500 lb, $30 for 4,501 lb and over.
  - Electric vehicle fee [electric only]: $200. Ark. Code 27-14-614.
  - Hybrid vehicle fee [hybrid only]: $50. $50 for a hybrid; $100 for a plug-in hybrid.
- **Note:** The buyer pays the tax at the state revenue office (or online) when registering, within 60 days, not to the dealer. Rate is 7% for Texarkana residents. Vehicles under $4,000 are exempt.
- **Shopper note:** In Arkansas you pay the sales tax yourself when you register the car (within 60 days), not at the dealership.
- **Shopper note:** Arkansas also charges a yearly county personal property tax on vehicles, separate from the purchase.
- **Not confirmed:**
  - Whether the dealer service and handling fee and the destination charge are in the taxed amount (not found; destination is normally part of the price).
  - Typical and range of local (city+county) rates.
  - The $30 registration tier for 4,501 lb and over was not seen in search results ($17 and $25 were).
  - One DFA fee schedule lists the EV fee as $100 while the statute, AFDC and NCSL say $200; $200 used.
  - Annual personal property tax note is from general knowledge, not checked in this research.
- **Corrected after research:** Local tax applies only to the first $2,500 (research note). Third research round (research-taxability.json): dealer fee taxed, destination charge taxed.
- **Lease:** tax on each monthly payment, 6.5%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: no. The leasing company chooses: pay sales tax on the vehicle price at registration, or collect sales tax plus a 1.5% long-term rental vehicle tax on the down payment and every payment (leases of 30 days or more).  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [6.5% rate (7% Texarkana), $4,000 threshold](https://dfa.arkansas.gov/office/vehicle-tag-renewal); [rates, 60-day deadline, penalties](https://www.dfa.arkansas.gov/office/motor-vehicle/faqs-for-dsmv/); [trade-in / sold-vehicle credit](https://www.dfa.arkansas.gov/office/taxes/tax-credits-special-refunds/sales-tax-credit-for-sale-of-a-used-vehicle/); [local tax cap on first $2,500 for motor vehicles](https://www.dfa.arkansas.gov/office/taxes/excise-tax-administration/sales-use-tax/sales-and-use-tax-faqs/); [Act 1013 of 2025 on local cap](https://www.dfa.arkansas.gov/wp-content/uploads/Whatsnew2025.pdf); [title $10, registration fee schedule](https://dfa.arkansas.gov/wp-content/uploads/mv-reg-fees.pdf); [EV/hybrid fees statute](https://law.justia.com/codes/arkansas/2019/title-27/subtitle-2/chapter-14/subchapter-6/section-27-14-614/); [EV/hybrid fees summary](https://afdc.energy.gov/laws/12182); [doc fee cap $129](https://www.labor.arkansas.gov/wp-content/uploads/Rule_8_Dealers_Service_and_Handling_Fee.pdf)

## Colorado (CO)  ·  confidence: medium

- **Tax:** Colorado state sales tax, 2.9%
- **Trade-in:** comes off the taxed amount. Fair market value of the trade-in is excluded from the taxed amount.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** yes; typical None%, range None% to None%.  The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $610, no legal limit on record. 'Dealer handling' fee; no legal cap. CarEdge 2026 average about $610; $500-$800 common.
- **Government fees:**
  - Title fee: $7.20
  - Specific ownership tax: 1.785% of MSRP. Paid yearly with registration in place of property tax. Taxable value = 85% of MSRP (Class C passenger vehicle); first-year rate 2.10% of taxable value (0.85 x 2.10% = 1.785% of MSRP). Rate falls in later years.
  - Registration (license) fees and road/bridge safety surcharges: not included. License fee by weight plus road safety and bridge safety surcharges by weight, plate/material fees and small county fees. Official 2026 amounts could not be confirmed; use the county clerk's estimator.
  - Clerk hire fee: $4. County clerk fee on each registration (Larimer County listing).
  - Keep Colorado Wild pass: $29. State parks pass added to each registration by default; the owner may opt out.
  - Plug-in electric vehicle registration fee [electric only]: $63.05. Inflation-adjusted each July 1. $60.05 from July 1, 2025 (state DMV); Larimer County lists $63.05, taken as the July 2026 amount. Also applies to plug-in hybrids.
  - Road usage equalization fee [electric only]: $26. State FY 2026-27 (July 2026-June 2027): $26 battery electric, $13 plug-in hybrid. Rises on a set schedule each July.
- **Note:** Mandatory dealer fees (documentation, processing, dealer prep) and destination charges are taxed. Local taxes follow the buyer's home address.
- **Shopper note:** Colorado's total sales tax depends heavily on your home address: city, county and district taxes are stacked on the 2.9% state rate.
- **Shopper note:** A yearly specific ownership tax (about 1.8% of MSRP in year one, declining after) is paid with registration.
- **Shopper note:** If you finance, a lien filing fee is charged with the title.
- **Not confirmed:**
  - Typical and range of local sales tax add-ons (from memory, not source-checked: combined totals of roughly 7%-9% are common along the Front Range, i.e. about 4%-6% local).
  - First-year specific ownership tax rate of 2.10% for Class C passenger vehicles: seen in statute excerpt but not explicitly tied to Class C in results.
  - Registration license fee and road/bridge safety surcharge dollar amounts for 2026 (third-party figures conflict).
  - Plug-in EV registration fee for FY 2026-27 ($63.05 from one county page; $60.05 confirmed for FY 2025-26).
  - Lien filing fee amount (Jeffco page mentions $40; not verified).
  - Road usage equalization fee scheduled to keep rising each July, including July 2027; exact 2027-28 amounts not seen.
- **Lease:** tax on each monthly payment, 2.9%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: yes. State and local sales tax is collected on each lease payment and on up-front payments; on leases of 36 months or less the lessor may instead pay tax on the vehicle when it buys it.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [sales tax on motor vehicles: trade-in, dealer fees, destination](https://tax.colorado.gov/sites/tax/files/documents/SUTT_Motor_Vehicle_Sales_Jul_2026.pdf); [sales tax topics page](https://tax.colorado.gov/sales-use-tax-topics-motor-vehicle-sales); [specific ownership tax issue brief (85% of MSRP, Class C)](https://content.leg.colorado.gov/sites/default/files/R25-1020_Specific%20Ownership%20Tax%20Issue%20Brief%20Update_0.pdf); [SOT statute](https://colorado.public.law/statutes/crs_42-3-107); [title $7.20, clerk fee, Keep Colorado Wild, EV fees](https://www.larimer.gov/clerk/vehiclelicensing/fees); [title and lien fees](https://www.jeffco.us/3402/Forms-Fees); [DMV fee schedule July 1, 2025 (EV fee $60.05)](https://dmv.colorado.gov/press-release/colorado-dmv-announces-new-fee-schedules-for-june-30-2025-and-july-1-2025); [road usage equalization fee schedule](https://dmv.colorado.gov/electric-vehicles); [state and RTD rates listing](https://www.denvergov.org/Vehicles-Parking/Vehicles/Motor-Vehicle/Register-a-Vehicle/Fees-Sales-Tax); [third-party: doc fee average](https://caredge.com/dealers/in/colorado?page=1)

## Connecticut (CT)  ·  confidence: medium

- **Tax:** Connecticut sales and use tax, 6.35%
  - 7.75% on the whole taxed amount over $50,000
- **Trade-in:** comes off the taxed amount. Full trade-in credit when buying from a licensed dealer.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $759, no legal limit on record. CarEdge average, November 2026 (1,179 quotes, 290 dealers). Cap: third-party sources conflict (most say none); not confirmed.
- **Government fees:**
  - Title fee: $25
  - Registration fee: $120. New passenger registration is issued for three years. $120 appears on the DMV fee page and third-party sites but the passenger-car row itself was not read.
  - Plate fee: $7. DMV pages show $7 (and $5 for some classes).
  - Administrative fee: $10
  - Clean Air Act fee: $15. $5 per year.
  - Greenhouse gas fee: $15. Charged on registration of a new motor vehicle (one DMV page shows $5).
  - Passport to the Parks fee: $24. $24 from July 1, 2025 (was $15).
  - Emissions exemption fee: $40. Listed by DMV for vehicles four model years old or newer, which are exempt from testing.
- **Note:** A passenger vehicle costing more than $50,000 (including options) is taxed at 7.75% on the whole price. Registration and title fees are not taxed; the dealer conveyance fee is.
- **Shopper note:** Cars over $50,000 pay 7.75% on the entire price, not just the amount above $50,000.
- **Shopper note:** Connecticut towns charge a yearly property tax on vehicles, separate from the purchase.
- **Shopper note:** If you finance, DMV adds a $10 lien fee.
- **Not confirmed:**
  - Exact new-passenger registration line items: $120/3 years, $7 plate, $15 greenhouse gas ($5 on one DMV page) and $40 emissions exemption fee were read from fragments covering several vehicle classes.
  - Whether the destination charge is taxed (normally part of the price; not read from a state source).
  - Dealer conveyance fee typical amount; status of 2026 SB 412.
  - No EV-specific fee was found, but its absence was not confirmed by a state source.
  - Annual municipal property tax note is from general knowledge, not checked in this research.
- **Corrected after research:** Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json). Third research round (research-taxability.json): destination charge taxed.
- **Lease:** tax on each monthly payment, 6.35%; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: yes. Sales tax is charged on each lease payment and on down payments; the rate is 7.75% instead of 6.35% when the vehicle's agreed value is over $50,000.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [rates 6.35% / 7.75% over $50,000; what is taxed (conveyance fee yes, trade-in no)](https://portal.ct.gov/dmv/vehicle-services/sales-tax-registrations/sales-tax-calculator); [full trade-in credit from licensed dealer](https://portal.ct.gov/DMV/Tax-Questions/Tax-Questions/Auctions); [DMV fees: title $25, registration, plate, admin, Clean Air, Passport to Parks](https://portal.ct.gov/dmv/resources/dmv-fees); [expected fees at registration](https://portal.ct.gov/DMV/CIVLS---Modernization/Registration-CIVLS/Expected-Fees); [Passport to the Parks fee](https://portal.ct.gov/DMV/Online-Services/Vehicle-Services/Passport-to-the-Parks-Fee); [greenhouse gas fee statute](https://www.cga.ct.gov/2022/sup/chap_446c.htm); [dealer conveyance fee statute](https://law.justia.com/codes/connecticut/title-14/chapter-246/section-14-62/); [2026 SB 412 (conveyance fee in advertised price)](https://cga.ct.gov/2026/TOB/S/PDF/2026SB-00412-R00-SB.PDF)

## Delaware (DE)  ·  confidence: medium

- **Tax:** Delaware motor vehicle document fee, 5.25%, at least $8
- **Trade-in:** comes off the taxed amount. Trade-in allowance comes off the amount the document fee is charged on, but DMV regulation 2266 denies the credit if no Delaware document fee was paid when the trade-in was registered.
- **Dealer fee taxed:** NOT CONFIRMED (left untaxed)  ·  **Destination taxed:** NOT CONFIRMED (taxed)
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $694, no legal limit on record. No legal cap on the dealer's own documentary/processing fee (separate from the state's 5.25% document fee). CarEdge reported a $694 average in November 2026.
- **Government fees:**
  - Title fee: $35. $35 with no lien; $55 if a lien is recorded (financed vehicle).
  - Registration fee: $40. $40 per year for passenger vehicles. A new vehicle may be registered for several years at once (DMV booklet: up to 7 years for a current-model-year vehicle 10,000 lb or less), paying $40 for each year.
  - Alternative fuel vehicle fee (electric) [electric only]: $110. New October 1, 2025 (HB 164). $110 per year for battery-electric vehicles in the lightest weight class, on top of the $40 registration. Charged at registration renewal per DMV notice; heavier vehicles pay more.
  - Alternative fuel vehicle fee (hybrid) [hybrid only]: $60 (typical, $60 to $115). $60 per year for non-plug-in hybrids and $85 for plug-in hybrids at 6,000 lb gross weight or less; plug-in hybrids 6,001-10,000 lb pay $115.
- **Note:** Delaware has no sales tax. Instead the DMV charges a one-time 5.25% document fee at titling (raised from 4.25% on October 1, 2025), on the purchase price or NADA value, whichever is higher; minimum $8.
- **Shopper note:** Delaware has no sales tax and no yearly property tax on vehicles; the 5.25% state document fee at titling takes the place of a sales tax.
- **Shopper note:** Do not confuse the state's 5.25% 'document fee' with the dealer's own doc/processing fee, which is charged on top.
- **Not confirmed:**
  - Trade-in deduction for dealer sales is inferred from regulation 2266 (which limits the 'trade-in allowance credit') and a third-party calculator; no official page stating it outright was seen.
  - Whether the dealer's own doc fee and the destination charge are inside the base for the 5.25% document fee (destination is normally part of the purchase price, but not confirmed).
  - Title $35/$55 and registration $40 come from the statute and a DMV booklet; the DMV fee page updated October 2025 could not be read to confirm they were not raised.
  - Exact number of years a new vehicle can/must be registered for at purchase (booklets say up to 7; older versions say 5).
  - The $110 EV and $60 hybrid AFV amounts come from a search summary of the DelDOT schedule/news coverage; the $85/$115 plug-in hybrid amounts are from the statute.
  - One third-party site (otdcheck.com) claims Delaware dealers may not charge doc fees and still lists 4.25%; treated as wrong/outdated.
- **Lease:** tax on each monthly payment, 1.9914%; local tax added: no; down payment taxed: not confirmed; trade-in lowers lease tax: not confirmed. Delaware has no sales tax, but the lessee owes a 1.9914% use tax on lease payments, and a one-time motor vehicle document fee is charged when the car is titled.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [document fee raised to 5.25% on Oct 1, 2025](https://news.delaware.gov/2025/09/30/dmv-fees-increase-in-october-2025/); [DMV fee schedule](https://dmv.de.gov/Common/DMVFees/index.shtml); [registration $40/yr (21 Del. C. 2151), AFV fee (2151A)](https://delcode.delaware.gov/title21/c021/sc04/index.html); [title fee $35 (21 Del. C. 2305)](https://codes.findlaw.com/de/title-21-motor-vehicles/de-code-sect-21-2305/); [title $35/$55 with lien, multi-year registration, document fee base and $8 minimum (new resident booklet)](https://dmv.de.gov/forms/veh_serv_forms/pdfs/ve_frm_newresid.pdf); [document fee on sale price or NADA value, whichever higher](https://dmv.de.gov/VehicleServices/titles/index.shtml?dc=ve_title_transfer); [trade-in allowance credit rule (regulation 2266)](https://archive.regulations.delaware.gov/register/october2023/final/27%20DE%20Reg%20267%2010-01-23.htm); [AFV fee amounts](https://deldot.gov/Publications/pdfs/DelDOTTollFeeScheduleTollandFeeIncreases.pdf); [AFV fee explainer](https://spotlightdelaware.org/2025/09/17/delaware-explained-ev-fees/); [dealer doc fee average (third party)](https://caredge.com/fees/in/delaware)

## District of Columbia (DC)  ·  confidence: low

- **Tax:** DC vehicle excise tax (typical; set by weight and MPG), 6.0% (electric: 2.0%)
- **Trade-in:** does not reduce the tax. Excise tax is charged on the vehicle's fair market value at titling; third-party sources say no trade-in credit (not confirmed on a DC DMV page).
- **Dealer fee taxed:** no  ·  **Destination taxed:** no
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $800, no legal limit on record. CarEdge figure, August 2026, based on ONE quote from one dealer: low confidence. No cap per CarEdge.
- **Government fees:**
  - Title fee: $30. $30 effective March 30, 2026 (was $26).
  - Lien recordation fee: $20. $20 per lien, only if the vehicle is financed.
  - Registration fee: $175 (typical, $70 to $300). By weight, effective March 30, 2026: Class I (3,499 lb or less) $70; Class II (3,500-4,999 lb) $175; Class III (5,000 lb and up) $300. A brand-new battery-electric vehicle under 5,000 lb pays $40 a year for its first two years, then the normal class rate.
  - Inspection fee (new vehicle): $35. $35 for a new vehicle, covering the first two years (DC tax facts).
  - Tag (license plate) fee: not included. Could not confirm the current tag fee after the March 30, 2026 fee changes.
- **Note:** The rate is NOT one number: it depends on unladen weight and EPA city MPG (table effective Feb 17, 2025). 3,500-4,999 lb: 10.0% (20 MPG or less), 6.0% (21-25), 4.1% (26-30), 3.2% (31-39), 2.5% (40+), electric 2.0%. 3,499 lb or less: 9.0% down to 1.5%, electric 1.0%. 5,000 lb or more: 11.0% down to 3.5%, electric 3.0%. stateRate here (6.0) is the 3,500-4,999 lb / 21-25 city MPG cell, used as a typical figure. Residents who received the DC Earned Income Tax Credit can use older, lower weight-only rates.
- **Shopper note:** DC has no sales tax on vehicles; the one-time excise tax at titling replaces it and can be as high as 11% for heavy, low-MPG vehicles.
- **Shopper note:** Street parking in most neighborhoods needs a residential parking permit ($55 a year for the first vehicle from March 30, 2026), not included here.
- **Not confirmed:**
  - Middle cells of the excise table for the 3,499-lb-or-less and 5,000-lb-plus classes (only the endpoints 9.0%-1.5% and 11.0%-3.5% and the EV rates were seen; the 3,500-4,999 lb row was seen in full, with column order inferred).
  - No trade-in credit: third-party sources only, and one calculator site disagrees.
  - What 'fair market value' means for a brand-new dealer purchase (sale price vs. guide value) and whether the dealer processing fee and destination charge are in it.
  - Lien fee $20 is from a page that may predate the March 30, 2026 changes.
  - Whether Class III ($300) covers all passenger vehicles 5,000 lb and up, or only 5,000-5,999 lb with a higher class above it.
  - Tag fee amount, new-vehicle inspection fee ($10, third party), and typical dealer processing fee.
- **Corrected after research:** The real rate depends on weight and city MPG, which the site does not have for every car; the middle of the table is used and marked as an estimate. Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json). Third research round (research-taxability.json): dealer fee not taxed, destination charge not taxed. Round 3 (research-round3.json): inspection fee $35, not $10.
- **Lease:** tax up front on the car's full price, as if bought; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: no. DC does not tax lease payments like a sales-tax state; an excise tax based on the vehicle's value, weight and fuel economy is charged when the leased car is titled, and EVs are no longer exempt.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [excise tax formula and table (effective Feb 17, 2025), title fee, lien fee](https://dmv.dc.gov/book/dmv-fees/vehicle-title-and-excise-tax-fees); [excise tax table, EV no longer exempt](https://dmv.dc.gov/node/155502); [registration fees by weight class before/after March 30, 2026](https://dmv.dc.gov/book/dmv-fees/vehicle-registration-fees); [March 30, 2026 fee change notice](https://dmv.dc.gov/release/dc-dmv-march-30-2026-fee-change-notice); [residential parking permit fee](https://dmv.dc.gov/node/155512); [inspection paid with registration](https://dmv.dc.gov/service/vehicle-registration-and-inspection); [trade-in, doc fee, inspection $10 (third party)](https://voltra.ai/car-sales-tax/washington-dc/); [trade-in and doc fee (third party)](https://caroutlay.com/states/district-of-columbia)

## Georgia (GA)  ·  confidence: medium

- **Tax:** Georgia Title Ad Valorem Tax (TAVT), 7.0%
- **Trade-in:** comes off the taxed amount. Trade-in value comes off the taxed value on dealer sales only (not private sales).
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $769, no legal limit on record. CarEdge average, August 2026 (3,088 quotes); index page shows $800. No cap per CarEdge.
- **Government fees:**
  - Title fee: $18
  - License plate / registration fee: $20. Standard passenger plate; specialty plates cost more.
  - Alternative fuel vehicle fee [electric only]: $238.59. Non-commercial rate for registrations starting or renewing July 1, 2026 - June 30, 2027 (was $234.97 the year before); adjusted every July 1. Applies to electric and other alternative-fuel vehicles; ordinary hybrids are not charged.
- **Note:** One-time 7.0% tax at titling instead of sales tax. For a new vehicle the taxed 'fair market value' is the greater of the retail selling price or the state assessment manual value, less trade-in and rebates. New Georgia residents bringing a car pay 3%.
- **Shopper note:** TAVT is paid once; vehicles bought since March 2013 owe no yearly ad valorem ('birthday') tax and no sales tax.
- **Shopper note:** The state can tax its own assessed value if that is higher than the price you negotiated.
- **Not confirmed:**
  - Doc fee and destination/freight inside the TAVT base: one dealer site says DOR includes delivery, freight and doc fees in a new vehicle's selling price; another says doc fee inclusion varies. No DOR text seen directly.
  - Title fee $18 and plate fee $20 were not returned by an official page in this run (the $20 annual registration fee appears in an older DOR notice; $18 is from prior knowledge).
  - Typical dealer doc fee amount (no figure found in search).
  - Senate Bill 394 (2026) proposed eliminating the alternative fuel vehicle fee; its outcome was not found. DOR published the July 2026 fee, which suggests the fee still applies.
  - Whether manufacturer rebates reduce the TAVT base in every case (older state consumer page says yes).
- **Corrected after research:** Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json).
- **Lease:** tax up front on the total of the lease payments, 7.0%; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: yes. Instead of sales tax, Georgia charges a one-time 7% Title Ad Valorem Tax; on a lease it is figured on the total of the lease payments plus any cash down payment.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [TAVT rate 7.0%, new-vehicle FMV definition, trade-in rule](https://dor.georgia.gov/title-ad-valorem-tax-tavt-faq); [TAVT overview](https://dor.georgia.gov/motor-vehicles/vehicle-taxes-title-ad-valorem-tax-tavt-and-annual-ad-valorem-tax); [MV-7D state and local TAVT form (trade-in deducted)](https://dor.georgia.gov/document/document-document/mv-7d-state-and-local-title-ad-valorem-tax-fees/download); [consumer guidance on TAVT, rebates](https://consumer.georgia.gov/node/1911); [alternative fuel vehicle fee July 2026](https://dor.georgia.gov/alternative-fuel-and-low-speed-vehicles-annual-licensing-fees-july-2026); [doc fee included in TAVT base (dealer source citing DOR)](https://www.nalleycars.com/blog/georgia-dealer-doc-fees-what-they-are-what-s-legal-and-what-most-buyers-don-t-know); [doc fee not capped, conflicting view on TAVT base (third party)](https://carrealtalk.com/compliance/georgia/)

## Hawaii (HI)  ·  confidence: low

- **Tax:** Hawaii general excise tax with county surcharge, 4.5%
- **Trade-in:** comes off the taxed amount. State law leaves the value of a vehicle taken in part payment out of the taxed amount (HRS 237-3); read through summaries, so treat as likely.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $486, no legal limit on record. CarEdge average, July 2026 (238 quotes); an undated CarEdge page shows $395. Cap not confirmed either way.
- **Government fees:**
  - Registration: state fee, county fee and weight taxes: $405 (typical, $225 to $570). Sum of: state registration fee $46 (some sources say $45); county fee ($20 in Honolulu); beautification fee about $7; state weight tax 1.75 cents per lb of net weight; county weight tax (7 cents per lb in Honolulu, about half that in Hawaii County). Honolulu's own example: a 3,320 lb vehicle costs $364 a year. Typical figure here is a 3,800 lb vehicle in Honolulu.
  - Electric vehicle registration surcharge [electric only]: $50. $50 a year for battery-electric vehicles per a third-party guide (which also lists $25 for plug-in hybrids); Hawaii is moving EVs to a per-mile road usage charge.
  - Title / new plates and emblem: not included. Small county charges (about $10 title per one third-party source, plus plates and emblem) could not be confirmed.
- **Note:** The tax is legally on the dealer, who passes it on; because the passed-on tax is itself taxed, the line on the contract can be up to 4.712% of the price rather than 4.5%.
- **Shopper note:** Hawaii has no sales tax; the dealer passes on the 4.5% general excise tax (shown as up to 4.712%).
- **Shopper note:** Registration is costly because of yearly weight taxes, especially in Honolulu (7 cents per pound). Bills in 2026 proposed cutting Honolulu's rate; check whether it changes in 2027.
- **Not confirmed:**
  - Trade-in treatment: third-party sources conflict; no Department of Taxation statement found. 'none' is the majority view and matches how a gross-receipts tax works.
  - Honolulu county weight tax: Hawaii News Now (Apr 2026) says 7 cents/lb, which reproduces the city's $364 example; a Star-Advertiser summary (Aug 2026) mentions 6 to 5.5 cents under Bill 47. Whether Bill 47 or state bill HB2022 passed, and any 2027 rate, is unknown.
  - State weight tax of 1.75 cents/lb is confirmed only for lighter passenger vehicles; heavier vehicles (over 4,000 lb) pay a higher per-pound rate that was not confirmed.
  - Weight tax and county fee amounts for Maui, Kauai and Hawaii counties (only 'Honolulu is twice Hawaii County' was seen).
  - State registration fee $45 vs $46; beautification fee $7.
  - EV surcharge $50 / plug-in hybrid $25 and the road usage charge rules: single third-party source.
  - Title, plate and emblem fees; typical dealer doc fee.
  - County GET surcharges are set to expire unless extended (2026 bills would extend to 2045); status not confirmed.
  - Doc fee and destination charge taxed: follows from GET applying to all of the dealer's gross receipts, not from a vehicle-specific official page.
- **Corrected after research:** The research found every county adds the same 0.5% surcharge, so it is folded into the rate (4% + 0.5%) instead of asking the shopper for a local rate. Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json). Round 3 (research-round3.json): a trade-in comes off the taxed amount (state statute, not seen word for word).
- **Lease:** tax on each monthly payment, 4.0%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: no. General excise tax (4% plus a 0.5% county surcharge in most counties) is passed on with each lease payment and on the down payment.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [GET 4% + 0.5% county surcharge, 4.712% pass-on (third party)](https://stripe.com/ae/resources/more/hawaii-sales-tax-rate); [Department of Taxation tax outline](https://files.hawaii.gov/tax/news/pubs/25outline.pdf); [Honolulu registration: $20 county fee, 3,320 lb example = $364](https://www8.honolulu.gov/csd/?p=3723); [Honolulu 7 cents/lb weight tax; proposal to cap county weight tax](https://www.hawaiinewsnow.com/2026/04/15/lawmakers-moving-slash-city-vehicle-tax-by-75/?outputType=amp); [Honolulu Bill 47 weight tax cut proposal](https://www.staradvertiser.com/2026/08/13/hawaii-news/city-council-advances-vehicle-weight-tax-cut/); [registration bill components ($46 state fee, $7 beautification)](https://staradvertiser.com/2025/02/18/hawaii-news/kokua-line/kokua-line-how-do-i-figure-car-registration-fee-from-taxes-on-total-cost-of-registration); [EV surcharge, state fee (third party)](https://carregistrationfee.com/articles/hawaii-car-registration-complete-guide.html); [no trade-in credit (third party)](https://carworthit.com/car-sales-tax-calculator/hawaii); [trade-in reduces tax (conflicting third party)](https://vehicletaxcalculator.com/hawaii-vehicle-tax-title-registration-calculator/)

## Idaho (ID)  ·  confidence: medium

- **Tax:** Idaho sales tax, 6.0%
- **Trade-in:** comes off the taxed amount. Trade-in must be taken by the dealer at the time of sale and go into dealer inventory; no allowance on private sales.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $499, no legal limit on record. No legal cap; must be disclosed. $499 is from a single third-party 2026 calculator; older sources cite lower averages.
- **Government fees:**
  - Title fee: $14
  - Registration fee: $69 (typical, $69 to $85). State fee by vehicle age: $69 a year for vehicles 1-2 years old, $57 for 3-6 years, $45 for 7 and older; 2-year registration available. County administrative, plate and small program fees are added and vary by county.
  - Electric vehicle fee [electric only]: $140. Idaho Code 49-457, on top of regular registration.
  - Plug-in hybrid fee [hybrid only]: $75. Plug-in hybrids only (Idaho Code 49-457); ordinary hybrids are not charged.
- **Note:** 6% of the selling price after trade-in. The State Tax Commission lists dealer document fees as part of the taxable sales price.
- **Shopper note:** Idaho has no yearly property tax on personal vehicles.
- **Shopper note:** Ada and Canyon county emissions testing has ended; no inspection fee at purchase is included here.
- **Not confirmed:**
  - Title fee $14 and the $69 registration tier for 1-2 year old vehicles: third-party sources only (ITD page results showed just the $57 and $45 tiers).
  - County administrative and plate fees added to registration (the $85 'high' is an estimate of state fee plus typical add-ons).
  - Destination/freight charge taxed: standard treatment as part of the sales price, but no Idaho page naming it was seen.
  - Whether any resort-city local option tax applies to vehicle sales.
  - 2026 House Bill 717 would amend registration fees; passage and any 2027 effect not confirmed.
  - Typical doc fee ($499) is from one third-party calculator.
  - Emissions-testing note is from prior knowledge, not checked in this run.
- **Lease:** tax on each monthly payment, 6.0%; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: yes. Sales tax is charged on each lease payment; a cash down payment does not reduce the taxed amount, but a trade-in does.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [sales tax guide for vehicle transactions (trade-in, doc fees taxable)](https://tax.idaho.gov/document-mngr/sales-and-use-tax-guide-for-vehicle-transactions); [dealer publication: items included in sales price](https://tax.idaho.gov/wp-content/uploads/pubs/EPB00060/EPB00060_06-07-2023.pdf); [ITD registration fees by age](https://itd.idaho.gov/dmv/vehicle-registration/); [registration fee statute](https://legislature.idaho.gov/statutesrules/idstat/Title49/T49CH4/SECT49-402); [EV $140 and plug-in hybrid $75 fee](https://legislature.idaho.gov/statutesrules/idstat/Title49/T49CH4/SECT49-457); [title $14, $69 tier (third party)](https://carregistrationfee.com/states/idaho.html); [doc fee typical, title fee (third party)](https://otdcheck.com/car-sales-tax/idaho); [2026 bill H0717 on registration fees (status unknown)](https://legislature.idaho.gov/sessioninfo/2026/legislation/H0717/)

## Illinois (IL)  ·  confidence: medium

- **Tax:** Illinois sales tax, 6.25%
- **Trade-in:** comes off the taxed amount. The $10,000 cap on trade-in credit for passenger vehicles (2020-2021) was repealed from January 1, 2022; full credit applies on dealer purchases.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** yes; typical 1.25%, range 0% to 2.5%.  The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $377.63, legal limit $377.63. Capped by statute (815 ILCS 375/11.1) and adjusted each January 1 by CPI: $377.63 for 2026 per the Illinois Automobile Dealers Association. Most dealers charge the maximum. The 2027 cap takes effect January 1, 2027 and had not been found yet.
- **Government fees:**
  - Title fee: $165
  - Registration fee: $151. Standard passenger plates. Public Act 104-458 added a $20 charge collected with registration from June 1, 2026; whether it applies to every passenger registration was not confirmed, so the total may be $171.
  - Electric vehicle surcharge [electric only]: $100. Added to the $151 registration ($251 total a year).
- **Note:** Dealer documentary fee is part of the taxable selling price. General-merchandise rates such as Chicago's 10.5% do not apply to cars.
- **Shopper note:** Chicago residents also need a yearly city vehicle sticker (wheel tax), which is not part of the purchase.
- **Shopper note:** Sales tax depends on where you live, not where the dealer is: about 7.5% in suburban Cook County and about 8.75% in Chicago since August 1, 2026.
- **Not confirmed:**
  - Full trade-in credit: an administrative-code page in results still shows the old $10,000 limit; repeal from Jan 1, 2022 is from prior knowledge plus one third-party guide, not an IDOR page seen in this run.
  - Chicago total: computed as 6.25 + 1.25 NITA + 1.25 Chicago = 8.75%; one third-party guide says 9.5% for Chicago and 8.25% for suburban Cook, which conflicts. Check the IDOR ST-556 rate finder.
  - Collar-county vehicle rate after Aug 1, 2026 (about 1.0% local, 7.25% total) is inferred from the prior 0.75% plus the 0.25 increase.
  - Title $165 and registration $151 are from a third-party site and prior knowledge, not an ilsos.gov page.
  - Scope of the new $20 charge under Public Act 104-458 (effective June 1, 2026).
  - 2027 doc fee maximum (normally announced in December) not found.
  - SB3566 (introduced 2026) would add a large EV surcharge from July 1, 2027; not known to have passed.
- **Lease:** tax on each monthly payment, 6.25%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: no. Since 2015 tax is charged only on the amount due at signing and on each monthly payment; a trade-in does not lower it, and Chicago adds its own lease tax.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [IDOR vehicle tax FAQ](https://tax.illinois.gov/research/taxinformation/sales/vehicle-tax-faqs.html); [ST-556 instructions](https://tax.illinois.gov/forms/sales/vehicleusetax/st-556-sales-tax-transaction-return-instructions.html); [IDOR bulletin FY 2026-34, NITA rate change Aug 1, 2026](https://tax.illinois.gov/research/publications/bulletins/fy-2026-34.html); [NITA increase and titled-vehicle rate (third party)](https://blog.portebrown.com/sales-tax-changes-starting-august-1-2026); [NITA increase in six counties (third party)](https://dhjj.com/sales-tax-increase-takes-effect-august-1-2026-in-six-northern-illinois-counties/); [vehicle rate and Chicago 1.25% home rule tax on vehicles](https://www.antioch.il.gov/taxes); [doc fee statute](https://ilga.gov/ftp/ILCS/Ch%200815/Act%200375/081503750K11.1.html); [2026 doc fee maximum $377.63 (IADA)](https://illinoisdealers.com/significant-dealer-issues/); [2026 doc fee explained (third party)](https://www.vknowscars.com/blog/illinois-doc-fee-2026); [registration fee statute, EV $100 surcharge](https://ilga.gov/legislation/ilcs/documents/062500050K3-805.htm); [title $165, registration $151 (third party)](https://carregistrationfee.com/states/illinois.html); [full trade-in credit as of 2026 (third party)](https://joingerald.com/learn/money-basics/illinois-used-auto-sales-tax-guide); [Cook County sales tax guide (third party)](https://www.autosofchicago.com/blog/illinois-car-sales-tax-dealer-fees-2026-cook-county)

## Indiana (IN)  ·  confidence: medium

- **Tax:** Indiana sales tax, 7.0%
- **Trade-in:** comes off the taxed amount. Trade-in must be a like-kind vehicle owned and titled in the buyer's name.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $262, no legal limit on record. No hard legal cap, but the Secretary of State takes no enforcement action at or below $261.72 (as of July 1, 2026, CPI-adjusted each year); most dealers charge about that.
- **Government fees:**
  - Title fee: $15
  - Registration fee: $21.35. Passenger vehicle base fee; first year may be prorated to the owner's renewal month.
  - Transportation Infrastructure Improvement Fee: $15. Charged with every registration.
  - Vehicle excise tax: $532 (typical, $12 to $532). Paid to the BMV at registration, set by a 17-class table on the manufacturer's original retail price and vehicle age. Class XVII ($42,500 and over) is $532 for the newest age column; cheaper new cars fall in lower classes. Amounts for the other classes were not confirmed. Drops each year.
  - County/municipal wheel tax and excise surtax: not included. Most counties (and some cities) add a wheel tax and/or excise surtax at registration; flat amount or a percent of the excise tax, varies by county.
  - Electric vehicle supplemental fee [electric only]: $230. BMV fee chart figure; indexed yearly. An older chart shows $221 and a third-party guide estimates about $242 for 2026.
  - Hybrid vehicle supplemental fee [hybrid only]: $77. BMV fee chart figure (hybrids and plug-in hybrids); indexed yearly, older chart shows $74.
- **Note:** Manufacturer rebates do not reduce the taxed price. A dealer fee that qualifies as a BMV 'convenience fee' is not taxed; an ordinary documentation fee is treated as a taxable seller service charge.
- **Shopper note:** Indiana charges a yearly vehicle excise tax plus county wheel tax/surtax with registration instead of property tax; the first payment is due when the car is registered.
- **Not confirmed:**
  - Exact 2026 EV ($221 / $230 / ~$242) and hybrid ($74 / $77 / ~$81) supplemental fees: sources conflict.
  - Excise tax amounts for classes below XVII, and that $532 is the first-year column.
  - Doc fee taxability rests on accounting-firm summaries of Bulletin 28S; destination taxability rests on the general delivery-charge rule (Bulletin 92), not a dealer-specific statement.
  - $21.35 registration and $15 title come from third-party pages consistent with BMV excerpts.
  - County wheel tax/surtax amounts not gathered.
  - Web-search budget ran out before a second verification pass; items below were not re-checked.
- **Lease:** tax on each monthly payment, 7.0%; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: yes. 7% sales tax is charged on each lease payment and on down payments and rebates.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [sales tax, trade-in, rebates (Sales Tax Information Bulletin 28S)](https://www.in.gov/dor/files/reference/sib28s.pdf); [doc fee enforcement threshold 2026](https://www.in.gov/sos/dealer/files/Doc-Fees-in-2026.pdf); [registration fees and excise tax](https://in.gov/bmv/fees-taxes/vehicle-registration-fees-and-taxes); [BMV fee chart (TIIF, EV, hybrid fees)](https://secure.in.gov/bmv/files/Fee_Chart.pdf); [excise class XVII threshold (IC 6-6-5-3)](https://codes.findlaw.com/in/title-6-taxation/in-code-sect-6-6-5-3/); [doc fee taxability summary (third party)](https://www.ksmcpa.com/insights/indiana-changes-policy-on-taxability-of-documentation-fees/); [delivery charges (Bulletin 92)](https://secure.in.gov/dor/files/reference/sib92.pdf); [EV fee federal summary](https://www.afdc.energy.gov/laws/11931); [third-party 2026 fee guide](https://carregistrationfee.com/articles/indiana-car-registration-complete-guide.html)

## Iowa (IA)  ·  confidence: medium

- **Tax:** Iowa fee for new registration, 5.0%
- **Trade-in:** comes off the taxed amount. Trade-in must be titled to the same person as the new vehicle; the full trade-in allowance is deducted even if it pays off a loan.
- **Dealer fee taxed:** no  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $180, legal limit $180. Iowa Code 322.19A caps the documentary fee at $180 per vehicle. A 2025 bill (SSB 1059/HF 758) proposed removing the cap; enactment not confirmed.
- **Government fees:**
  - Title fee: $35. Raised from $25 to $35 on January 1, 2025.
  - Fee for new registration, flat part: $10. A search excerpt of 2026 Iowa Code 321.105A reads '$10 plus 5% of the purchase price'; the $10 part is not confirmed elsewhere.
  - Annual registration fee: $500 (typical, $250 to $900). 1% of the manufacturer's list price plus $0.40 per 100 lb of weight for a new vehicle (percentage falls as the vehicle ages); first year is prorated by month to the owner's registration month. Example: $48,000 list, 4,000 lb = $496.
  - Lien notation fee: $20. Only if the vehicle is financed.
  - Electric vehicle supplemental registration fee [electric only]: $130. Battery electric vehicles.
  - Plug-in hybrid supplemental registration fee [hybrid only]: $65. Plug-in hybrids only; ordinary hybrids pay no supplement.
- **Note:** Vehicles are exempt from Iowa sales tax and pay this one-time 5% fee at the county treasurer instead. Dealer document fees and manufacturer cash rebates applied to the price are excluded from the taxed amount.
- **Shopper note:** Iowa's 5% 'fee for new registration' replaces sales tax on the car and is paid when the vehicle is titled; yearly registration is based on list price and weight, so it is high for a new car and falls with age.
- **Not confirmed:**
  - Whether the '$10 plus 5%' wording is the current statute (only one search excerpt).
  - Whether the $180 doc fee cap is still in force after the 2025 bill to strike it; one third-party page claims no cap.
  - Whether the destination charge is in the 'purchase price' (assumed yes as part of the vehicle price; no source addressed it).
  - First-registration proration rule and the exact age tiers of the list-price percentage.
  - Any separate plate fee for new plates.
  - Web-search budget ran out before a second verification pass; items below were not re-checked.
- **Lease:** tax up front on the total of the lease payments, 5.0%; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: no. Instead of sales tax, a one-time 5% fee for new registration is charged on the lease price (essentially all payments), usually paid at signing or rolled into the payment.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [fee for new registration statute (Iowa Code 321.105A)](https://www.legis.iowa.gov/docs/code/2026/321.105A.pdf); [purchase price exclusions, trade-ins, rebates (IAC 701-250)](https://www.legis.iowa.gov/docs/iac/chapter/02-18-2026.701.250.pdf); [manufacturer rebate rule](https://www.law.cornell.edu/regulations/iowa/Iowa-Admin-Code-r-701-250.4); [registration formula](https://www.iowataxandtags.org/vehicle-registration/registration-fees-by-vehicle-type); [registering a vehicle, EV fees](https://iowadot.gov/registration-plates/vehicle-registration-titles/register-vehicle); [title and lien fees (county)](https://www.woodburycountyiowa.gov/treasurer/title_and_registration_fees/); [doc fee cap statute](https://www.legis.iowa.gov/docs/code/322.19A.pdf); [doc fee cap text (third-party copy)](https://codes.findlaw.com/ia/title-viii-transportation-chs-306-330b/ia-code-sect-322-19a/); [bill to remove doc fee cap](https://www.legis.iowa.gov/docs/publications/LGI/91/attachments/SSB1059.html)

## Kansas (KS)  ·  confidence: low

- **Tax:** Kansas retailers' sales tax, 6.5%
- **Trade-in:** comes off the taxed amount. Tax is charged on the trade difference after the trade-in allowance.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** yes; typical 2.0%, range 0% to None%.  The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $285, no legal limit on record. No legal cap; typical figure is from a third-party average.
- **Government fees:**
  - Title fee: $10
  - Registration fee: $44 (typical, $39 to $49). By weight (two tiers for passenger vehicles) including county and modernization add-ons; Johnson County quotes $39 to $49 a year. A 2026 law (SB 325) lets county treasurers charge increased transaction fees.
  - Personal property tax on the vehicle: not included. Kansas charges annual property tax on vehicles by value and county mill levy; a prorated amount is due at first registration. Use the county treasurer's estimator.
  - Electric vehicle fee [electric only]: $165. Raised from $100 on January 1, 2026 by HB 2122 per legislative documents; a KDOR truck fee chart shows $200 for electric trucks.
  - Plug-in hybrid fee [hybrid only]: $100. Per HB 2122 conference report (ordinary hybrids $70); a KDOR truck chart shows $125 for hybrid trucks.
- **Note:** A manufacturer's cash rebate shown as a deduction on the bill of sale (paid to the dealer) is not taxed; a rebate paid to the buyer does not reduce the taxed price.
- **Shopper note:** Kansas charges yearly personal property tax on vehicles, and the first (prorated) bill is due when you register, on top of sales tax.
- **Shopper note:** Local sales tax follows your home address, not the dealer's.
- **Not confirmed:**
  - Whether the dealer doc fee and destination charge are taxed (no source found).
  - Local rate range and typical local add-on (2.0 is an estimate; max not confirmed).
  - Exact passenger registration fee by weight tier and the effect of SB 325 (2026).
  - Passenger EV ($165 vs $200) and hybrid ($70/$100 vs $125) fees: legislative report and KDOR truck chart conflict.
  - Typical doc fee ($285 from one third-party page).
  - Web-search budget ran out before a second verification pass; items below were not re-checked.
- **Corrected after research:** Third research round (research-taxability.json): dealer fee taxed, destination charge taxed.
- **Lease:** tax on each monthly payment, 6.5%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: yes. State and local sales tax is charged on each lease payment and on any down payment.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [sales tax, trade-in, rebates (Pub. KS-1526)](https://www.ksrevenue.gov/pub1526.html); [rebate notice 24-01](https://ksrevenue.gov/taxnotices/notice24-01.pdf); [6.5% on vehicles (legislative audit)](https://www.kslpa.gov/audit-report-library/reviewing-the-department-of-revenues-procedures-to-ensure-correct-payment-of-sales-and-compensating-use-taxes-on-motor-vehicle-sales/); [title fee $10](https://www.wycokck.org/Departments/Treasury/Motor-Vehicle/Vehicle-Fees); [registration $39-$49](https://www.jocogov.org/department/treasury-taxation-and-vehicles/vehicle-registrations-and-titling/renew-your-vehicle-registration); [property tax and fee estimator](https://dgcoks.gov/treasurer/new-vehicle-purchase-estimator); [EV/hybrid fees HB 2122](https://kslegislature.gov/li/b2025_26/measures/documents/ccr_2025_hb2122_s_2174); [HB 2122 session law](https://kssos.org/publications/sessionlaws/2025/Chapter-64-HB-2122.html); [KDOR truck fee chart 2026](https://www.dgcoks.gov/sites/default/files/2026-03/12M%20Reg%20Truck%20%26%20Bus%20Reg%20Fees%202-16-26.pdf); [county fee increase law SB 325 (2026)](https://sos.ks.gov/publications/sessionlaws/2026/Chapter-85-SB-325.html); [doc fee, third party](https://world.salestaxhandbook.com/kansas/sales-tax-vehicles)

## Kentucky (KY)  ·  confidence: medium

- **Tax:** Kentucky motor vehicle usage tax, 6.0%
- **Trade-in:** comes off the taxed amount. For a new vehicle the tax is on total consideration less the trade-in allowance (rule since July 1, 2014); the trade must be part of the purchase, no credit after the sale.
- **Dealer fee taxed:** NOT CONFIRMED (left untaxed)  ·  **Destination taxed:** NOT CONFIRMED (taxed)
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $587, no legal limit on record. CarEdge average (141 dealers); 2026 snapshots $584 to $598. No cap per two third-party sources.
- **Government fees:**
  - Title fee: $9. KRS 186A.130 has new fee schedules from July 15, 2026 and January 1, 2027 whose amounts were not confirmed; an optional speed title costs extra.
  - Registration fee: $21. Standard plate, vehicles under 10,000 lb.
  - Lien filing fee: $22. Only if the vehicle is financed.
  - Electric vehicle ownership fee [electric only]: $126. 2025 amount ($120 base, inflation-adjusted each year); 2026 figure not confirmed. Plus $1 clerk fee.
  - Plug-in hybrid ownership fee [hybrid only]: $63. Half the EV fee when introduced ($60 in 2024); current treatment of plug-in hybrids is unclear in state sources.
- **Note:** Paid to the county clerk when the vehicle is titled, instead of sales tax (KRS 138.460).
- **Shopper note:** Kentucky also bills annual property (ad valorem) tax on vehicles with each registration renewal; it is not part of the purchase.
- **Not confirmed:**
  - Whether the dealer doc fee and destination charge are in the taxed 'total consideration' (no source found).
  - 2026 EV ownership fee (2025 was $126) and the current plug-in hybrid fee.
  - Title fee amounts under the July 15, 2026 and January 1, 2027 schedules in KRS 186A.130: the $9 figure may already be out of date.
  - Typical dealer doc fee.
  - Web-search budget ran out before a second verification pass; items below were not re-checked.
- **Corrected after research:** Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json).
- **Lease:** tax on each monthly payment, 6.0%; local tax added: no; down payment taxed: not confirmed; trade-in lowers lease tax: not confirmed. Kentucky's 6% motor vehicle usage tax is normally collected on each lease payment through the lessor's U-Drive-It permit; a lessor may instead pay 6% on the vehicle price up front.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [usage tax overview](https://revenue.ky.gov/Property/Motor-Vehicles/Pages/Motor-Vehicle-Usage-Tax.aspx); [usage tax guide 2025](https://revenue.ky.gov/ClerkNetwork/Documents/Motor%20Vehicle%20Usage%20Tax%20(2025).pdf); [retail price of new vehicles, trade-in (KRS 138.4603)](https://law.justia.com/codes/kentucky/2016/chapter-138/section-.4603/); [title, plate, lien fees (McCracken County Clerk)](https://mccrackencountyclerk.ky.gov/motor/new-vehicle/); [fees (Jefferson County Clerk)](https://jeffersoncountyclerk.org/motor-vehicle-fees/); [EV fee](https://drive.ky.gov/Pages/EV-HV-Fee.aspx); [EV fee statute KRS 138.475](https://law.justia.com/codes/kentucky/chapter-138/section-138-475/); [EV fee federal summary](https://afdc.energy.gov/laws/12948)

## Louisiana (LA)  ·  confidence: medium

- **Tax:** Louisiana sales tax, 5.0%
- **Trade-in:** comes off the taxed amount. Tax is on the price less a qualifying trade-in (OMV).
- **Dealer fee taxed:** NOT CONFIRMED (left untaxed)  ·  **Destination taxed:** yes
- **Local tax:** yes; typical 5.0%, range 0% to 7.0%.  The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $436, legal limit $436. Capped by R.S. 6:969.18; $436 for calendar year 2026 ($425 base, adjusted each January by CPI up to 3%), so a 2027 figure will follow. Most dealers charge the maximum.
- **Government fees:**
  - Title fee: $68.50
  - Handling fee: $8. OMV handling fee per transaction.
  - License plate (registration) fee: 0.2% of MSRP. 0.1% of the selling price per year, sold in two-year terms, minimum $20 for two years (price treated as at least $10,000). Formula from third-party sources.
  - Lien (UCC) recording fee: $15. Only if the vehicle is financed.
- **Note:** State rate rose from 4.45% to 5% on January 1, 2025 and is scheduled to drop to 4.75% in 2030. The OMV page also says rebates come off the taxed price.
- **Shopper note:** Local parish/city tax can roughly double the state tax, so the total is often 9 to 11%.
- **Shopper note:** Louisiana has a yearly road usage fee for electric and hybrid vehicles that is not paid at purchase; amount not confirmed here.
- **Not confirmed:**
  - 5% state rate and its 2030 drop to 4.75% are from third-party pages citing the Department of Revenue, not an official page.
  - Local rate range and typical add-on (third-party).
  - Whether the dealer doc fee and destination charge are taxed.
  - Plate fee formula (0.1% a year, two-year term, $10,000 minimum value) is third-party only.
  - Electric/hybrid road usage fee amounts.
  - Web-search budget ran out before a second verification pass; items below were not re-checked.
- **Corrected after research:** Third research round (research-taxability.json): destination charge taxed.
- **Lease:** tax on each monthly payment, 5.0%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: not confirmed. State (5%) and parish sales tax is charged on each lease payment and on the down payment.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [OMV new title and registration](https://expresslane.la.gov/omv/vehicles/title-and-registration/new-title-registration); [OMV fee page](https://expresslane.la.gov/omv/vehicles/vehicle-registration-title-plate-fees); [doc fee cap 2026 (LMVC bulletin)](https://www.lmvc.la.gov/wp-content/uploads/2026/01/Bulletin-2026-001-Maximum-Documentary-Fee-for-2026-Calendar-Year.pdf); [doc fee statute](https://legis.la.gov/Legis/Law.aspx?d=106286); [state rate and parish rates (third party)](https://vehicletaxcalculator.com/louisiana-vehicle-sales-tax-by-parish-2026-guide/); [rate and trade-in (third party)](https://otdcheck.com/car-sales-tax/louisiana); [plate fee formula (third party)](https://carregistrationfee.com/states/louisiana.html)

## Maine (ME)  ·  confidence: medium

- **Tax:** Maine sales tax, 5.5%
- **Trade-in:** comes off the taxed amount. Trade-in must be the same category of vehicle (a trailer does not offset a car).
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $551, no legal limit on record. CarEdge average, October 2026 (205 quotes). No cap per one third-party source.
- **Government fees:**
  - Title application fee: $33. Vehicles 25 model years old and newer.
  - Registration fee: $35. Passenger car; figure from a third-party page.
  - Municipal excise tax: 2.4% of MSRP. Paid to your town before registering: MSRP (maker's list price, not what you paid) x 24 mills in year 1; then 17.5, 13.5, 10, 6.5 and 4 mills in years 2 to 6+.
- **Note:** The dealer collects the 5.5% tax on the purchase price net of trade-in.
- **Shopper note:** Maine's yearly excise tax goes to your town and is figured on the sticker MSRP, about 2.4% in the first year, so it is often the largest fee after sales tax.
- **Not confirmed:**
  - Registration fee: $35 from a third-party calculator, another cites $30; official BMV schedule not seen.
  - Whether the dealer doc fee and destination charge are taxed.
  - Doc fee cap/typical amount, municipal agent fees, plate fee, and whether any EV fee exists.
  - Trade-in rule details come from third-party pages.
  - Web-search budget ran out before a second verification pass; items below were not re-checked.
- **Corrected after research:** Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json). Third research round (research-taxability.json): dealer fee taxed. Round 4 (research-round4.json): destination charge taxed.
- **Lease:** tax up front on the total of the lease payments, 5.5%; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: no. 5.5% tax is figured on all the lease payments plus any cash down payment and trade-in equity, and is due when the lease begins.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [sales tax 5.5%, title fee, dealer purchase](https://www.maine.gov/sos/bmv/vehicles/register-a-passenger-vehicle); [excise tax mill rates](https://www.maine.gov/revenue/taxes/property-tax/excise-tax); [excise statute 36 MRSA 1482](https://legislature.maine.gov/legis/statutes/36/title36sec1482.pdf); [trade-in (third party)](https://www.salestaxhandbook.com/maine/sales-tax-vehicles); [registration fee $35 (third party)](https://vehicletaxcalculator.com/maine-vehicle-title-tax-and-license-calculator/)

## Maryland (MD)  ·  confidence: medium

- **Tax:** Maryland vehicle excise (titling) tax, 6.5%
- **Trade-in:** comes off the taxed amount. Trade-in allowance on a non-leased vehicle comes off the taxed price; dealer discounts also reduce it.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $800, legal limit $800. Dealer processing charge capped at $800 since July 1, 2024 (SB 362); taxable. Most dealers are believed to charge at or near the cap (not confirmed). A January 2026 MVA bulletin mentions an increase in dealer processing fees; no amount above $800 was found.
- **Government fees:**
  - Certificate of title fee: $200. Doubled from $100 on July 1, 2025 (HB 352).
  - Registration fee (Class A passenger): $251 (typical, $241 to $383). By shipping weight. MVA annual amounts effective Sept 1, 2025, including the $40/yr EMS surcharge: $120.50 up to 3,500 lb, $125.50 for 3,501-3,700 lb, $191.50 over 3,700 lb; figures here are two years of those. MVA announced final adjustments from July 1, 2026 that were not retrieved, so current amounts may be somewhat higher.
  - New tire fee and tire recycling fee: $24 (typical, $24 to $30). From Jan 1, 2026: $5.00 new tire fee plus $1.00 recycling fee per tire, including tires sold on a new vehicle (4 tires, 5 with a full spare).
  - Zero-emission vehicle surcharge [electric only]: $125. Since July 1, 2025, collected with registration (so $250 on a two-year registration).
  - Plug-in hybrid surcharge [hybrid only]: $100. Plug-in hybrids only; collected with registration.
- **Note:** Rate rose from 6% to 6.5% on July 1, 2025. Charged on the dealer-certified price including the dealer processing charge, less trade-in allowance; collected at titling (the dealer normally handles it).
- **Shopper note:** Maryland has no yearly property tax on cars, but the one-time 6.5% excise tax and $200 title fee are due at purchase.
- **Shopper note:** If you finance, a lien recording fee applies (reported as $40 by third-party sites).
- **Not confirmed:**
  - Registration amounts after the July 1, 2026 'final adjustments' were not retrieved; figures are the Sept 2025 MVA schedule, and one news report gives different two-year totals ($221/$241/$323).
  - Whether new-vehicle registration is always two years was not confirmed.
  - Whether the destination charge is in the taxed price (expected yes, as part of the certified price) was not confirmed.
  - Lien fee $40 is from third-party sites only.
  - Whether the dealer processing cap rose above $800 in 2026 (January 2026 MVA bulletin; Chapter 118 of 2026 effective Oct 1, 2026 touches the charge).
- **Corrected after research:** Third research round (research-taxability.json): destination charge taxed.
- **Lease:** tax up front on the car's full price, as if bought, 6.5%; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: yes. Maryland charges its 6.5% vehicle excise tax on the leased car's full value when it is titled, not on the payments.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [6.5% excise tax from July 1, 2025](https://mva.maryland.gov/title-registration/fees-payment-options/excise-tax); [taxable price: processing charge included, trade-in deducted](https://mva.maryland.gov/your-mva-guide/businesses/bulletins-businesses/taxable-price); [title fee $200, $40 surcharge, registration changes, $800 processing fee](https://mva.maryland.gov/your-mva-guide/businesses/bulletins-businesses/new-vehicle-registration-fees-and-term); [MVA fee listing (registration by weight)](https://mva.maryland.gov/fees-payment-options); [HB 352 fiscal note](https://mgaleg.maryland.gov/2025RS/fnotes/bil_0002/hb0352.pdf); [EV/PHEV surcharge](https://mva.maryland.gov/your-mva-guide/businesses/bulletins-businesses/annual-surcharge-certain-electric-vehicles-payment-schedule-vehicle-registration-fees-and-certain); [EV surcharge amounts](https://afdc.energy.gov/laws/13482); [tire fees from Jan 1, 2026](https://www.marylandcomptroller.gov/legal-library/tb-61-dec-19-2025.html); [processing charge statute](https://mgaleg.maryland.gov/2026RS/Statute_Web/gtr/15-311.1.pdf)

## Massachusetts (MA)  ·  confidence: medium

- **Tax:** Massachusetts motor vehicle sales tax, 6.25%
- **Trade-in:** comes off the taxed amount. Trade-in credit applies when buying from a dealer registered in Massachusetts.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $554, no legal limit on record. No legal cap. CarEdge average $554 (Sept 2026 sample); bill H.3690 to cap at $400 is still in committee.
- **Government fees:**
  - Title fee: $75
  - Registration fee (standard passenger plate): $60. Varies by plate type; $60 for two years is the standard passenger figure reported by third-party guides.
  - Safety and emissions inspection: $35. Required within 7 days of registration; paid to the inspection station, not at the dealer.
- **Note:** 6.25% of the price after trade-in. Separately stated dealer document and title preparation fees are taxed (DOR Directive 14-1).
- **Shopper note:** Massachusetts cities and towns bill a yearly motor vehicle excise (commonly stated as $25 per $1,000 of valuation); it is billed after registration and is not part of the purchase.
- **Not confirmed:**
  - $60 two-year registration and $35 inspection come from third-party sites; the official RMV schedule could not be opened.
  - Whether the destination charge is taxed (expected yes as part of the sales price) was not confirmed.
  - Plate fee and any electric-vehicle fee were not confirmed (none found).
  - Annual excise rate of $25 per $1,000 was not checked against a source in this session.
- **Corrected after research:** Third research round (research-taxability.json): destination charge taxed.
- **Lease:** tax on each monthly payment, 6.25%; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: yes. 6.25% sales tax is charged on each lease payment and on a cash down payment.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [6.25% rate and dealer sales](https://www.mass.gov/guides/motor-vehicle-and-trailer-sales-and-use-tax); [doc/title prep fees taxable](https://www.mass.gov/directive/directive-14-1-document-and-title-preparation-fees-charged-by-motor-vehicle-dealers); [trade-in deduction](https://www.mass.gov/directive/directive-02-4-calculation-of-trade-in-allowance-on-purchase-of-a-motor-vehicle); [title fee $75, registration varies by plate](https://www.mass.gov/how-to/apply-for-a-registration-and-title-for-a-vehicle-purchased-from-a-dealer); [RMV schedule of fees (not opened)](https://www.mass.gov/doc/rmv-schedule-of-fees/download); [$60 two-year registration (third-party)](https://carregistrationfee.com/states/massachusetts.html); [doc fee average (third-party)](https://caredge.com/reports/states/massachusetts); [doc fee bill](https://malegislature.gov/Bills/194/H3690)

## Michigan (MI)  ·  confidence: medium

- **Tax:** Michigan sales tax, 6.0%
- **Trade-in:** comes off up to $12,000. Trade-in credit limited to $12,000 of trade-in value in 2026; rises to $13,000 in 2027, $14,000 in 2028, unlimited from 2029.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $280, legal limit $280. Capped at the lesser of $280 or 5% of the cash price (DIFS Bulletin 2025-03-CF; adjusted every two years, so a new figure may apply in 2027). Most dealers are believed to charge the maximum (not confirmed).
- **Government fees:**
  - Title fee: $15
  - Registration (license plate) fee: $238 (typical, $150 to $420). Based on the MSRP when first titled: third-party calculators show about $178 at $30,000 and about $210 at $35,000, i.e. roughly $6 more per $1,000 of MSRP (about 0.6%). The typical figure assumes a $40,000 MSRP. The Secretary of State makes the final calculation.
  - License plate fee: $5. New standard plate; third-party figure.
  - Electric vehicle fee [electric only]: $267. 2026 amount for passenger EVs, up from $160 in 2025 (tied to the fuel tax under 2025 PA 17-20); added to regular registration.
  - Plug-in hybrid fee [hybrid only]: $113. Plug-in hybrids only; 2026 amount, up from $60.
- **Note:** 6% on the price less the capped trade-in credit.
- **Shopper note:** Michigan limits how much of your trade-in reduces sales tax: $12,000 in 2026, $13,000 in 2027.
- **Shopper note:** Yearly plate renewal stays tied to the original MSRP, so pricier cars cost more to register every year.
- **Not confirmed:**
  - The official registration fee table (MCL 257.801) was not retrieved; amounts are inferred from two third-party data points.
  - EV $267 / PHEV $113 are third-party figures attributed to the Secretary of State; an earlier news report said $260/$110.
  - Whether the dealer documentary fee and destination charge are taxed (both expected yes) was not confirmed.
  - 6% rate and absence of local tax are well known but were only seen in third-party results this session.
  - Whether first registration is prorated to the owner's birthday was not confirmed.
  - SB 997/998 (2026) would amend the trade-in credit; status not checked.
  - $5 plate fee is third-party only.
- **Corrected after research:** Third research round (research-taxability.json): dealer fee taxed, destination charge taxed.
- **Lease:** tax on each monthly payment, 6.0%; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: no. 6% use tax is charged on each lease payment (the lessor may instead pay 6% up front at titling); trade-ins never reduce tax on a lease.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [trade-in credit bulletin RAB 2026-11](https://www.michigan.gov/taxes/rep-legal/rab/2026-revenue-administrative-bulletins/revenue-administrative-bulletin-2026-11); [trade-in caps by year (summary of RAB 2026-11)](https://sales.tax/sales-tax-updates/michigan-rab-2026-11-trade-in-sales-tax-credit/); [trade-in $1,000 yearly step rule](https://www.law.cornell.edu/regulations/michigan/Mich-Admin-Code-R-205-15); [title fee $15; registration by MSRP](https://www.michigan.gov/sos/all-services/title-transfer-and-vehicle-registration); [doc fee cap $280](https://www.michigan.gov/difs/-/media/Project/Websites/difs/Bulletins/2025/Bulletin_2025-03-CF.pdf); [EV fee increase 2026](https://www.usnews.com/news/best-states/michigan/articles/2026-01-08/michigan-ev-fees-spike-under-road-funding-deal-now-nations-highest); [registration estimates and EV $267/$113 (third-party)](https://michiganporch.com/vehicle-registration/); [registration estimate (third-party)](https://www.tagcostcalculator.com/state/michigan-vehicle-registration-fees-calculator)

## Minnesota (MN)  ·  confidence: medium

- **Tax:** Minnesota motor vehicle sales tax, 6.875%
- **Trade-in:** comes off the taxed amount. Only a registered or previously registered motor vehicle counts as a trade-in.
- **Dealer fee taxed:** NOT CONFIRMED (left untaxed)  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $350, legal limit $350. Maximum is the lesser of $350 or 10% of the sale value for sales on or after July 1, 2025 (Minn. Stat. 168.27 subd. 31; amount seen in the 2023 bill text). Most dealers are believed to charge the maximum (not confirmed).
- **Government fees:**
  - Registration tax: 1.575% of MSRP + $10. $10 plus 1.575% of the manufacturer's suggested retail price (destination charge not included) in the first year; the percentage base steps down as the vehicle ages (Minn. Stat. 168.013 subd. 1a). May be prorated to the registration month.
  - Title fee: $8.25
  - Filing fee: $12. Due with each title transaction (a 2023 chart showed $11).
  - Technology surcharge: $2.25. Third-party figure.
  - Transfer tax, public safety vehicle fee and plate fee: not included. DVS also charges a transfer tax, a public safety vehicle fee and a plate fee at titling; amounts were not confirmed (together roughly $30).
  - County wheelage tax: $20 (typical, $0 to $20). Many counties add $10 or $20 a year, collected with registration.
  - Electric vehicle surcharge [electric only]: 0.5% of MSRP. Since Jan 1, 2026: 0.5% of MSRP, minimum $150 (minimum drops to $100 for periods starting July 1, 2027). Replaced the old flat $75.
  - Plug-in hybrid surcharge [hybrid only]: 0.25% of MSRP. Plug-in hybrids only, since Jan 1, 2026: 0.25% of MSRP, minimum $75 (minimum $50 from July 1, 2027).
- **Note:** 6.875% (since July 1, 2023) on the price less rebates and trade-in allowance; dealer preparation charges are taxable.
- **Shopper note:** Minnesota's yearly registration ('tabs') is a tax on the car's MSRP, so it is highest when the car is new and falls as it ages.
- **Shopper note:** Electric and plug-in hybrid surcharges changed to a percent of MSRP on Jan 1, 2026; the minimums drop on July 1, 2027.
- **Not confirmed:**
  - Whether the dealer documentary fee and destination charge are subject to motor vehicle sales tax (expected yes) was not confirmed.
  - Transfer tax, public safety vehicle fee and plate fee amounts were not confirmed.
  - $350 documentary fee cap is from the 2023 bill text; enacted statute text was not retrieved.
  - EV surcharge percent-of-MSRP formula is from third-party sites; House Research confirms the $150/$75 and later $100/$50 amounts. Pending bill HF 3430 would change it; status unknown.
  - HF 4208 (2026) would amend the registration tax for periods from Jan 1, 2027; status unknown.
  - Some third-party sites still quote a 1.25% registration rate; the Revisor statute text says 1.575% for vehicles first registered after Nov 16, 2020.
  - Technology surcharge reported as $2.25 or $2 by third parties.
- **Corrected after research:** The surcharges have minimums (research note). Third research round (research-taxability.json): dealer fee taxed. Round 4 (research-round4.json): destination charge taxed. Two readings of the state guide disagree on the dealer fee, so it is back to not confirmed (left untaxed).
- **Lease:** tax up front on the total of the lease payments, 6.875%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: yes. Tax is charged up front on the total lease price; cash down payments do not reduce it, and local sales taxes can apply where the car is kept.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [6.875% rate and trade-in rule](https://dps.mn.gov/divisions/dvs/vehicle/vehicle-fees/vehicle-sales-tax); [taxable price formula](https://www.revenue.state.mn.us/guide/motor-vehicle-sales); [registration tax statute 168.013](https://www.revisor.mn.gov/statutes/cite/168.013); [title and filing fees](https://dps.mn.gov/divisions/dvs/vehicle/vehicle-fees); [EV surcharge amounts by period (House Research)](https://www.house.mn.gov/comm/docs/l2H7A9107UqVydN3M1GRPQ.pdf); [EV surcharge percent of MSRP (third-party)](https://evfees.com/minnesota-ev-fee-calculator/); [documentary fee schedule (bill text)](https://www.revisor.mn.gov/bills/93/2023/0/HF/1513/versions/latest); [fee breakdown incl. technology surcharge (third-party)](https://carregistrationfee.com/states/minnesota.html)

## Mississippi (MS)  ·  confidence: medium

- **Tax:** Mississippi sales tax on motor vehicles, 5.0%
- **Trade-in:** comes off the taxed amount. Tax applies to the difference between the price and the trade-in allowance.
- **Dealer fee taxed:** NOT CONFIRMED (left untaxed)  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $425, legal limit $425. Mississippi Motor Vehicle Commission Regulation 8 is reported (dealer association publication) to cap the documentary/service fee at $425; some consumer guides say there is no cap.
- **Government fees:**
  - Title fee: $9
  - Registration fee: $14. First registration $14; renewals $12.75.
  - Road and bridge privilege tax: $15. Passenger vehicles.
  - Ad valorem (tag) tax: not included. County property tax paid with the tag: assessed value is 30% of MSRP (depreciated yearly) times the local millage rate, less a legislative tag credit. Usually the largest part of the tag cost on a new car, often several hundred dollars; varies by county and city.
  - Electric vehicle tax [electric only]: $150 (typical). $150 base set in 2018 and indexed to inflation, so the current amount is higher; exact 2026 figure not confirmed.
  - Hybrid vehicle tax [hybrid only]: $75 (typical). $75 base, indexed to inflation; exact 2026 figure not confirmed.
- **Note:** 5% of the net price after dealer discounts and trade-in (cars and light trucks 10,000 lb or less).
- **Shopper note:** Your first tag includes county ad valorem (property) tax based on the car's MSRP and where you live; it is not in this estimate and can add several hundred dollars.
- **Not confirmed:**
  - Current inflation-indexed EV and hybrid tax amounts for 2026; also whether 2026 HB 1290 (repeal) passed (appears dead).
  - $425 doc fee cap: Regulation 8 text not read; sources conflict.
  - Whether the documentary fee and destination charge are taxed was not confirmed.
  - $14 registration and $15 privilege tax are from third-party sites.
  - Absence of local tax on vehicle sales not explicitly confirmed.
  - Ad valorem amount cannot be estimated without county millage.
- **Corrected after research:** Round 4 (research-round4.json): destination charge taxed.
- **Lease:** tax on each monthly payment, 5.0%; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: not confirmed. 5% tax is charged on each lease payment and on the down payment.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [5% rate, title fee, FAQ](https://www.dor.ms.gov/motor-vehicle/motor-vehicle-frequently-asked-questions); [trade-in rule](https://regulations.justia.com/states/mississippi/title-35/part-4/subpart-11/chapter-02/section-35-4-11-02-100/section-35-4-11-02-103); [registration, privilege tax, ad valorem (third-party)](https://platealmanac.com/mississippi/); [EV/hybrid tax](https://afdc.energy.gov/laws/12141); [EV fee by state chart](https://www.lrl.mn.gov/archive/minutes/senate/2025/fintrans/20250326/fintrans_20250326_SF2092-EV-Fees-by-State.pdf); [Regulation 8 doc fee](https://www.mmvc.ms.gov/sites/mmvc/files/rules/Regulation8.pdf); [Regulation 8 $425 maximum (dealer association)](https://mississippi-auto-dealer.thenewslinkgroup.org/regulation-8-a-guide-for-mississippi-franchised-automobile-dealers/)

## Missouri (MO)  ·  confidence: low

- **Tax:** Missouri state and local motor vehicle sales tax, 4.225%
- **Trade-in:** comes off the taxed amount. Trade-in allowance comes off the taxed price; a vehicle you sell yourself within 180 days can also be credited (RSMo 144.025).
- **Dealer fee taxed:** yes  ·  **Destination taxed:** NOT CONFIRMED (taxed)
- **Local tax:** yes; typical 4.0%, range 0% to 6.5%.  The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $620.79, legal limit $620.79. Dealer administrative fee maximum is $620.79 for 2026 (12 CSR 10-26.231; $604.47 in 2025), adjusted yearly for inflation. Many dealers are believed to charge at or near the maximum (not confirmed).
- **Government fees:**
  - Title fee: $8.50. A separate license-office processing fee is added; amount not confirmed.
  - Registration fee: $33 (typical, $18.25 to $51.25). By taxable horsepower for passenger vehicles; two-year registration is available. A per-year processing fee is added (amount not confirmed).
  - Alternative fuel decal (electric) [electric only]: $159. $150 a year for 2026 plus a $9 processing fee. A plug-in hybrid pays $75 plus $9 instead.
- **Note:** The buyer normally pays the tax at a license office when titling the car, not at the dealership. The Department of Revenue plans to move collection to dealers once its new system's Phase 2 is live (estimated late 2026 or early 2027).
- **Shopper note:** In Missouri you usually pay sales tax yourself at the license office when you title the car, so it may not appear on the dealer's paperwork.
- **Shopper note:** Counties also bill yearly personal property tax on vehicles; it is not part of the purchase.
- **Not confirmed:**
  - State rate, local range, title and registration fees come from third-party guides; no dor.mo.gov page was retrieved for them.
  - Local add-on range (0-6.5% vs 0-5.875%) and the ~4% typical figure are third-party and conflict.
  - Title and registration processing fee amounts not confirmed.
  - Whether the dealer administrative fee and destination charge are taxed was not confirmed.
  - Alternative fuel decal amount for 2026 not confirmed.
  - Date dealers begin collecting the tax at sale (Phase 2, late 2026 or early 2027) not confirmed.
  - Yearly county personal property tax note was not checked against a source this session.
- **Corrected after research:** Third research round (research-taxability.json): dealer fee taxed. Round 3 (research-round3.json): electric decal $150 plus $9 processing, from the state fee chart.
- **Lease:** tax on each monthly payment, 4.225%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: not confirmed. Most lessors collect state and local tax on the down payment and each lease payment; a leasing company may instead elect to pay tax on the vehicle when it titles it.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [2026 maximum dealer administrative fee](https://dor.mo.gov/resources/official-final-rules/documents/12_CSR_10-26_231_Maximum_Dealer_Administrative_Fee.pdf); [administrative fee statute](https://revisor.mo.gov/main/OneSection.aspx?section=301.558); [state rate, local range, title fee (third-party)](https://carworthit.com/car-sales-tax-calculator/missouri); [local rate by home address, 180-day rule (third-party)](https://sumcompass.com/guides/missouri-vehicle-sales-tax/); [registration by taxable horsepower (third-party)](https://platealmanac.com/missouri/); [tax paid at license office; planned dealer collection (third-party)](https://stateslaws.com/do-you-pay-sales-tax-at-the-dealership-or-dmv-in-missouri/)

## Montana (MT)  ·  confidence: medium

- **Tax:** Montana sales tax, 0%
- **Trade-in:** does not reduce the tax. No purchase tax, so a trade-in has no tax effect.
- **Dealer fee taxed:** no  ·  **Destination taxed:** no
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $341, no legal limit on record. CarEdge average, July 2026; other CarEdge pages show $299 to $360 on small samples. Cap not confirmed either way.
- **Government fees:**
  - Registration fee (light vehicle, 0-4 years old): $217. $217 for vehicles 4 years old or less, $87 for 5-10 years, $28 for 11 years and older (Yellowstone County treasurer schedule).
  - County option tax: 0.5% of MSRP. Set by each county, up to 0.7% of the vehicle's depreciated value based on MSRP; Yellowstone and Missoula counties charge 0.5%. A few counties charge none (in 2021: Big Horn, Deer Lodge, Flathead, Granite, Phillips, Richland). 0.5% of full MSRP is an upper estimate for a new car: the state's depreciation table may value a new vehicle a little below MSRP.
  - Montana Highway Patrol salary and retention fee: $10. MCA 61-3-321(19), per Yellowstone County schedule.
  - Title fee: $12. $12 for a light vehicle under MCA 61-3-203(1)(b) per the Yellowstone County schedule. The statute text found says the fee drops to $7 beginning July 1, 2026; which amount is charged today was not confirmed.
  - New license plate fee: $12. Yellowstone County schedule lists a $12 new-issue plate fee; a third-party site says $10.30.
  - Luxury vehicle fee (MSRP over $150,000): not included. $825 a year, on top of registration, for a light vehicle 10 years old or less with MSRP over $150,000. Not charged on other vehicles. A 2025 bill (SB 324) proposed raising the threshold to $200,000; passage not confirmed.
  - Electric vehicle fee [electric only]: $130 (typical, $130 to $190). MCA 61-3-572: $130 for class 1 vehicles, $190 for class 2 (heavier light trucks). Scheduled to fall 30% for private residents from July 1, 2028.
  - Plug-in hybrid fee [hybrid only]: $70 (typical, $70 to $100). Plug-in hybrids only: $70 class 1, $100 class 2 (third-party copy of MCA 61-3-572(2)).
- **Note:** Nothing is charged on the purchase price. The cost is in registration: a flat fee by vehicle age plus a county option tax on depreciated MSRP.
- **Shopper note:** Montana charges no sales tax on a vehicle. Expect about $217 registration plus a county option tax of roughly 0.5% of MSRP in most counties, every year while the car is under 5 years old.
- **Shopper note:** Vehicles with an MSRP above $150,000 pay an extra $825 luxury fee each year for their first 10 years.
- **Not confirmed:**
  - Title fee today: $12, or $7 after the July 1, 2026 date in the statute text found.
  - New plate fee: $12 (county schedule) vs $10.30 (third-party).
  - Depreciation percentage applied to MSRP for a brand-new vehicle in the county option tax.
  - Current list of counties with no county option tax (list is from 2021).
  - Whether the luxury fee threshold is still $150,000 (SB 324 of 2025 proposed $200,000).
  - Dealer doc fee: no cap and typical amount come from a third-party site only.
  - Optional permanent registration applies only to vehicles 11 years or older, so not relevant to a new car (not rechecked).
- **Corrected after research:** Shorter label for the row. Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json).
- **Lease:** no tax on a lease, 0%; local tax added: no; down payment taxed: no; trade-in lowers lease tax: not confirmed. Montana has no sales tax, so a lease is not taxed; registration fees (including a luxury fee on expensive vehicles) still apply.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [registration by age, luxury fee, MHP fee, title and plate fees, county option tax 0.5%](https://www.yellowstonecountymt.gov/Treasurer/MotorV/schedules.asp); [county option tax 0.5% in Missoula County](https://www.missoulacounty.gov/departments/clerk-treasurer/motor-vehicles/motor-vehicle-questions/); [county option tax cap 0.7%, counties without it (2021)](https://archive.legmt.gov/content/publications/fiscal/2023-Interim/Aug-2021/Vehicle-Fee-Brochure.pdf); [title fee statute and July 1, 2026 change](https://archive.legmt.gov/bills/MCA/title_0610/chapter_0030/part_0020/section_0030/0610-0030-0020-0030.html); [EV fee](https://archive.legmt.gov/bills/MCA/title_0610/chapter_0030/part_0050/section_0720/0610-0030-0050-0720.html); [EV fee 2026 confirmation](https://archive.legmt.gov/content/Committees/Interim/2025-2026/TIC/March_13_2026/Alt_fuels_TIC.pdf); [EV fee 30% cut in 2028](https://afdc.energy.gov/laws/13251); [luxury fee statute amendment (2023 HB 764)](https://leg.mt.gov/bills/2023/HB0799/HB0764_3.pdf); [doc fee (third-party)](https://otdcheck.com/guides/montana-dealer-fees)

## Nebraska (NE)  ·  confidence: medium

- **Tax:** Nebraska sales tax on motor vehicles, 5.5%
- **Trade-in:** comes off the taxed amount. Tax is computed on the sales price less the trade-in allowance (Neb. Rev. Stat. 77-2703).
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** yes; typical 1.5%, range 0% to 2.5%.  The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $330, no legal limit on record. CarEdge average, August 2026 (173 quotes, 43 dealers); undated page shows $372. Cap not confirmed either way.
- **Government fees:**
  - Motor vehicle tax: $700 (typical, $25 to $1,900). A yearly tax set by a statutory table on the original MSRP (Neb. Rev. Stat. 60-3,187), paid in full in year one and stepped down with age (90% in year two, 80% in year three). Roughly $20 per $1,000 of MSRP: about $500 near $30,000 and $1,860 at $98,000-$99,999. $700 is an estimate for an MSRP near $40,000; the full current table was not read.
  - Motor vehicle fee: $20 (typical, $5 to $30). By value when new (Neb. Rev. Stat. 60-3,190): $5 under $20,000; the higher tiers ($20 and $30) are from memory and not confirmed. Full fee for years 1-5.
  - Registration fee: $15. Passenger and leased vehicles.
  - Registration add-ons (county general fund, recreation road, DMV cash fund, emergency medical): $5.50. $1.50 + $1.50 + $2.00 + $0.50.
  - License plates: $6.60. $3.30 per plate, two plates (third-party figure).
  - Title fee: $10
  - Lien notation fee: $7. Only when the vehicle is financed.
  - Alternative fuel fee (electric) [electric only]: $150. Confirmed unchanged by LB207 (signed February 9, 2026).
  - Alternative fuel fee (plug-in hybrid) [hybrid only]: $75. Plug-in hybrids only.
- **Note:** The dealer does not collect the tax. It gives the buyer Form 6 and the buyer pays state and local tax to the county treasurer when registering, within 30 days.
- **Shopper note:** In Nebraska you pay the sales tax yourself at the county treasurer when you register, not at the dealer.
- **Shopper note:** On top of sales tax, registration includes a motor vehicle tax based on MSRP (several hundred dollars on a new car) that recurs every year and shrinks as the car ages.
- **Not confirmed:**
  - Whether the dealer doc fee and destination charge are in the taxed sales price (very likely yes, but no state source found).
  - Exact current motor vehicle tax table by MSRP bracket; amounts given are approximations.
  - Motor vehicle fee tiers above $20,000.
  - Plate fee of $3.30 per plate and the small add-on fees come from third-party pages.
  - Typical local sales tax rate (1.5%) and whether 2.5% is still the maximum in 2026.
  - LB1260 (2026) would change the motor vehicle tax distribution; passage not confirmed.
  - Dealer doc fee typical amount.
- **Corrected after research:** Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json). Third research round (research-taxability.json): dealer fee taxed, destination charge taxed.
- **Lease:** tax on each monthly payment, 5.5%; local tax added: yes; down payment taxed: not confirmed; trade-in lowers lease tax: not confirmed. State and local sales tax is collected on each lease payment unless the lessor has elected (Form 15) to pay tax on the vehicle's cost up front for leases of a year or more.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [state rate 5.5%, local up to 2.5%](https://dmv.nebraska.gov/sites/default/files/doc/data/MV-Revenue/2025_MV_Taxes%26Fees.pdf); [trade-in rule](https://nebraskalegislature.gov/laws/statutes.php?statute=77-2703); [Form 6, tax paid to county treasurer](https://law.cornell.edu/regulations/nebraska/316-Neb-Admin-Code-ch-1-SS-020); [motor vehicle tax](https://www.nebraskalegislature.gov/laws/statutes.php?statute=60-3%2C187); [motor vehicle fee](https://www.nebraskalegislature.gov/laws/statutes.php?statute=60-3%2C190); [base tax example ($30,000 MSRP)](https://regulations.justia.com/states/nebraska/motor-vehicles-department-of/title-252/chapter-2/section-252-2-005); [registration fee and add-ons (third-party)](https://www.dmv.org/ne-nebraska/car-registration.php); [emergency medical 50 cents](https://nebraskalegislature.gov/laws/statutes.php?statute=60-3%2C156); [title fee](https://dmv.nebraska.gov/node/432); [alternative fuel fee, LB207](https://www.nebraskalegislature.gov/FloorDocs/109/PDF/FN/LB207_20260114-100716.pdf); [doc fee (third-party)](https://salestaxhandbook.com/nebraska/sales-tax-vehicles)

## Nevada (NV)  ·  confidence: medium

- **Tax:** Nevada sales tax, 6.85%
- **Trade-in:** comes off the taxed amount. Department of Taxation dealer packet treats the trade-in allowance as a deduction; an old regulation (NAC 374.005) reads the other way.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** yes; typical 1.525%, range 0% to 1.525%.  The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $499, no legal limit on record. Sources conflict on a cap: one guide says $499 maximum, another says no cap; no statute found. CarEdge reports a $578 average from dealer quotes.
- **Government fees:**
  - Governmental services tax: 1.33% of MSRP. 4 cents per $1 of DMV valuation. Valuation is 35% of original MSRP, less 5% in the first year: MSRP x 0.35 x 0.95 x 0.04 = 1.33% of MSRP. The 35% and 5% figures come from a third-party description of NRS 371; the 4-cent rate is from the DMV.
  - Supplemental governmental services tax (Clark and Churchill counties): not included. 1 cent per $1 of the same valuation, about 0.33% of MSRP on a new car, in Clark and Churchill counties only.
  - Registration fee: $33
  - Title fee: $28.25. First Nevada title.
  - License plates and small fees: $8 (typical, $2 to $9). Sources conflict: $1 prison industry fee and $1 technology fee per some, $8.50 for plates plus prison fee per another.
- **Note:** Sales tax applies to dealer sales, at the rate of the county where the buyer lives and registers (county basis not rechecked).
- **Shopper note:** Nevada sales tax depends on your county: 8.375% in Clark County (Las Vegas) and 8.265% in Washoe (Reno).
- **Shopper note:** Registration includes a governmental services tax of about 1.33% of MSRP in year one (about 1.66% in Clark and Churchill), charged again each year on a falling value.
- **Not confirmed:**
  - Whether Nevada caps the dealer doc fee (one site says $499, another says no cap).
  - Whether the destination charge is taxed (likely yes; no source found).
  - Statewide EV registration fee: two sources say none, two say $100 a year. Left out.
  - Plate, prison industry and technology fee amounts.
  - GST valuation of 35% of MSRP and 5% first-year depreciation are from a third-party page.
  - County rate table for 2026 comes from third-party pages.
- **Corrected after research:** Third research round (research-taxability.json): destination charge taxed.
- **Lease:** tax on each monthly payment, 6.85%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: not confirmed. Sales tax at the county rate is charged on each lease payment and on the cap cost reduction.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [registration fee, GST 4 cents, supplemental GST counties](https://dmv.nv.gov/regfees.htm); [title fee $28.25, dealer sales](https://dmv.nv.gov/regdealer.htm); [doc fees taxable](https://tax.nv.gov/wp-content/uploads/2024/03/Automotive.pdf); [trade-in allowance treatment](https://tax.nv.gov/wp-content/uploads/2025/09/Motor-Vehicle-and-Vessel-Dealers-Packet.pdf); [conflicting old trade-in regulation](https://www.leg.state.nv.us/Division/Legal/LawLibrary/NAC/NAC-374.html); [supplemental GST statute](https://nevada.public.law/statutes/nrs_371.043); [county combined rates (third-party)](https://www.carwhere.com/articles/out-the-door-price-calculator/nv); [county rates (third-party)](https://stripe.com/ae/resources/more/nevada-sales-tax-rate); [GST valuation 35% and depreciation (third-party)](https://vehicletaxcalculator.com/nevada-car-loan-calculator/); [doc fee average](https://caredge.com/fees/in/nevada); [doc fee cap claim](https://otdcheck.com/guides/nevada-dealer-fees)

## New Hampshire (NH)  ·  confidence: medium

- **Tax:** New Hampshire sales tax, 0%
- **Trade-in:** does not reduce the tax. No purchase tax, so a trade-in has no tax effect.
- **Dealer fee taxed:** no  ·  **Destination taxed:** no
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $613, no legal limit on record. CarEdge average, November 2026 (463 quotes, 116 dealers). Cap not confirmed either way.
- **Government fees:**
  - Town/city registration permit fee: 1.8% of MSRP. RSA 261:153: 18 mills ($18 per $1,000) of the manufacturer's list price for a current model year vehicle, then 15, 12, 9, 6 and 3 mills as it ages. List price is rounded to the nearest $100 and the fee to the nearest dollar.
  - State registration fee: $46 (typical, $33 to $61). By weight. State fees rose about 10% on January 1, 2026 (one town notice shows the 5,001-8,000 lb base fee going from $36 to $39.60). Before the increase the totals were $31.20 up to 3,000 lb, $43.20 for 3,001-5,000 lb and $55.20 for 5,001-8,000 lb; the 2026 totals shown are estimates.
  - Title fee: $35. Raised from $25 on January 1, 2026 (town notices).
  - License plate fee: $8. First-time plates; third-party figure, and may have changed with the 2026 increases.
  - Town clerk / municipal agent fees: not included. A few dollars per registration; municipal agent fees rose on January 1, 2026 and the new amount was not found.
  - Electric vehicle fee [electric only]: $100. RSA 261:141-c per the federal AFDC summary. From January 1, 2027 a signed 2026 law (HB 1594, ch. 235) makes it weight-based: $50 for 1,001-3,000 lb and $100 for 3,001-8,000 lb. Whether the fee is already collected in 2026 was not confirmed.
  - Plug-in hybrid fee [hybrid only]: $50. Plug-in hybrids only; unchanged in 2027.
- **Note:** Nothing is charged on the purchase price. The main cost is the town or city permit fee, based on the manufacturer's list price.
- **Shopper note:** New Hampshire has no sales tax, but the first-year town permit fee is 1.8% of list price (about $720 on a $40,000 car) and is charged every year at a falling rate.
- **Shopper note:** State DMV fees went up on January 1, 2026.
- **Not confirmed:**
  - Exact 2026 state registration fee for each weight class.
  - Plate fee ($8) and municipal agent/clerk fee after the 2026 increases.
  - Whether the $100 EV / $50 plug-in hybrid fee is collected in 2026 or only starts January 1, 2027.
  - Dealer doc fee cap and typical amount (not researched).
  - Status of the annual safety inspection requirement in 2026 (not researched).
- **Corrected after research:** Shorter label for the row. Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json).
- **Lease:** no tax on a lease, 0%; local tax added: no; down payment taxed: no; trade-in lowers lease tax: not confirmed. New Hampshire has no sales tax, so a lease is not taxed; title and town/state registration fees still apply.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [permit fee statute](https://gc.nh.gov/rsa/html/XXI/261/261-153.htm); [permit fee mill rates by model year](https://www.fremont.nh.gov/node/1573); [state registration fee statute](https://www.gc.nh.gov/rsa/html/XXI/261/261-141.htm); [2026 fee increases, title $35](https://townoffreedomnh.gov/wp-content/uploads/2025/12/2026-DMV-Rate-Changes.pdf); [2026 registration increases by weight](https://hanovernh.org/DocumentCenter/View/8577/Jan2026-Increase-in-State-MV-Fees); [2026 fee increases overview](https://nhfpi.org/blog/2026fees/); [EV and plug-in hybrid fee](https://afdc.energy.gov/laws/13348); [EV fee statute](https://gc.nh.gov/rsa/html/XXI/261/261-141-c.htm); [HB 1594 (2026) weight-based EV fee](https://gc.nh.gov/bill_status/billinfo.aspx?id=2150); [HB 1479 (2026) permit fee repeal failed](https://www.citizenscount.org/bills/hb-1479-2026); [plate fee (third-party)](https://carregistrationfee.com/states/new-hampshire.html)

## New Jersey (NJ)  ·  confidence: medium

- **Tax:** New Jersey sales tax, 6.625%
  - plus Luxury and fuel-inefficient vehicle surcharge: 0.4% over $45,000. One-time 0.4% on a new passenger car priced $45,000 or more, or rated under 19 mpg. The $45,000 test uses the price BEFORE trade-in and rebates. Zero-emission vehicles and vehicles rated 40 mpg or more are exempt.
- **Trade-in:** comes off the taxed amount. Tax is on the price less a traded-in motor vehicle (N.J.A.C. 18:24-7.4); a 2026 budget proposal to end the credit was not adopted.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $715, no legal limit on record. CarEdge average (pages show $712 to $718, 2026). No legal cap.
- **Government fees:**
  - Title fee: $60. $85 when the vehicle is financed (one lien recorded).
  - Registration fee: $336 (typical, $236 to $336). New vehicles get a 4-year registration. Yearly amount by weight for a vehicle within two model years: $59 (3,500 lb or less) or $84 (over 3,500 lb), per third-party tables; 4-year totals here are those times four. Use the MVC fee calculator for the exact figure.
  - Tire fee: $7.50. $1.50 per tire including the spare ($7.50 for five tires; $6 with no spare). Not subject to sales tax.
  - Electric vehicle fee [electric only]: $1,130. Zero-emission vehicles pay an annual fee on top of registration: $250 from July 1, 2024, rising $10 a year for four years ($270 for the year starting July 1, 2026). Four years are collected up front on a new vehicle; $1,130 = 270+280+290+290 is our arithmetic from the MVC schedule (MVC's own example for July 2024-June 2025 registrations is $1,060).
- **Note:** Electric (zero-emission) vehicles pay the full 6.625% since July 1, 2025; the exemption was repealed (3.3125% applied October 1, 2024 to June 30, 2025).
- **Shopper note:** A new car priced $45,000 or more (before trade-in), or rated under 19 mpg, pays an extra one-time 0.4% fee; electric vehicles are exempt from it.
- **Shopper note:** Electric vehicles now pay full sales tax plus four years of the annual EV fee up front.
- **Not confirmed:**
  - Registration amounts ($59 / $84 a year by weight for newer vehicles) come from third-party tables; the official MVC table could not be read. Whether the 4-year total is exactly 4x the first-year rate is not confirmed.
  - EV fee 4-year prepayment of $1,130 for a December 2026 purchase is computed from the MVC schedule, not quoted by MVC.
  - Whether the destination charge is in the taxed price: not addressed by sources found.
  - Whether the 0.4% surcharge base is the full price before or after trade-in (the $45,000 threshold test is before trade-in; the base was not stated).
  - Assembly Bill 923 (2026) would change the surcharge price threshold; only its introduction was found.
  - Tire fee on a new zero-emission vehicle: the Division's notice exempted qualified ZEVs when they were sales-tax exempt; current treatment not confirmed.
  - An NJ CAR article says documentary fees are exempt in an EV-sale context, conflicting with the Division of Taxation guide; the Division's position was used.
- **Corrected after research:** Zero-emission vehicles are exempt from the surcharge (research note). The $45,000 test is on the price before trade-in (second research round). Third research round (research-taxability.json): destination charge taxed.
- **Lease:** tax up front on the total of the lease payments, 6.625%; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: yes. On leases longer than six months the 6.625% tax is due up front, on either the total of the lease payments or the vehicle's original purchase price (lessor's choice).  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [ZEV sales tax phase-out schedule](https://www.nj.gov/treasury/taxation/zevnotice.shtml); [luxury and fuel-inefficient surcharge](https://www.nj.gov/mvc/business/lfis.htm); [surcharge: price before trade-in, ZEV and 40 mpg exemptions](https://afdc.energy.gov/laws/11061); [surcharge, Division of Taxation](https://www.nj.gov/treasury/taxation/luxury.shtml); [trade-in rule](https://regulations.justia.com/states/new-jersey/title-18/chapter-24/subchapter-7/section-18-24-7-4); [documentary fees taxable (consumer automotive tax guide)](https://nj.gov/treasury/taxation/documents/pdf/guides/New-Jersey-Consumer-Automotive-Tax-Guide.pdf); [dealer notice on documentary fees](https://www.nj.gov/treasury/taxation/pdf/Noticemotorvehicledealerships.pdf); [title fee $60 / $85, registration fees](https://www.nj.gov/mvc/vehicles/regfees.htm); [4-year registration and ZEV fee](https://www.nj.gov/mvc/regfee/ev/); [registration amounts by weight (third-party)](https://carregistrationfee.com/states/new-jersey.html); [tire fee $1.50 per tire](https://www.nj.gov/treasury/taxation/pdf/mvtirenotice.pdf); [doc fee average](https://caredge.com/reports/states/new-jersey)

## New Mexico (NM)  ·  confidence: medium

- **Tax:** New Mexico motor vehicle excise tax, 4.0%
- **Trade-in:** comes off the taxed amount. Price paid is reduced by the trade-in value and by discounts or rebates applied at the time of sale (NMAC 3.11.4.7).
- **Dealer fee taxed:** NOT CONFIRMED (left untaxed)  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $394, no legal limit on record. CarEdge average, October 2026 (345 quotes, 104 dealers); other CarEdge pages show $347 to $365. No cap found.
- **Government fees:**
  - Title fee: $5 (typical, $5 to $7). Amount not confirmed from an official page: two third-party sites say $5, one says $7.
  - Registration fee: $70 (typical, $26 to $70). By weight and model year; a 1-year or 2-year registration can be chosen (2 years = double). Fees rose 25% on July 1, 2026 (Senate Bill 2): the state says about $26 to $70 a year, up from $21 to $56. The top of the range applies to newer, heavier vehicles (inferred; exact tiers not retrieved). Renewing online gives 5% off.
  - Electric vehicle fee [electric only]: not included. Starts January 1, 2027 at $70 a year.
  - Plug-in hybrid fee [hybrid only]: not included. Starts January 1, 2027 at $35 a year.
- **Note:** 4% of the price paid less trade-in, paid to MVD when the title is applied for (rate raised from 3% on July 1, 2019). Titling late adds a 50% penalty on the tax. 'Price paid' includes accessories, transportation, delivery and dealer preparation charges.
- **Shopper note:** New Mexico charges a 4% motor vehicle excise tax instead of gross receipts (sales) tax on a vehicle purchase.
- **Shopper note:** From January 1, 2027 electric vehicles pay an extra $70 a year and plug-in hybrids $35 a year at registration.
- **Not confirmed:**
  - Title fee amount: only third-party figures ($5 or $7); not confirmed on an official page.
  - Exact registration fee per weight/model-year tier after the July 1, 2026 increase; only the state's range ($26-$70 a year) was confirmed. An MVD page still shows $27-$62 (1 year) / $54-$124 (2 years), which may predate the increase.
  - Plate fee for a new standard plate, and any small add-on fees (tire recycling, admin): not found.
  - Whether the dealer documentary fee is part of the taxed 'price paid': not stated in sources found.
  - Destination taxed is read from the rule wording ('transportation, delivery'), not from a statement that names destination charges.
  - Whether New Mexico has a legal cap on dealer doc fees: none found, not confirmed.
- **Corrected after research:** The new electric and plug-in hybrid fees start January 1, 2027, so they are listed, not added, until then.
- **Lease:** tax on each monthly payment, 4.875%; local tax added: yes; down payment taxed: not confirmed; trade-in lowers lease tax: not confirmed. Long-term lease payments are subject to gross receipts tax (state plus local) rather than the 4% motor vehicle excise tax paid on a purchase.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [excise tax rate 4% less trade-in](https://www.tax.newmexico.gov/?p=1820); [statute, rate](https://law.justia.com/codes/new-mexico/chapter-7/article-14/section-7-14-4); [definition of price paid (transportation, delivery, trade-in, rebates)](https://www.law.cornell.edu/regulations/new-mexico/N-M-Admin-Code-SS-3.11.4.7); [MVD fees, penalties and excise tax chapter](https://www.mvd.newmexico.gov/chapter-6-fees-penalties-and-excise-tax/); [registration fees +25% on July 1, 2026; range $26-$70](https://www.dot.nm.gov/blog/2026/06/30/vehicle-registration-fees-weight-distance-tax-to-increase-july-1/); [same, Taxation and Revenue release](https://www.tax.newmexico.gov/wp-content/uploads/2026/06/20260629_Increased-vehicle-registration-fees-to-take-effect-July-1.pdf); [EV and plug-in hybrid fee schedule from 2027 (SB 2 fiscal report)](https://www.nmlegis.gov/Sessions/26%20Regular/firs/SB0002.PDF); [EV surcharge news report](https://www.krqe.com/news/new-mexico/registration-costs-for-motor-vehicles-to-increase-in-new-mexico/); [MVD fee manual (not readable in search)](https://www.mvd.newmexico.gov/wp-content/uploads/2020/12/MVD-Fee-Manual-Revised-08_24_26Vehicles1.pdf); [title fee, third-party](https://carregistrationfee.com/states/new-mexico.html); [doc fee average](https://caredge.com/reports/states/new-mexico)

## North Carolina (NC)  ·  confidence: medium

- **Tax:** North Carolina highway use tax, 3.0%
- **Trade-in:** comes off the taxed amount. Tax is on the sales price less the trade-in allowance on a dealer sale.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $751, no legal limit on record. CarEdge average, October 2026 (3,025 quotes, 671 dealers). No cap per CarEdge and CarWhere.
- **Government fees:**
  - Certificate of title fee: $66.75. Rate set July 1, 2024; NC DMV fees are re-indexed every four years (next July 2028).
  - Registration / license plate fee (private passenger): $46.25. The plate fee is the registration fee; no separate plate charge. Pickups are charged by weight and cost more.
  - Electric vehicle fee [electric only]: $214.50. G.S. 20-87(13), paid at first registration and each renewal.
  - Plug-in hybrid fee [hybrid only]: $107.25. Plug-in hybrids only (G.S. 20-87); ordinary hybrids do not pay it.
  - County / regional transit registration taxes: not included. Some counties (e.g. Triangle-area) add small yearly registration taxes; amounts not confirmed.
- **Note:** Highway use tax (3%) replaces sales tax and is collected with the title. NCDMV form MVR-106 describes the base as sale price plus any dealer administrative/document fee, less trade-in.
- **Shopper note:** North Carolina charges yearly county property tax on vehicles, billed with registration renewal; it is not part of the purchase total.
- **Shopper note:** A yearly safety inspection (and emissions in some counties) is required; cost not included here.
- **Not confirmed:**
  - Doc fee inside the highway-use-tax base rests on a search summary of form MVR-106, not the statute text.
  - Destination charge taxed: assumed as part of the sales price; no source read this session.
  - $46.25 private passenger plate fee comes from third-party summaries of the July 2024 schedule.
  - County/regional transit registration taxes and typical dealer doc fee were not confirmed (search budget ran out).
  - No 2027 change found; not specifically searched.
- **Corrected after research:** Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json).
- **Lease:** tax on each monthly payment, 3.0%; local tax added: no; down payment taxed: no; trade-in lowers lease tax: yes. A 3% alternate highway use tax is charged on each payment of a long-term lease (365 days or more); the lessor may instead pay 3% on the vehicle at titling.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [Highway use tax statute (rate, base)](https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/ByArticle/Chapter_105/Article_5A.html); [NCDMV taxes page](https://www.ncdot.gov/dmv/title-registration/taxes/Pages/default.aspx); [MVR-106 highway use tax form (doc fee in base)](https://www.ncdot.gov/dmv/downloads/Documents/MVR-106.pdf); [2024 fee increase press release (title $66.75)](https://www.ncdot.gov/news/press-releases/Documents/2024-04-02-dmv-fees-increasing.pdf); [G.S. 20-87 EV $214.50 / PHEV $107.25](https://www.ncleg.gov/enactedlegislation/statutes/html/bysection/chapter_20/gs_20-87.html); [NCDMV fees page](https://www.ncdot.gov/dmv/title-registration/vehicle/Pages/fees.aspx); [Third-party summary of $46.25 plate fee](https://fedratecalc.com/car-registration-fees/north-carolina/)

## North Dakota (ND)  ·  confidence: medium

- **Tax:** North Dakota motor vehicle excise tax, 5.0%
- **Trade-in:** comes off the taxed amount. Purchase price is the sales price less any trade-in amount.
- **Dealer fee taxed:** no  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $293, no legal limit on record. CarEdge average, November 2026 (93 quotes, 48 dealers); older pages $299 to $314. Cap not confirmed either way.
- **Government fees:**
  - Title fee: $5. Third-party figure citing NDDOT form SFN 2872.
  - Registration fee: $93 (typical). By weight and year first registered. 2026 NDDOT schedule, vehicles first registered 2021 or newer: $73 up to 3,199 lb, $93 for 3,200-4,499 lb; heavier vehicles cost more (tiers not confirmed). Prorated by month.
  - Electric vehicle road use fee [electric only]: $120. NDDOT 2026 schedule.
  - Plug-in hybrid road use fee [hybrid only]: $50. Plug-in hybrids only.
  - Abandoned vehicle disposal fee: $1.50. Charged on a first North Dakota title; third-party figure.
- **Note:** 5% excise tax (NDCC 57-40.3) is paid when the vehicle is titled and registered.
- **Shopper note:** North Dakota has no yearly property tax on personal vehicles.
- **Not confirmed:**
  - Whether the dealer documentary fee is in the excise tax base (one aggregator says document fees are excluded, citing Tax Commissioner guideline GL-21963; not verified).
  - Destination taxed: assumed part of purchase price; not read in a source.
  - Dealer doc fee cap / typical amount (search budget ran out).
  - Registration fees above 4,500 lb; $5 title fee and $1.50 abandoned vehicle fee are third-party.
  - 2027 fee schedule not yet seen (NDDOT schedule is published per calendar year).
- **Corrected after research:** Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json). Round 4 (research-round4.json): dealer fee not taxed.
- **Lease:** tax up front on the total of the lease payments, 5.0%; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: not confirmed. A 5% motor vehicle excise tax on the whole lease (payments, down payment, up-front fees and rebates) is due at the start of leases of a year or more.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [Excise tax statute NDCC 57-40.3](https://ndlegis.gov/cencode/t57c40-3.pdf); [Tax Commissioner motor vehicle excise tax page](https://www.tax.nd.gov/node/256); [NDDOT 2026 passenger fee schedule (registration, EV fees)](https://www.dot.nd.gov/sites/www/files/documents/Motor%20Vehicle%20Services/mvd-2-passenger-fee-2026.pdf); [NDDOT fee calculator](https://apps.nd.gov/dot/mv/mvrenewal/feeCalc.htm); [Third-party: title $5, abandoned vehicle fee](https://platealmanac.com/north-dakota/)

## Ohio (OH)  ·  confidence: medium

- **Tax:** Ohio sales and use tax, 5.75%
- **Trade-in:** comes off the taxed amount. Trade-in credit applies to a NEW vehicle bought from a new-vehicle dealer; used-car purchases get no trade-in credit.
- **Dealer fee taxed:** no  ·  **Destination taxed:** yes
- **Local tax:** yes; typical 1.5%, range 0.75% to 2.25%.  The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $398, legal limit $398. Capped at the lesser of $398 (2026; $412 for 2027) or 10% of the price. Dealers may also charge a separate registration/titling service fee of up to $50 (OAC 4501:1-6-12, effective March 1, 2026).
- **Government fees:**
  - Certificate of title fee: $18 (typical, $18 to $23). $18 from 2026 (was $15); counties may add $5, making it $23.
  - Registration fee: $64 (typical, $44 to $74). 2026: $36 state fee ($20 license tax + $16 additional fee) + $8 deputy registrar service fee + local permissive tax of $0-$30 in $5 steps ($20 assumed).
  - Electric vehicle registration fee [electric only]: $200. Per Ohio BMV.
  - Plug-in hybrid registration fee [hybrid only]: $150. Plug-in hybrids $150; ordinary hybrids $100.
  - License plate and lien notation fees: not included. Plate issue fee and lien notation fee not confirmed this session.
- **Note:** Combined rate is 5.75% state plus the county of residence's rate. Several sources say the dealer documentary service charge has been exempt from sales tax since May 1, 2023.
- **Shopper note:** Ohio's doc-fee cap is inflation-indexed each January; reported as $412 for 2027.
- **Shopper note:** Ohio has no yearly property tax on vehicles.
- **Not confirmed:**
  - $398 (2026) and $412 (2027) doc fee caps come from dealer/third-party pages, not the Ohio BMV page itself.
  - Doc fee exempt from sales tax: law firm and dealer sources say yes (since May 1, 2023); two calculator sites say taxable; official Dept. of Taxation text not seen.
  - Trade-in credit limited to new vehicles: from prior knowledge of ORC 5739.01(H); not confirmed in a search this session.
  - Destination taxed: assumed part of price.
  - County rate range is from the October 2025 map; 2026 quarterly changes not checked.
  - Plate fee, lien notation fee, and the $36 base registration figure (third-party) not confirmed on bmv.ohio.gov.
- **Lease:** tax up front on the total of the lease payments, 5.75%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: yes. State and county sales tax on all the lease payments is collected up front and is not refunded if the lease ends early.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [Doc fee statute ORC 4517.261](https://codes.ohio.gov/ohio-revised-code/section-4517.261/10-24-2024); [Dealer registration/titling service fee rule](https://codes.ohio.gov/ohio-administrative-code/rule-4501%3A1-6-12); [2026/2027 doc fee cap (dealer page)](https://www.donwood.com/documentary-fee); [Doc fee exempt from sales tax (law firm)](https://www.alhlaw.com/post/is-the-dealer-doc-fee-taxable); [Ohio BMV fees (title $18/$23, EV/hybrid fees)](https://bmv.ohio.gov/doc-fees.aspx); [Ohio BMV first issuance](https://bmv.ohio.gov/vr-firstissuance.aspx); [Ohio Dept. of Taxation county rate map (Oct 2025)](https://dam.assets.ohio.gov/image/upload/v1755101156/tax.ohio.gov/tax_analysis/tax_data_series/sales_and_use/Sales%20Tax%20Maps/October_2025_sales_tax_rate_map.pdf); [2026 BMV fee increases (news)](https://www.wfmj.com/story/53349280/new-year-brings-higher-vehicle-registration-and-title-fees-in-ohio); [Third-party registration breakdown ($36 + $8)](https://statecalc.com/vehicle-registration/ohio-vehicle-registration-calculator/)

## Oklahoma (OK)  ·  confidence: low

- **Tax:** Oklahoma motor vehicle excise tax, 3.25%
  - plus Oklahoma state sales tax on motor vehicles: 1.25%. Charged on top of the excise tax, 4.5% in total. Sources conflict on whether a trade-in reduces this 1.25% part.
- **Trade-in:** does not reduce the tax. Excise tax is on the actual sales price before any trade-in credit (68 O.S. 2104; OAC 710:60).
- **Dealer fee taxed:** no  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $535, no legal limit on record. CarEdge average (616 quotes, 132 dealers). No cap per third-party guide.
- **Government fees:**
  - Title fee: $11. Third-party figure; tag agencies add small processing fees (one agency example shows $15).
  - Registration fee: $96. Years 1-4 of a vehicle's life; lower as the vehicle ages. Tag agency and small statutory add-on fees are extra.
  - License plate fee: $4. Third-party figure.
  - Electric vehicle fee [electric only]: $110. Under 6,000 lb; heavier EVs pay more. Plug-in hybrid fee not confirmed.
  - Lien filing and tag agency fees: not included. Not confirmed this session.
- **Note:** A new vehicle pays 3.25% excise tax plus 1.25% state sales tax. Since July 1, 2026 (HB 1183) excise tax is figured on the actual sales price on the bill of sale, with no book-value adjustment.
- **Shopper note:** Oklahoma gives no trade-in credit against the 3.25% excise tax, so the tax is on the full price of the new car.
- **Not confirmed:**
  - Whether the trade-in reduces the 1.25% sales tax: one calculator says yes, tag-agency pages say no, one site says a trade-in reduces excise tax (contradicted by statute and OTC rule). My recollection is that the 1.25% is on price minus trade-in since 2022, but this was not confirmed.
  - Doc fee taxed; destination taxed (assumed part of actual sales price).
  - Title $11, plate $4 and registration $96 are third-party figures; official Service Oklahoma schedule not seen.
  - EV fee $110 is from AFDC summary; plug-in hybrid fee (believed $82) not confirmed.
  - Dealer doc fee typical amount; lien fee (search budget ran out).
- **Corrected after research:** Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json). Third research round (research-taxability.json): dealer fee not taxed.
- **Lease:** tax up front on the car's full price, as if bought, 3.25%; local tax added: no; down payment taxed: not confirmed; trade-in lowers lease tax: no. Leases of 12 months or more are exempt from sales tax on the payments if the 3.25% vehicle excise tax was paid on the car at titling; that cost is normally built into the lease.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [Service Oklahoma notice on HB 1183 (July 1, 2026)](https://content.govdelivery.com/accounts/OKSERVICE/bulletins/41cd9ff); [HB 1183 enrolled text](https://www.oklegislature.gov/cf_pdf/2025-26%20ENR/hB/HB1183%20ENR.PDF); [HB 1183 bill summary](https://www.oklegislature.gov/cf_pdf/2025-26%20SUPPORT%20DOCUMENTS/BILLSUM/House/HB1183%20SAHB%20BILLSUM.PDF); [68 O.S. 2103 excise tax](https://law.justia.com/codes/oklahoma/title-68/section-68-2103/); [OAC 710:60 motor vehicle rules (no trade-in in excise value)](https://oklahoma.gov/content/dam/ok/en/tax/documents/resources/rules-and-policies/motor-vehicle-policy/Chapter60-MotorVehicles.pdf); [Tag agency explanation of July 1 change](https://classentag.com/oklahoma-vehicle-excise-tax-changes-what-changed-on-july-1-and-what-buyers-need-to-bring/); [Third-party fees (registration $96, title $11, plate $4)](https://carregistrationfee.com/states/oklahoma.html); [EV fee (AFDC)](https://afdc.energy.gov/laws/12650)

## Oregon (OR)  ·  confidence: medium

- **Tax:** Oregon vehicle privilege tax, 0.5%
- **Trade-in:** does not reduce the tax. Tax is on the retail sales price; third-party sources say a trade-in does not reduce it (one says rebates/discounts do).
- **Dealer fee taxed:** no  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $238, legal limit $250. Capped at $250 if the dealer uses an electronic integrator, $200 if not. Average about $238 (CarEdge).
- **Government fees:**
  - Title fee: $106 (typical, $101 to $116). By EPA combined MPG: $101 (0-19), $106 (20-39), $116 (40+). Electric: $192.
  - Registration fee (new vehicle, 4 years): $272 (typical, $252 to $432). New passenger vehicles register for 4 years at double the 2-year fee. 2-year fees by MPG: $126 (0-19), $136 (20-39), 40+ MPG reported as $216 by most sources and $156 by one. Renewals are 2 years.
  - Electric vehicle title and registration difference [electric only]: $446 (typical). Electric title $192 (against $106) and registration $632 for 4 years (against $272). Vehicles in the OReGO per-mile program pay less. Covers 4 years.
  - License plate fee: $26. Two new plates; third-party figure.
  - County registration fee: not included. Multnomah County adds $56 per year of registration ($224 on a 4-year new registration); some other counties also charge a fee.
- **Note:** Oregon has no sales tax. Dealers owe a 0.5% privilege tax on new vehicles (7,500 miles or less) and may pass it to the buyer. The matching 0.5% vehicle use tax applies only to new vehicles bought out of state.
- **Shopper note:** Most of the 2025 transportation package (HB 3991) fee increases were rejected by voters in May 2026 (Measure 120), so the pre-2026 title and base registration fees remain.
- **Shopper note:** Oregon has no yearly property tax on vehicles.
- **Not confirmed:**
  - Privilege/use tax rate of 0.5% is from ORS 320.405 and third-party 2026 pages; the Department of Revenue page was not seen, and whether any 2025-26 legislation changed the rate could not be ruled out (2025 bills proposing 1% / 2.25% appear not to have been enacted).
  - Trade-in, doc fee and destination treatment under the privilege tax (third-party only / not found).
  - 40+ MPG 2-year registration: $216 (most sources) vs $156 (one source); EV $376 per 2 years. These may reflect an HB 3991 supplemental fee that survived Measure 120; not verified on the DMV page.
  - Plate fee $26 is third-party; other county fees (Washington, Clackamas) not confirmed.
  - Status of HB 3991 mandatory road usage charge for EVs (possible 2027-28 start) not confirmed.
- **Corrected after research:** Third research round (research-taxability.json): dealer fee not taxed. Round 3 (research-round3.json): voters rejected the 2026 fee increase, so electric registration is $316 per 2 years, not $376. Round 4 (research-round4.json): destination charge taxed.
- **Lease:** its own method, 0.5%; local tax added: no; down payment taxed: no; trade-in lowers lease tax: not confirmed. Oregon has no sales tax; the dealer owes a vehicle privilege tax (0.5% in the sources found) on the price of a new car sold to the leasing company, which is usually passed along.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [ORS 320.405 privilege tax 0.5%](https://oregon.public.law/statutes/ors_320.405); [Oregon DOJ buying a vehicle (privilege tax pass-through)](https://www.doj.state.or.us/consumer-protection/motor-vehicles/buying-a-vehicle/); [ODOT HB 3991 page (repeals May 2026)](https://www.oregon.gov/odot/Pages/HB3991.aspx); [Oregon DMV vehicle fees](https://www.oregon.gov/odot/dmv/Pages/fees/vehicle.aspx); [Oregon DMV Chapter M fees (07/01/26)](https://www.oregon.gov/odot/dmv/docs/chapter_m.pdf); [ORS 822.043 doc fee cap](https://oregon.public.law/statutes/ors_822.043); [OAR 735-150-0055](https://oregon.public.law/oar_735-150-0055); [Third-party fee summary](https://statefeecalculator.com/vehicle-registration/oregon/); [CarEdge Oregon doc fees](https://caredge.com/fees/in/oregon)

## Pennsylvania (PA)  ·  confidence: medium

- **Tax:** Pennsylvania sales and use tax, 6.0%
- **Trade-in:** comes off the taxed amount. Trade-in value comes off the taxed amount.
- **Dealer fee taxed:** no  ·  **Destination taxed:** yes
- **Local tax:** yes; typical 0%, range 0% to 2.0%.  The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $490, legal limit $490. 2026 cap: $490 when the dealer processes registration electronically, $409 otherwise (63 P.S. 818.327; adjusted each January by CPI).
- **Government fees:**
  - Certificate of title fee: $72. PennDOT MV-70S.
  - Lien recording fee: $36. Only if the car is financed; per lien, in addition to the title fee.
  - Registration fee (passenger car): $48. Two-year option $96. Pickups registered as trucks pay by weight class. Transferring an existing plate costs $11.
  - County fee for local use: $5 (typical, $0 to $5). $5 per year in participating counties only.
  - Tire fee: $4. $1 per new tire (third-party figure; count of tires charged on a new car not confirmed).
  - Electric vehicle road user charge [electric only]: $250. 2026 amount under Act 85 of 2024; indexed to inflation from 2027.
  - Plug-in hybrid road user charge [hybrid only]: $63. Plug-in hybrids only; 2026 amount, indexed from 2027.
- **Note:** 6% statewide; 7% for Allegheny County residents and 8% for Philadelphia residents.
- **Shopper note:** Pennsylvania's doc fee cap and EV road user charge are re-indexed each January; 2027 amounts were not yet found.
- **Shopper note:** Pennsylvania has no yearly property tax on vehicles; an annual safety inspection (and emissions in some counties) is required.
- **Not confirmed:**
  - Doc fee taxed: third-party pages call it non-taxable, but my understanding is PA Revenue treats dealer documentary fees as part of the taxable purchase price; not resolved (search budget ran out).
  - Destination taxed: assumed part of purchase price.
  - $48 passenger registration is from third-party summaries of MV-70S; the official line was not seen.
  - EV $250 / PHEV $63 road user charge for 2026 is from prior knowledge of Act 85 of 2024; amounts did not appear in search results. 2027 indexed amounts unknown.
  - 2026 doc fee caps ($490/$409) are from third-party reports of the Jan 13, 2026 Department of State notice; 2027 caps not published in results.
  - Tire fee on a new vehicle's tires.
- **Corrected after research:** Third research round (research-taxability.json): dealer fee not taxed.
- **Lease:** tax on each monthly payment, 9.0%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: not confirmed. Each lease payment is charged 6% sales tax plus a 3% motor vehicle lease tax (9%); Allegheny County adds 1% and Philadelphia 2%.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [PennDOT MV-70S schedule of fees](https://www.pa.gov/content/dam/copapwp-pagov/en/penndot/documents/public/dvspubsforms/bmv/bmv-forms/mv-70s.pdf); [PennDOT road user charge (EV/PHEV)](https://www.pa.gov/agencies/dmv/vehicle-services/road-user-charge); [PA Revenue PTA fund taxes and fees (tire fee)](https://www.pa.gov/agencies/revenue/resources/tax-rates/pta-fund-taxes-and-fees); [Dept. of State doc fee annual notice (2025 and earlier)](https://www.pa.gov/content/dam/copapwp-pagov/en/dos/department-and-offices/bpoa/vehicle/Annual%20Fee.pdf); [2026 doc fee caps $490/$409](https://www.notary.org/article-pennsylvania-documentary-fee-increases-for-2026-what-dealers-need-to-know); [Third-party: 6/7/8% and trade-in](https://www.etags.com/blog/what-is-the-pennsylvania-sales-tax-on-a-vehicle-purchase/); [Third-party registration $48](https://dmvforms.org/penndot-form-mv-70s-pa-bmv-schedule-of-fees-2026/)

## Rhode Island (RI)  ·  confidence: medium

- **Tax:** Rhode Island sales tax, 7.0%
- **Trade-in:** comes off the taxed amount. The trade-in allowance applies only when buying a private passenger automobile (also motorcycles and motor homes); the DMV says all other vehicles, which includes pickups registered as trucks, get no trade-in deduction.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $400, legal limit $400. Dealer rule caps the documentary preparation fee at $400 and a separate title preparation fee at $20. Some consumer sites wrongly say there is no cap.
- **Government fees:**
  - Title fee: $53.50. Two official DMV pages show $52.50 and $53.50; DMV fees changed on 2026-01-01, so the higher figure is assumed current.
  - Registration fee: $123.50 (typical, $103.50 to $123.50). By vehicle weight; passenger registrations run two years. Third-party tables: 4,001-5,000 lb is $40 a year ($80 for two years) plus a $3.50 technology surcharge and a DOT surcharge that sources put at either $20 or $40. Not confirmed on dmv.ri.gov.
  - License plate fee: not included. Fee for a first set of standard plates not confirmed (a plate remake is listed at $32.50).
  - Electric vehicle fee [electric only]: $200. New from 2026-01-01: $200 per registration year for battery electric vehicles, so $400 on a two-year registration.
  - Plug-in hybrid fee [hybrid only]: $100. $100 per registration year for plug-in hybrids; $50 per year for other hybrids, mild hybrids included.
- **Note:** 7% of the purchase price less trade-in and other allowances. Regulation 280-RICR-20-70-28 puts dealer title and documentary fees in the taxable amount.
- **Shopper note:** Sales tax is paid at the DMV when the vehicle is registered and titled.
- **Shopper note:** Bills in the 2026 session would have extended the trade-in allowance to pickups and motorcycles; their final status was not confirmed.
- **Not confirmed:**
  - Registration fee by weight and the DOT surcharge amount ($20 vs $40) come from third-party sites that disagree.
  - Title fee: $52.50 vs $53.50 on two official pages.
  - Whether the destination charge is taxed was not found (it normally is, as part of the price).
  - First-issue plate fee not found.
  - Whether 2026 bills S2231/S2096/H7256 (pickup trade-in) were enacted.
- **Corrected after research:** Round 4 (research-round4.json): destination charge taxed.
- **Lease:** tax on each monthly payment, 7.0%; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: yes. 7% sales tax is charged on each lease payment and on cap cost reductions such as a cash down payment.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [7% rate, trade-in limited to passenger vehicles](https://dmv.ri.gov/registrations-plates-titles/sales-tax); [doc and title fees in the taxable amount](https://rules.sos.ri.gov/Regulations/Part/280-20-70-28); [title and registration fee pages](https://dmv.ri.gov/registrations-plates-titles/registration/registration-title-fees); [2026 fee changes, EV and hybrid fees](https://dmv.ri.gov/node/1741); [EV fee amounts and start date](https://afdc.energy.gov/laws/14372); [doc fee cap $400](https://riag.ri.gov/autodealers); [doc fee and title prep fee cap text](https://regulations.justia.com/states/rhode-island/title-280/chapter-30/subchapter-20/part-1/section-280-ricr-30-20-1-6); [registration weight fees and surcharges (third party)](https://dmvcosts.com/registration-fee-calculator/rhode-island); [pending pickup trade-in bill](https://legiscan.com/RI/research/S2231)

## South Carolina (SC)  ·  confidence: medium

- **Tax:** Infrastructure Maintenance Fee, 5.0%, at most $500
- **Trade-in:** comes off the taxed amount. Fee is figured on the price after trade-in, but with the $500 maximum reached at a $10,000 price the trade-in rarely matters on a new car.
- **Dealer fee taxed:** NOT CONFIRMED (left untaxed)  ·  **Destination taxed:** NOT CONFIRMED (taxed)
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $517, no legal limit on record. No legal cap. Aggregator sites report a statewide average near $517, with $300 to $800 common.
- **Government fees:**
  - Title fee: $15
  - Registration fee: $40. Passenger vehicle; most registrations are paid once every two years.
  - Electric vehicle fee [electric only]: $120. $120 every two years for plug-in and fuel-cell vehicles, on top of registration. A 2026 bill (H.5071 / S.831) proposed $400; enactment not confirmed.
  - Hybrid fee [hybrid only]: $60. $60 every two years. The 2026 bill proposed $200; enactment not confirmed.
  - County vehicle property tax: not included. Yearly county property tax on the vehicle's value; rate depends on county and city millage. Billed separately.
- **Note:** 5% of the purchase price, never more than $500 (S.C. Code 56-3-627). It replaces sales tax; the dealer collects it for the SCDMV. Almost every new car pays the flat $500.
- **Shopper note:** South Carolina charges yearly county property tax on vehicles; it is not part of the purchase price.
- **Shopper note:** Whether the doc fee or destination charge is in the fee base seldom matters because the $500 maximum is reached at $10,000.
- **Not confirmed:**
  - Trade-in deduction from the fee base was not confirmed in search results (set from general knowledge; nearly moot given the $500 maximum).
  - Whether doc fee and destination are in the fee base.
  - Title $15 and registration $40 seen only in third-party summaries of the SCDMV fee page.
  - Whether H.5071 / S.831 (EV fee $400, hybrid $200 biennial) became law and from what date.
  - Doc fee average is from aggregator sites.
- **Lease:** its own method, 5.0%; local tax added: no; down payment taxed: not confirmed; trade-in lowers lease tax: not confirmed. Lease payments are exempt from sales tax; instead a one-time infrastructure maintenance fee of 5%, capped at $500, is paid when the car is registered.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [IMF 5% capped at $500, EV and hybrid fees](https://dmv.sc.gov/Fees); [statute for the fee](https://law.justia.com/codes/south-carolina/2022/title-56/chapter-3/section-56-3-627/); [maximum tax items manual](https://www.dor.sc.gov/sites/dor/files/Documents/Policy%20Manuals/Chapter%2010%20-%20Maximum%20Tax%20Items.pdf); [EV $120 / hybrid $60 biennial](https://www.afdc.energy.gov/laws/11844); [title $15 and registration $40 (third party)](https://carregistrationfee.com/states/south-carolina.html); [doc fee average (third party)](https://otdcheck.com/guides/south-carolina-dealer-fees); [2026 bill raising EV fees](https://www.scstatehouse.gov/sess126_2025-2026/fiscalimpactstatements/H5071%202026-01-29%20introduced.pdf)

## South Dakota (SD)  ·  confidence: medium

- **Tax:** South Dakota motor vehicle excise tax, 4.0%
- **Trade-in:** comes off the taxed amount. Trade-in value is deducted from the price to arrive at the taxed purchase price (SDCL 32-5B-4, rule 64:29:02:04.01).
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $286, no legal limit on record. CarEdge average; snapshots range $283 to $313 on small samples. Cap not confirmed either way.
- **Government fees:**
  - Title fee: $10
  - Technology fee: $2. Added 2025-07-01.
  - Registration fee: $108 (typical, $36 to $144). By shipping weight for cars, pickups and vans (SDCL 32-5-6): $36 up to 2,000 lb, $72 for 2,001-4,000 lb, $108 for 4,001-6,000 lb, $144 above. Amounts are from third-party calculators quoting the statute.
  - Electric vehicle fee [electric only]: $100. Raised from $50 to $100 by 2026 HB 1227.
  - County wheel tax: not included. Some counties add a per-wheel tax at registration; amount not confirmed.
- **Note:** 4% of the purchase price, paid once when the vehicle is titled. Title and registration fees are not part of the taxed price.
- **Shopper note:** South Dakota has no yearly property tax on vehicles.
- **Not confirmed:**
  - Registration amounts by weight were not read from the current statute or DOR schedule directly.
  - Whether dealer doc fees and destination are in the excise-tax base (bill drafts list administrative fees as taxable; current text not seen).
  - Dealer doc fee: no cap or typical figure found.
  - County wheel tax amounts.
  - Small add-on fees (plate, mailing, solid waste) not confirmed.
- **Corrected after research:** Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json). Third research round (research-taxability.json): dealer fee taxed. Round 4 (research-round4.json): destination charge taxed.
- **Lease:** tax up front on the total of the lease payments, 4.0%; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: no. A 4% motor vehicle excise tax is due up front on the total of all lease payments plus cash, rebates and net trade-in applied (closed-end lease).  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [4% excise tax, title $10, technology fee $2, EV fee](https://dor.sd.gov/individuals/motor-vehicle/all-vehicles-title-fees-registration/); [excise tax chapter, purchase price defined](https://sdlegislature.gov/Statutes/32-5B); [trade-in deducted from price](https://sdlegislature.gov/api/Rules/Rule/64:29:02.html?all=true); [registration fee statute](https://sdlegislature.gov/Statutes/32-5-6); [registration amounts (third party)](https://vehiclefeecalculator.com/south-dakota/); [EV fee increase to $100 (HB 1227)](https://mylrc.sdlegislature.gov/api/Documents/304125.pdf); [tax fact sheet](https://dor.sd.gov/media/lynnmg3l/motor-vehicle-sales-purchases.pdf)

## Tennessee (TN)  ·  confidence: medium

- **Tax:** Tennessee sales tax, 7.0%
  - plus State single article tax (2.75% of the price from $1,600 to $3,200): 2.75% over $3,200. Applies only to the slice of the price from $1,600 to $3,200, so it is at most $44. Not a charge on the whole price.
- **Trade-in:** comes off the taxed amount. Trade-in value comes off before all three parts of the tax are figured.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** yes; typical 2.25%, range 1.5% to 2.75%. Local tax applies only to the first $1,600 of the price (first $300 in Hamblen County outside Morristown, first $375 in Hancock County), so it is at most $44. The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $680, no legal limit on record. No legal cap. Aggregator sites report an average of about $680 to $700.
- **Government fees:**
  - Title fee: $14. Third-party figure; county clerk add-ons may apply.
  - Registration fee: $26.50. Standard passenger registration; county clerk fees are extra.
  - County wheel tax: not included. Set by each county, many charge none; third-party examples: Davidson $55, Shelby $50.
  - Electric vehicle fee [electric only]: $200. Additional registration fee under the 2023 Transportation Modernization Act. Sources conflict on the step dates; expected to be $274 from 2027 and inflation-adjusted after.
  - Hybrid fee [hybrid only]: $100. Hybrids and plug-in hybrids, through 2027.
- **Note:** Three parts: 7% state tax on the full price after trade-in; local tax on the first $1,600; 2.75% state single article tax on $1,600 to $3,200. State example: $25,300 net price in Davidson County = $1,771 + $36 + $44 = $1,851.
- **Shopper note:** The local and single article parts together add at most $88, so the total is close to 7% of the price plus $80 to $88.
- **Shopper note:** Tennessee has no yearly property tax on personal vehicles.
- **Not confirmed:**
  - EV fee for 2026: search summaries gave $100, $200 and $274; $200 now and $274 from 2027 is the reading used, and one notice suggests the fee is charged at renewal rather than first registration.
  - Title fee $14 is from a third-party site.
  - Range of local rates (1.5% to 2.75%) not confirmed in results.
  - Whether the destination charge is taxed was not found (it normally is, as part of the price).
  - A county-clerk document says separately itemized doc fees are not taxed, which conflicts with the dealer manual; the manual governs dealer sales.
  - Wheel tax amounts are third-party.
- **Corrected after research:** The single article tax is 2.75% of the price between $1,600 and $3,200 only, so it is a fixed $44 on any new car; local tax applies to the first $1,600 only. Third research round (research-taxability.json): destination charge taxed.
- **Lease:** tax on each monthly payment, 7.0%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: not confirmed. 7% state tax is charged on each lease payment; local tax applies only to the first $1,600 and a 2.75% state single-article tax to the next $1,600, so most of that falls in the first payments.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [single article tax rules and local caps](https://www.tn.gov/revenue/taxes/sales-and-use-tax/single-article-special-tax-rates.html); [motor vehicle tax example and trade-in](https://tn.gov/content/dam/tn/revenue/documents/countyclerks/SalesUseTaxMotorVehicles.pdf); [doc fees are part of the taxed sales price (June 2025 manual)](https://www.tn.gov/content/dam/tn/revenue/documents/tax_manuals/june-2025/auto-dealership-manual.pdf); [registration $26.50, hybrid and EV fees](https://revenue.support.tn.gov/hc/en-us/articles/360060541291-VR-5-Registration-Fees-for-Hybrid-or-Electric-Vehicles); [EV fee schedule notice](https://www.tennessee.gov/content/dam/tn/revenue/documents/notices/titlereg/tr23-14.pdf); [title fee and wheel tax examples (third party)](https://carregistrationfee.com/states/tennessee.html); [doc fee average (third party)](https://caredge.com/fees/in/tennessee)

## Utah (UT)  ·  confidence: medium

- **Tax:** Utah sales and use tax, 4.85%
- **Trade-in:** comes off the taxed amount. Trade-in value is deducted before tax (Tax Commission Publication 25, Trade-Ins on Motor Vehicles; rule text not read).
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** yes; typical 2.59%, range 1.25% to None%.  The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $447, no legal limit on record. CarEdge average, October 2026 (995 quotes, 305 dealers). One third-party site claims a $299 cap, which the observed average contradicts; treated as unconfirmed, no cap recorded.
- **Government fees:**
  - Title fee: $6. Third-party figure.
  - Registration fee: $58.25 (typical, $51 to $58.25). Passenger vehicle: $44 statutory base plus indexed add-ons; a legislative briefing gives $58.25 for 2026, other sources $51. Fees rose on 2026-01-01 and again on 2026-04-01.
  - Uniform age-based fee: $150. Paid with registration in place of property tax: $150 for vehicles less than 3 years old, lower as the vehicle ages.
  - Electric vehicle fee [electric only]: $180. Statutory amount; indexed yearly. A mileage-based road usage charge program can be chosen instead.
  - Plug-in hybrid fee [hybrid only]: $64 (typical, $56.50 to $64). Statute $56.50 for plug-in hybrids and $21.75 for other hybrids; 2026 indexed amounts reported as about $64 and $25.
- **Note:** The dealer collects the combined state and local rate. Publication 5 lists dealer document service fees as taxable.
- **Shopper note:** Utah charges a yearly age-based fee instead of property tax on vehicles; it is $150 a year while the vehicle is under 3 years old.
- **Not confirmed:**
  - 4.85% state rate is from secondary sources (one says 4.7%); the official chart text was not read.
  - Lowest and highest local rates statewide; only two county examples were found.
  - Whether tax follows the dealer's location or the buyer's address: two sources disagree.
  - 2026 registration total ($51 vs $58.25) and the indexed EV fee (statute $180; one site says $142.50).
  - Title fee $6 is third-party.
  - Destination charge taxability not found.
  - Dealer doc fee typical amount and cap.
- **Corrected after research:** Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json). Third research round (research-taxability.json): destination charge taxed.
- **Lease:** tax on each monthly payment, 4.85%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: yes. State and local sales tax is charged on each lease payment; a cash down payment does not lower the tax, but trade-in equity does.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [sales tax rate charts](https://tax.utah.gov/sales/rates); [combined rate chart April 2026](https://files.tax.utah.gov/tax/salestax/rate/26q2combined.pdf); [county rate examples, tax paid where dealer is](https://cars.ksl.com/resources/local-insights/utah-vehicle-sales-tax-what-you-pay-when-buying-a-car); [4.85% state rate (third party)](https://stripe.com/resources/more/utah-sales-tax-rate); [dealer publication, doc fees taxable](https://tax.utah.gov/forms/form-pubs/pub-05); [trade-ins on motor vehicles](https://files.tax.utah.gov/tax/forms/pubs/pub-25.pdf); [age-based uniform fee $150](https://dmv.utah.gov/taxes-fees/uniform-fees); [registration and alternative fuel fees, 2026 amounts](https://le.utah.gov/interim/2026/pdf/Vehicle_Registration.pdf); [fee statute 41-1a-1206](https://le.utah.gov/xcode/Title41/Chapter1a/C41-1a-S1206_2026050620260506.html); [registration taxes and fees](https://dmv.utah.gov/taxes-fees)

## Vermont (VT)  ·  confidence: medium

- **Tax:** Vermont motor vehicle purchase and use tax, 6.0%
- **Trade-in:** comes off the taxed amount. DMV instructions: 6% of the purchase price minus the value of any trade-in vehicle or other allowable credit.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** NOT CONFIRMED (taxed)
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $553, no legal limit on record. CarEdge average, November 2026 (193 quotes, 62 dealers). No cap per CarWhere.
- **Government fees:**
  - Title fee: $42. Not confirmed; third-party sites still show $35, which appears to be the pre-increase amount.
  - Registration fee: $91. Pleasure car: $91 for one year or $167 for two, as shown on the DMV EV fee page. Third-party sites show older $76 / $140.
  - Electric vehicle infrastructure fee [electric only]: $89. $89 a year ($163 for two) for battery electric vehicles; the DMV says it is collected at renewal. Act 168 of 2026 replaces it with a mileage-based user fee, planned for 2027-01-01.
  - Plug-in hybrid infrastructure fee [hybrid only]: $44.50. $44.50 a year for plug-in hybrids only; ordinary hybrids pay nothing extra.
- **Note:** 6% of the taxable cost for pleasure cars and vehicles up to 10,099 lb. The $2,486 maximum applies only to heavier vehicles. Paid at registration and titling.
- **Shopper note:** Battery electric vehicles are set to move from the flat $89 yearly fee to a per-mile fee (about 1.4 cents a mile) in 2027.
- **Not confirmed:**
  - Title fee: $42 not confirmed on an official page (third-party sites say $35).
  - Registration $91 / $167 seen only via the DMV EV fee page summary; an April 2026 DMV memo mentions a 20% fee increase whose status and date were not confirmed.
  - Whether doc fee and destination are in the taxable cost.
  - Exact start date and rate of the 2027 mileage-based fee, and whether the $89 fee is charged at first registration.
  - Dealer doc fee typical amount and cap.
  - Plate and lien fees not confirmed.
- **Corrected after research:** Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json). Third research round (research-taxability.json): dealer fee taxed.
- **Lease:** its own method, 6.0%; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: yes. Vermont's 6% purchase and use tax is paid up front on the leased car's acquisition cost minus its lease-end (residual) value.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [6% purchase and use tax](https://dmv.vermont.gov/tax-title/vehicle-taxation); [trade-in deducted (form instructions)](https://dmv.vermont.gov/sites/dmv/files/documents/VD-119i-Registration_Tax_Title_Instructions.pdf); [rate and $2,486 cap for heavier vehicles](https://legislature.vermont.gov/statutes/section/32/219/08903); [EV infrastructure fee and registration $91 / $167](https://dmv.vermont.gov/registrations/fees/ev-infrastructure-fee); [registration fees](https://dmv.vermont.gov/registrations/fees); [mileage-based user fee, Act 168](https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT168/ACT168%20As%20Enacted.pdf); [H.944 fiscal note](https://ljfo.vermont.gov/assets/Publications/2025-2026-House-Bills/H.944-Fiscal-Note-as-passed-GA.pdf); [older fee figures (third party)](https://carregistrationfee.com/articles/vermont-car-registration-complete-guide.html)

## Washington (WA)  ·  confidence: medium

- **Tax:** Washington retail sales tax (plus motor vehicle sales tax), 6.5%
  - plus Motor vehicle sales/use tax: 0.5%. Statewide add-on on every vehicle sale or lease; raised from 0.3% to 0.5% on Jan 1, 2026.
  - plus Luxury motor vehicle tax: 8.0% over $102,000. 8% of the part of the selling price above the deduction (only the excess). Deduction was $100,000 Jan 1-Jun 30, 2026 and rises 2% each July 1; $102,000 from Jul 1, 2026 is computed from the statute, not seen published by DOR. Price is measured before trade-in. Next step about $104,040 on Jul 1, 2027.
- **Trade-in:** comes off the taxed amount. A separately stated like-kind trade-in comes off the price for sales tax and the 0.5% motor vehicle tax, but NOT for the 8% luxury tax, where the trade-in value is not deductible.
- **Dealer fee taxed:** no  ·  **Destination taxed:** yes
- **Local tax:** yes; typical None%, range None% to None%.  The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $200, legal limit $200. RCW 46.70.180 caps the documentary service fee at $200. ESSB 6354 (2026) at different stages raised it to $250 or $225; the last bill report found says the House removed the increase, and November 2026 dealer data still averages $201, so $200 is used. Final enrolled text not seen.
- **Government fees:**
  - Title application fee (dealer sale): $40. Raised from $15 to $40 on dealer sales/leases from Oct 1, 2026 through Dec 31, 2036 (ESSB 6354, 2026). Source: House bill report and a dealer-association alert, not a DOL fee page.
  - Title/registration filing and service fees: $41.50 (typical, $12.50 to $41.50). Since Jan 1, 2026: title filing $6.50, registration filing $6.00, title service fee $18, registration service fee $11 (title with registration: $12.50 filing + $29 service). Service fees apply at subagent offices/dealer filings.
  - License tab (registration) fee: $30. Basic passenger vehicle license fee.
  - Vehicle weight fee: $65 (typical, $35 to $82.50). From Jan 1, 2026: $35 up to 4,000 lb, $65 4,001-6,000 lb, $82.50 6,001-8,000 lb (third-party figures; pickups registered as trucks pay by declared gross weight instead).
  - License plates: $50. New standard plates; third-party figure, not confirmed on a DOL page.
  - Regional Transit Authority (Sound Transit) excise tax: not included. Only inside the Sound Transit district (parts of King, Pierce and Snohomish counties): about 1.1% of MSRP a year.
  - Electric vehicle registration fees [electric only]: $225. $150 EV fees + $75 transportation electrification fee. A 2% yearly inflation adjustment from Jul 1, 2026 is described in the 2025 bill reports (about $229.50 total) but the post-July amount was not confirmed.
  - Local transportation benefit district fee: not included. Many cities add a yearly car-tab fee; not researched.
- **Note:** Total on a typical purchase = 6.5% state + local rate + 0.5% motor vehicle tax; add 8% on the amount over about $102,000.
- **Shopper note:** Washington raised several vehicle charges in 2026: the vehicle add-on tax went to 0.5%, a new 8% luxury tax applies above about $100,000, weight and filing fees rose, and the dealer-sale title fee rose to $40 in October.
- **Shopper note:** Residents of the Sound Transit district pay a yearly 1.1% RTA excise tax on the vehicle's depreciated value at registration.
- **Not confirmed:**
  - Whether the dealer documentary service fee is in the taxed amount (DOR guide section not readable; generally treated as taxable).
  - Final enacted doc fee under ESSB 6354 (Chapter 186, Laws of 2026): $200 assumed; $250 and $225 appeared in earlier versions.
  - Luxury tax deduction of $102,000 from Jul 1, 2026 is computed (2% indexing), not read from DOR.
  - Range and typical local sales tax add-on for vehicles.
  - RTA first-year depreciation factor; EV fee amounts after the Jul 1, 2026 2% adjustment; $50 plate fee and weight-fee tiers come from third-party sites.
  - $40 title application fee comes from a bill report and dealer alert, not a DOL fee schedule.
- **Corrected after research:** The luxury tax is on the part of the price over the line and is not reduced by a trade-in; the 0.5% motor vehicle tax applies at any price. The Sound Transit tax applies only inside its district, so it is listed, not added. Round 4 (research-round4.json): dealer fee not taxed.
- **Lease:** tax on each monthly payment, 6.8%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: yes. Each lease payment and any cash paid at signing is taxed at 6.5% state plus 0.3% motor vehicle tax plus the local rate; an 8% luxury tax applies to value above $100,000.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [0.5% motor vehicle sales/use tax from Jan 1, 2026](https://www.dor.wa.gov/taxes-rates/other-taxes/motor-vehicle-salesuse-tax); [state 6.5% and local rates for vehicles (Q4 2026 flyer)](https://dor.wa.gov/sites/default/files/2026-08/Q426_MVET-flyer-by-county.pdf); [luxury motor vehicle tax](https://dor.wa.gov/taxes-rates/other-taxes/luxury-motor-vehicle-tax); [luxury tax special notice](https://dor.wa.gov/forms-publications/publications-subject/special-notices/new-luxury-motor-vehicle-tax); [luxury tax changes Jul 1, 2026 (ESHB 2711)](https://dor.wa.gov/forms-publications/publications-subject/special-notices/changes-luxury-motor-vehicle-tax); [trade-in rule](https://dor.wa.gov/education/industry-guides/auto-dealers/trade-ins); [freight charge taxable](https://dor.wa.gov/education/industry-guides/auto-dealers/freight-and-delivery-charges); [doc fee cap statute](https://app.leg.wa.gov/RCW/default.aspx?cite=46.70.180); [ESSB 6354 as amended by House (doc fee increase removed; title fee)](https://lawfilesext.leg.wa.gov/biennium/2025-26/Pdf/Bill%20Reports/Senate/6354-S.E%20SBR%20HA%2026.pdf); [ESSB 6354 House report (title application fee)](https://lawfilesext.leg.wa.gov/biennium/2025-26/Pdf/Bill%20Reports/House/6354-S.E%20HBR%20APH%2026.pdf); [dealer alert on $40 title fee](https://autodealeredu.com/dealeralerts); [DOL tab fees, service fees, RTA](https://www.dol.wa.gov/vehicleregistration/fees); [2026 filing/service fee and EV fee changes (ESSB 5801 report)](https://lawfilesext.leg.wa.gov/biennium/2025-26/Htm/Bill%20Reports/Senate/5801%20SBA%20TRAN%2025.htm); [EV fees summary](https://www.afdc.energy.gov/laws/9974); [weight fee and plate figures (third party)](https://vehiclefeecalculator.com/washington/); [doc fee average Nov 2026 (third party)](https://caredge.com/fees/in/washington)

## West Virginia (WV)  ·  confidence: medium

- **Tax:** West Virginia motor vehicle sales tax (titling tax), 6.0%, at least $30
- **Trade-in:** comes off the taxed amount. Trade-in value comes off only if the trade-in is titled in West Virginia in the buyer's name; manufacturer rebates do not reduce the taxed amount.
- **Dealer fee taxed:** NOT CONFIRMED (left untaxed)  ·  **Destination taxed:** yes
- **Local tax:** none on vehicles
- **Dealer documentary fee:** typical $529, no legal limit on record. CarEdge average, September 2026 (203 quotes, 88 dealers). Cap not confirmed either way.
- **Government fees:**
  - Title fee: $15
  - Lien recording fee: $10. Only if the vehicle is financed.
  - Registration fee: $51.50. Class A (cars and trucks up to 10,000 lb).
  - Electric vehicle fee [electric only]: $200. On top of registration (W. Va. Code 17A-10-3c); third-party sources.
  - Plug-in hybrid fee [hybrid only]: $100. Plug-in hybrids only; third-party sources.
- **Note:** 6% of the net purchase price, paid when the vehicle is titled; a flat $30 applies when the net price is under $500. No 2026 rate change found (HB 4064 of 2026 was only seen as introduced).
- **Shopper note:** West Virginia counties bill yearly personal property tax on vehicles; it is not part of the purchase.
- **Not confirmed:**
  - Whether the dealer documentary fee and destination charge are in the amount taxed at titling.
  - Current (2026) doc fee cap; $575 is the July 2024 figure from third-party sites.
  - EV $200 / PHEV $100 fees and the absence of any local tax on vehicles were not confirmed on an official page.
  - Whether HB 4064 (2026) passed; one third-party site claims vehicle personal property tax was eliminated for 2026, not corroborated.
  - Typical doc fee charged.
- **Corrected after research:** Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json). Round 4 (research-round4.json): destination charge taxed.
- **Lease:** tax on each monthly payment, 5.0%; local tax added: no; down payment taxed: yes; trade-in lowers lease tax: yes. 5% tax is charged on each monthly lease payment, and DMV materials show 6% charged on the cap cost reduction at titling.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [title fee, 6% tax, trade-in rule, lien fee](https://transportation.wv.gov/dmv/vehicle-services/titles); [registration $51.50](https://transportation.wv.gov/DMV/Vehicle-Services/Pages/New-Residents.aspx); [statute for the vehicle sales tax](https://code.wvlegislature.gov/pdf/11-15-3C/); [title application form ($30 under $500)](https://webapps.transportation.wv.gov/TWS/WVDOTDocumentStorageMigration/PDF/Transportation/DMV/DMVFormSearch/DMV-1-TR_Certificate-for-Title-of-Motor-Vehicle-wf.pdf); [HB 4064 (2026, introduced)](https://www.wvlegislature.gov/Bill_Text_HTML/2026_SESSIONS/RS/bills/hb4064 intr.pdf); [EV/PHEV fees, doc fee cap (third party)](https://westvirginialicenseplate.org/vehicle-registration-fees); [doc fee cap $575 (third party)](https://quotedefender.com/blog/doc-fee-map-2026)

## Wisconsin (WI)  ·  confidence: medium

- **Tax:** Wisconsin sales tax, 5.0%
- **Trade-in:** comes off the taxed amount. Trade-in allowance comes off when the trade and the purchase are one transaction (Tax 11.83).
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** yes; typical 0.5%, range 0% to 2.9%.  The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $365, no legal limit on record. No dollar cap; the dealer 'service fee' must be disclosed as not required by law and be reasonable. CarEdge averages $365-$391 in 2026.
- **Government fees:**
  - Title fee: $214.50. Raised from $164.50 on Oct 1, 2025 (2025 Act 15).
  - Registration fee: $85. Automobiles; light trucks pay by weight class.
  - Local wheel tax: $25 (typical, $0 to $35). Only in the roughly 63 counties/municipalities that levy one; official examples run $20-$35 (Pierce County $35 from Jan 1, 2026). City and county wheel taxes can stack; the full list and maximum were not confirmed.
  - Electric vehicle surcharge [electric only]: $175. Autos and light trucks up to 8,000 lb.
- **Note:** 5% state plus county tax; typical total 5.5%.
- **Shopper note:** Wisconsin's title fee rose to $214.50 in October 2025, one of the highest in the country.
- **Shopper note:** Check whether your city or county adds a yearly wheel tax to registration.
- **Not confirmed:**
  - Service fee taxable: from a third-party guide, not DOR.
  - Destination charge taxability (expected taxable as part of the price, not confirmed).
  - Whether any county still has no county tax (minPercent 0 assumed).
  - Wheel tax maximum and full list; hybrid surcharge amount; any new-plate fee.
- **Corrected after research:** Third research round (research-taxability.json): destination charge taxed.
- **Lease:** tax on each monthly payment, 5.0%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: not confirmed. 5% state sales tax plus county tax is charged on each lease payment.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [county and Milwaukee rates](https://revenue.wi.gov/Pages/FAQS/pcs-county.aspx); [Milwaukee city 2% / county 0.9%](https://www.revenue.wi.gov/Pages/News/2023/Milwaukee-City-County-Sales-Tax-2024.pdf); [motor vehicle sales tax guide (Pub 202)](https://revenue.wi.gov/DOR Publications/pb202.pdf); [title fee](https://wisconsindot.gov/pages/dmv/vehicles/title-plates/titles.aspx); [registration fee and EV surcharge](https://wisconsindot.gov/pages/dmv/vehicles/title-plates/dmv-fees.aspx); [wheel tax](https://wisconsindot.gov/Pages/dmv/vehicles/title-plates/wheeltax.aspx); [wheel tax count](https://wispolicyforum.org/wp-content/uploads/2025/11/Focus_25_16_WheelTax.pdf); [Oct 2025 fee changes (dealer bulletin)](https://wisconsindot.gov/Documents/dmv/dlr-agents/tips-tls-dlr/pp-oct-2025.pdf); [doc fee averages (third party)](https://caredge.com/reports/states/wisconsin); [service fee taxed (third party)](https://otdcheck.com/guides/wisconsin-dealer-fees)

## Wyoming (WY)  ·  confidence: low

- **Tax:** Wyoming sales tax, 4.0%
- **Trade-in:** comes off the taxed amount. Trade-in credit assumed; not confirmed in this research.
- **Dealer fee taxed:** yes  ·  **Destination taxed:** yes
- **Local tax:** yes; typical 1.0%, range 0% to 3.0%.  The shopper types their rate; cards show state tax only.
- **Dealer documentary fee:** typical $470, no legal limit on record. CarEdge average, November 2026 (97 quotes, 46 dealers). Cap not confirmed either way.
- **Government fees:**
  - County registration fee: 1.8% of MSRP. First year: 3% of 60% of factory price (MSRP) plus special equipment = 1.8% of MSRP. The 60% drops to 50, 40, 30, 20, then 15% from year six.
  - State registration fee: $30. Passenger vehicles; trucks vary by weight.
  - Title fee: $15. Third-party figure.
  - Electric vehicle decal [electric only]: $100. Cut from $200 to $100 by 2026 HB0145 (signed March 2026); effective date not confirmed.
  - Plug-in hybrid decal [hybrid only]: $50. Plug-in hybrids only, per 2026 HB0145.
- **Note:** 4% state plus county option tax, paid to the county treasurer when the vehicle is registered.
- **Shopper note:** The county registration fee works like a yearly property tax: 1.8% of the original MSRP in year one, falling each year.
- **Not confirmed:**
  - County rates: the Department of Revenue chart was not seen; typical 1% and max 3% local are estimates from conflicting secondary sources.
  - Trade-in treatment, and whether doc fee and destination are taxed.
  - Title fee $15; any plate fee; doc fee cap and typical amount.
  - HB0145 effective date (EV decal $100 / PHEV $50); HB0030 (2026) on later-year county fee tiers was only seen as introduced.
- **Corrected after research:** Typical dealer fee added from a second research round (average of dealer quotes; see research-docfees.json). Third research round (research-taxability.json): destination charge taxed. Round 3 (research-round3.json): dealer fee is in the taxed price (county treasurer page).
- **Lease:** tax on each monthly payment, 4.0%; local tax added: yes; down payment taxed: yes; trade-in lowers lease tax: not confirmed. 4% state sales tax plus county tax applies; sources disagree on whether a lease is taxed on each payment or at registration.  (full detail in LEASES-AND-TRADES.md)
- **Sources:** [county fee formula and state fee statute](https://law.justia.com/codes/wyoming/2022/title-31/chapter-3/section-31-3-101/); [county fee worked example](https://www.laramiecountywy.gov/County-Government/Elected-Officials/County-Treasurer/Vehicle-Registration); [county fee schedule](https://uintacountywy.gov/467/Fees); [HB0145 enrolled (EV decal)](https://wyoleg.gov/2026/Enroll/HB0145.pdf); [HB0145 signed](https://news.bloombergtax.com/daily-tax-report/wyoming-enacts-law-amending-ev-charging-hybrid-vehicle-tax-laws); [county rates (third party)](https://stripe.com/us/resources/more/wyoming-sales-tax-rate); [July 2026 county rate changes (third party)](https://vehicletaxcalculator.com/wyoming-vehicle-tax-rates-change-july-2026/); [title fee, state fee (third party)](https://carregistrationfee.com/states/wyoming.html)
