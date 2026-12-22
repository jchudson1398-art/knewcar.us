# knewcar.us — KnewCar website

The public site for knewcar.us: Home, Explore (search every model), a page per car with its trims, How it works + FAQ, Pricing, Privacy, Terms. Built with Astro as a static site.

## Run it locally

```
npm install
npm run dev      # http://localhost:4321
npm run build    # static files in dist/
```

## Where things are

- `src/site.ts`: prices, contact email, and the Supabase project the waitlist form uses.
- `src/pages/`: one file per page.
- `src/components/`: header, footer, phone frame, waitlist form, icons.
- `public/img/`: app screenshots, the mountain photo, and the social share image.
- `public/img/cars/`, `src/data/catalog.json`: the car snapshot the Home and Explore grids use (below).
- `public/img/app/`, `public/video/`: the app screens in the home slider and the launch video.

## Car catalog snapshot

Home, Explore and the car pages (`/cars/<make-model>/`) come from a snapshot, not a live query: the catalog tables
are not readable by logged-out visitors. `src/data/catalog.json` holds, for the 25 brands the app shows, each
model's make, latest model year, body type, powertrain, the trims of that year with their drivetrains and verified MSRP (destination excluded), and how many
configurations the app has for the model. `public/img/cars/<key>.webp` is each model's published card photo at
560px. The site shows MSRP only; no offers.

Price wording is in `src/lib/catalog.ts`: a model shows its low and high verified MSRP (the high is the dearest priced
configuration of the newest model year), a configuration shows its own, a configuration without one shows the range
of the model's other versions worded as a range, and a model with none says "MSRP not yet verified". Nothing is
estimated. Explore gets the same ranges through `/explore-data.json`.

`src/data/configs.json` holds every configuration (trim, model year, drivetrain, body) with its own photo in
`public/img/cfg/`. Only cars that are active, belong to a brand the app shows, and have a published photo are listed.
Each record carries the configuration's catalog id (`id`; its first 8 characters are the short form, and
`/config-ids.json` maps short to full), its destination charge (`dest`, null when none is recorded) and `prov` on
the few the catalog still marks provisional. `src/data/first-seen.json` holds the month each id first appeared in
a website export.

To refresh after the catalog changes:

1. Run the read-only SELECT in the header of `scripts/export-catalog.py` and save its text as
   `scripts/catalog-export.txt`.
2. `python3 scripts/export-catalog.py` writes `catalog-rows.txt`, `trims.txt`, `msrp.txt`, `trim-photos.txt`,
   `configs.txt` and `config-photos.txt` in `scripts/`, and lists saved photos that changed in
   `scripts/photo-redo.json` (pass those to the `--redo` option of the photo scripts).
   It also adds each new configuration id to `src/data/first-seen.json` with the month of the export (set `DATE`
   at the top of the script first). A month already recorded is never changed.
3. `python3 scripts/body-categories.py path/to/body_category_registry.ts` (the app repository's list) writes
   `scripts/catalog-categories.json` and `scripts/body-type-sources.txt` (which source typed each model). Where the
   app's list has no rule it uses, in order: the manufacturer's body style in the catalog
   (`scripts/catalog-body-attributes.txt`, a read-only export) or a body word in the model name; the EPA version
   names; then `scripts/body-types-reviewed.txt`, one line per model with its basis, kept by hand. A model none of
   these settles gets no body type.
4. `python3 scripts/build-catalog.py scripts/catalog-rows.txt scripts/catalog-categories.json`, then
   `python3 scripts/build-configs.py`, `python3 scripts/fetch-trim-photos.py`,
   `python3 scripts/fetch-model-photos.py --prune`, then `build-catalog.py` once more (it notes which trims have a photo).
5. `python3 scripts/build-mpg.py` for fuel economy. New electric-only or hybrid models go in the lists at the top of
   `scripts/build-catalog.py`; EPA name differences go in the tables at the top of `scripts/build-mpg.py`.

Explore does not put every card in the page. It loads `/explore-data.json` (built by `src/pages/explore-data.json.ts`
from the same snapshot) once and draws cards in the browser, 12 at first and 24 more as you scroll or press "Show more".

## Design tokens

Every size, weight, space, corner, width and colour is a CSS custom property at the top of `src/styles/global.css`.
Pages and components use the property, not a number of their own.

- Text sizes `--fs-12` to `--fs-60`: 12, 14, 16, 18, 20, 24, 32, 44, 60 px. Page headlines use `--fs-title`
  (32 to 44, fluid) and section headlines `--fs-heading` (24 to 32, fluid). Nothing is smaller than 12.
- Weights: `--fw-body` 400, `--fw-label` 600 (labels and buttons), `--fw-head` 800 (headlines and prices).
- Spacing `--sp-4` to `--sp-96`: 4, 8, 12, 16, 24, 32, 48, 64, 96 px. `--section-gap` is the one gap between
  sections: 96, or 64 on a phone.
- Corners: `--r-8` small items, `--r-12` buttons and inputs, `--r-18` cards, `--r-pill` chips and pills.
- Widths: `--w-page` 1160 for reading pages, `--w-text` 680 for long text; car grids use the full width.
- Text colours, all solid: `--text` white, `--sub` #c8ddd4 for secondary text (13.3:1 on the ground, 10.7:1 on a
  card), `--faint` #8fa89e for fine print (7.4:1 and 6.0:1), used at 12 px or larger.
- Mint (`--mint`) is only for the one main button on a screen, links, one phrase in a headline, the small label
  over a heading, and the soft tint (`--mint-soft`) that marks something as selected.
- Cards (`--card`) have no outline; inputs, chips and outlined buttons keep one (`--line`).

Shared pieces in the same file: the page heading (`.eyebrow`, `h1` or `h2` with one `.mint` phrase, `.lead`),
`.btn`, `.chip`, `.tag`, `.card`, `.step-n` (numbered steps) and `.empty-state` (Saved, Compare, Explore with no
results).

## Free site and Premium

The paid plan is called Premium everywhere a visitor sees it (it was "website upgrade"); its page is still at
`/upgrade`. Free: browse, search, every trim, verified MSRP and search by MSRP. Premium ($2.99/mo or $19.99/yr, set in
`src/site.ts` as `WEB_PLAN`): saved cars (`/saved`), compare (`/compare`), and the tax, fee and payment estimator
(`/estimate`, Texas only, using the approved Texas rule: 6.25% on price less trade-in value, $225 documentary fee
and $300 title and registration as estimates). `/sign-in` uses the same Supabase accounts as the app.

**Not finished, on purpose:** `PAYMENTS_LIVE` is false. Until RevenueCat web checkout and a server-side entitlement
check exist, Premium is a flag in the visitor's browser set by a "test access" button on `/upgrade`, and saved
and compare lists live in that browser only (`src/lib/plus.ts`). Do not treat this as access control.

## Waitlist

"Join the beta" calls `public.join_waitlist(email, zip, source)` in Supabase with the publishable (public) key.
The table and function are defined in vehicle-intelligence-platform
`supabase/migrations/20261014200000_website_waitlist.sql`. The site currently points at the Zone 2 sandbox;
switch `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in `src/site.ts` to production at launch.

## Before going live

- Privacy and Terms are live without draft notes (Jacob, 2026-10-16); an attorney review is still owed.
- Apply the waitlist migration to production and point `src/site.ts` at it.
