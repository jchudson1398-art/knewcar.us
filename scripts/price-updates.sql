-- Read-only. Every configuration the app shows that has a current verified MSRP, as
-- id (first 8),MSRP as recorded,destination on that record,destination included,any destination on a current verified record
-- Run inside BEGIN TRANSACTION READ ONLY; ... ROLLBACK;. scripts/price-updates.txt keeps the ones the website's
-- export of 2026-12-11 had no MSRP for. A full export (scripts/export-catalog.py) replaces it.
select string_agg(left(vc.id::text,8)||','||m.msrp::int||','||coalesce(m.fee::int::text,'')||','||coalesce(m.incl::text,'')||','||coalesce((select max(h3.destination_fee)::int::text from vehicle_msrp_history h3 where h3.configuration_id=vc.id and h3.effective_to is null and h3.verification_status='verified'),''), ';' order by vc.id)
from manufacturers mf join models mo on mo.manufacturer_id=mf.id and mo.is_active join model_years my on my.model_id=mo.id and my.is_active
join vehicle_configurations vc on vc.model_year_id=my.id and vc.is_active
join lateral (select h.msrp, h.destination_fee fee, h.destination_included_in_msrp incl from vehicle_msrp_history h
   where h.configuration_id=vc.id and h.effective_to is null and h.verification_status='verified'
   order by h.effective_from desc nulls last, h.retrieved_at desc nulls last, h.created_at desc limit 1) m on true
where mf.shopper_visible;
