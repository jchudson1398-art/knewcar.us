# Gas prices by state

Jacob, 2026-12-18: "do a quick search for the average gas/fuel cost in each state and use that as the standard on
small print" and "Say 'based off the average fuel price in Texas of $x.XX'".

- Source: AAA, State Gas Price Averages, https://gasprices.aaa.com/state-gas-price-averages/ , regular unleaded.
- The page as saved: `aaa-state-gas-price-averages-2026-12-18.html` ("Price as of 12/18/26").
- `python3 scripts/build-gas-prices.py docs/gas/<saved page>.html` writes `src/data/gas-prices.json` (51 prices, to the
  cent) and refuses unless it finds every state, DC and the page's date.
- It is one day's prices. Gas prices move every day; to refresh, save the page again and run the script.
- Used only for the gas estimate a Premium member switches on in My Numbers. A price the member types replaces it.
