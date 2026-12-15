-- Read-only. Returns the text for scripts/card-builds.txt (below its first comment line): for every card the app
-- shows that has no verified MSRP of its own but folds builds (attributes.variants, ADR-0009), each build's current
-- verified MSRP without destination, its destination charge, and the words that tell it apart. Run inside
-- BEGIN TRANSACTION READ ONLY; ... ROLLBACK; then run scripts/build-configs.py --no-download.
with cards as (
  select vc.id, vc.attributes->'variants' v
  from manufacturers mf join models mo on mo.manufacturer_id=mf.id and mo.is_active join model_years my on my.model_id=mo.id and my.is_active
  join vehicle_configurations vc on vc.model_year_id=my.id and vc.is_active
  where mf.shopper_visible and jsonb_typeof(vc.attributes->'variants')='array'
    and not exists (select 1 from vehicle_msrp_history h where h.configuration_id=vc.id and h.effective_to is null and h.verification_status='verified')
), var as (
  select c.id card, (e->>'configuration_id')::uuid vid, e from cards c, jsonb_array_elements(c.v) e where e->>'configuration_id' is not null
), priced as (
  select var.*, m.msrp, m.incl, coalesce(m.fee, (select max(h2.destination_fee) from vehicle_msrp_history h2 where h2.configuration_id=var.vid and h2.effective_to is null and h2.verification_status='verified')) fee
  from var join lateral (select h.msrp, h.destination_fee fee, h.destination_included_in_msrp incl from vehicle_msrp_history h
     where h.configuration_id=var.vid and h.effective_to is null and h.verification_status='verified'
     order by h.effective_from desc nulls last, h.retrieved_at desc nulls last, h.created_at desc limit 1) m on true
)
select string_agg(line, E'\n' order by line) from (
 select card::text||'|'||string_agg(left(vid::text,8)||','||(case when incl is true then msrp-fee else msrp end)::int||','||coalesce(fee::int::text,'')||','||coalesce(e->>'drive','')||','||coalesce(e->>'cab','')||','||replace(coalesce(e->>'box',''),',','')||','||replace(coalesce(e->>'engine',''),',',''), ';' order by (case when incl is true then msrp-fee else msrp end), vid) line
 from priced where not (incl is true and fee is null) group by card) x;
