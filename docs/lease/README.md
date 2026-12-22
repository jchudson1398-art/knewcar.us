# The combined lease list

Jacob, 2026-12-17: "if leases are in more than one place, thats a problem in itself" and "build the combined list on
the website side". The catalog keeps lease numbers in several tables; the website now reads them all once and keeps
one answer per card. Read-only: nothing is written to the catalog.

- `scripts/lease-export.txt`: the read-only export (taken 2026-12-17).
- `scripts/build-lease.py`: combines it. Run it after a new export.
- `src/data/lease.json`: what the website will read (not shown anywhere yet).
- `lease-list.csv`: every card, its lease status, the quote shown first, where it came from.
- `COVERAGE.md`: the count by brand.

Only the manufacturers' calculator quotes are used. Advertised lease deals are not exported (only a yes/no flag in the
csv, so the gaps can be understood); the website shows no deals.

The export is the text this SELECT returns, run inside `BEGIN TRANSACTION READ ONLY; ... ROLLBACK;`:

```sql
with vis as (select vc.id from vehicle_configurations vc join model_years my on my.id=vc.model_year_id and my.is_active join models mo on mo.id=my.model_id and mo.is_active join manufacturers m on m.id=mo.manufacturer_id and m.shopper_visible where vc.is_active),
lines as (
 select concat_ws('|','B',b.configuration_id::text,b.term_months,coalesce(b.annual_mileage::text,''),b.monthly_payment,coalesce(b.due_at_signing::text,''),coalesce(b.due_at_signing_basis,''),coalesce(b.displayed_cash_down::text,''),coalesce(b.displayed_msrp::text,''),coalesce(b.planning_das_displayed_fee::text,''),b.captured_at::date::text,b.validation_status) line
 from lease_term_baseline b join vis on vis.id=b.configuration_id where b.superseded_at is null and b.disposition='SUPPORTED' and b.monthly_payment is not null
 union all
 select concat_ws('|','C',c.configuration_id::text,c.term_months,coalesce(c.baseline_annual_mileage::text,''),c.baseline_monthly_payment,coalesce(c.target_annual_mileage::text,''),coalesce(c.target_monthly_payment::text,''),c.retrieved_at::date::text,c.validation_status)
 from lease_mileage_cell c join vis on vis.id=c.configuration_id where c.superseded_at is null and c.cell_kind='OBSERVED_PAIR' and c.baseline_monthly_payment is not null
 union all
 select concat_ws('|','R',c.configuration_id::text,string_agg(distinct c.refusal_disposition,','),max(c.retrieved_at)::date::text)
 from lease_mileage_cell c join vis on vis.id=c.configuration_id where c.superseded_at is null and c.cell_kind='SOURCE_REFUSAL' group by c.configuration_id
 union all
 select concat_ws('|','U',b.configuration_id::text,string_agg(distinct coalesce(b.unsupported_kind,b.disposition),','),max(b.captured_at)::date::text)
 from lease_term_baseline b join vis on vis.id=b.configuration_id where b.superseded_at is null and b.disposition<>'SUPPORTED' group by b.configuration_id
 union all
 select distinct concat_ws('|','O',o.configuration_id::text) from lease_offer_version o join vis on vis.id=o.configuration_id where o.superseded_at is null and (o.validity_end is null or o.validity_end>=current_date)
)
select string_agg(line, E'\n' order by line) as export from lines;
```

## Rule for cars with no lease number (Jacob, 2026-12-18)

"For any vehicles that it absolutely cannot find any lease information on, you should just mark in small writing or
whatever somewhere, lease info not available."

So when the website shows leases: a card with no lease number shows a small "Lease info not available" line instead
of a lease figure. It never shows a made-up or borrowed number. In `src/data/lease.json` those are the cards with no
`best` quote.

## Shown on the website since 2026-12-18 (checklist row 57)

- `scripts/build-lease.py` also writes `src/data/lease-lite.json`: what the pages load. Per card, the quotes at 24, 36,
  39 and 48 months and 7,500 to 15,000 miles as `[months, miles, monthly, due at signing or 0]`, plus the list of
  cards whose figure came from one in-stock car on a dealer's page (Lexus).
- `src/lib/lease.ts` picks the quote nearest the member's lease length and mileage and words it. It never works a
  figure out. `src/lib/card-pay.ts` puts it on the cards; the model page fills its own rows.
- Wording rule: the website says "offer" nowhere, so a figure that includes one says "a manufacturer discount the
  calculator applied" in the fine print (`LEASE_ABOUT`).

## Leasing leaves out cars with no lease estimate (Jacob, 2026-12-18)

"lets leave those out and either not show them when someone clicks leases for those specific onces". So while a
member's My Numbers says Lease, Explore and Home list only the configuration cards that have a lease estimate. The
"Lease info not available" note is what a member who is financing sees on the back of such a card, and what the model
page shows. No more Lexus dealers are to be read (the four whose sites need a separate reader are left out).
