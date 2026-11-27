# Deal Lantern — Black Friday Tech Deals

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/JACKETAGENT-ID/blackfriday-nurz/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/JACKETAGENT-ID/blackfriday-nurz/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

Deal Lantern is a deal finder for Black Friday tech shopping. It lists 36
laptops, phones, tablets, TVs, headphones and smart-home gadgets from Amazon,
Best Buy, Dell, Sony and the Google Store — every price checked on 27 Nov
2026 at its store or in a deals source that names the store.

What makes it useful, not just a list:

- **Search that works** — type a product, brand or store and the board narrows live.
- **Filters by category, store and minimum discount**, plus sorting by biggest
  percentage off, biggest dollar saving, or price.
- **An honest verdict on every deal** — "new low", "strong price" or "routine"
  — with the evidence written on the deal's own page, so a routine sale is
  never dressed up as a bargain.
- **Everything a shopper needs to act**: the sale price, the usual price, the
  discount, the saving, a link to the product at its store, and when the price
  was checked.

The site is plain static files under `app/` — vanilla JavaScript and CSS, no
build step, no framework, nothing loaded over the network. Serve it with
`node serve.ts` and open http://localhost:8080. It works on a desktop and on
a phone.
