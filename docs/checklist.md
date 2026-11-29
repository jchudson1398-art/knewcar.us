# Jacob's checklist

Started 2026-11-29. One place for everything on Jacob's list, so nothing has to be asked twice.

How it works: items are worked in order. Each has one mark:

- **Not started**
- **In progress**
- **Waiting on Jacob**: needs a decision, a file or an answer from him
- **Done**: on the Vercel preview and Jacob has said it is right

An item is only marked Done after Jacob confirms it. New items go on the bottom with the next number. Anything
flagged along the way also goes in `docs/launch-flags.md`.

| # | Item (Jacob's words, shortened) | What it means in practice | Kind | Mark |
|---|---|---|---|---|
| 1 | "Explore your options" should open the page in a shuffled order like the home page, with a drop-down to sort by price, A to Z and so on. | Done 2026-11-29: Explore now opens shuffled, in a fresh order on every visit that stays put while filtering. The sort drop-down has Shuffled, Make and model A to Z, Z to A, MSRP low to high, MSRP high to low. Links that ask for an order (for example "Search by price" on slide 2, which opens low to high) still work. | Build | Waiting on Jacob (check it on the Vercel preview) |
| 2 | Clicking a card: in the by-model view, show a little info (MSRP range, then the model underneath); otherwise flip the card to show some details about the vehicle. | Done 2026-11-29 on the home page and Explore. Models view: a click still opens the model's page. Configurations view: clicking the photo or the name flips the card over in place. The back shows the year, make, model, trim and drivetrain, then MSRP, drivetrain, body (when known), type, fuel (when known) and the price range of every configuration of that model, a note that MSRP excludes destination, a link "All N (model) configurations", and a Back button. Only one card is flipped at a time; Escape flips it back. Only facts the site already holds are shown; MPG or range can go on the back once item 3 is settled. | Build | Waiting on Jacob (check it on the Vercel preview) |
| 3 | How hard is it to add MPG and range? Brainstorm adding it to the website (v1) and maybe the app. | Find out what fuel economy and EV range data exists or can be sourced officially, and propose how it would show on the site and the app. | Brainstorm | Not started |
| 4 | Brainstorm a description for the model pages: why people buy it, pros and cons. | Propose what goes on each model page and where the words would come from, without inventing facts. | Brainstorm | Not started |
| 5 | Look into adding Consumer Reports links. | Find out what Consumer Reports allows (links, ratings, terms of use) and propose how to show it. | Research | Not started |
| 6 | Look into an AWD / FWD filter. | Done 2026-11-29 on Explore: the "All-wheel drive" button is replaced by a drivetrain row: All drivetrains, AWD, 4WD, FWD, RWD. It works in both views (in Models view a model matches if any of its builds has that drivetrain), and old links with ?awd=1 still open AWD. 93 builds with no drivetrain on record but "4x4" in the manufacturer's trim name are now counted as 4WD. 302 builds still have no drivetrain on record (mostly heavy-duty trucks, Jeeps, Corvettes, vans); they are left out of a drivetrain filter and the results line says how many (flag F-33). Not added to the home page (it has no type chips either); say if it should be. | Build | Waiting on Jacob (check it on the Vercel preview) |
| 7 | Find out why the HR-V photos look funny and compressed. | Done 2026-11-29. Cause: the HR-V photos in the catalog are a wider shape (1672 x 941) than nearly all others (1448 x 1086), and when they were copied into the site every photo was resized into the same 4:3 box, which squeezed the HR-V sideways. Found the same problem, smaller, on the Jeep Cherokee (as squeezed as the HR-V), Honda Prelude, Civic, Jeep Wrangler, Toyota Highlander, Sienna and one Tacoma. All of them were saved again from the originals, trimmed evenly at the sides to 4:3 instead of squeezed: 40 configuration photos, 37 trim photos and 8 model photos. The two photo scripts now always trim instead of squeeze, so it cannot happen again. | Fix | Waiting on Jacob (check it on the Vercel preview) |
| 8 | In the app section below the cars ("Live in Texas? Get the app"), the display changes size between steps 1 to 4 and 5 to 8, so the button moves. Make it one size. | Cause: the headline for steps 5 to 8 is longer, so the whole section grew about 110 px on computers (34 px on phones) and pushed the phone display and the button down. Fixed 2026-11-29: both headlines now share one spot, so the section is always as tall as the longer one. Measured at all eight steps on computer, tablet and phone sizes: no movement. | Fix | Waiting on Jacob (check it on the Vercel preview) |
| 9 | Work on the Saved page and what the experience looks like with the premium subscription. | Design what Saved looks like free versus Premium (saving, comparing, cost estimates), before payments are live. | Design | Not started |
