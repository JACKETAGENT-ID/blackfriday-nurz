// HTML rendering for the deal finder: the list view, the deal detail view, and
// one deal card. Every value is escaped before it goes into the page.

import { discountOf, savingOf } from "./filters.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const checkedAt = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

const VERDICT_CLASS = { "new low": "v-new", "strong price": "v-strong", routine: "v-routine", inflated: "v-inflated" };

export function verdictBadge(deal) {
  const cls = VERDICT_CLASS[deal.verdict] || "v-routine";
  return `<span class="verdict ${cls}">${escape(deal.verdict)}</span>`;
}

export function dealCard(deal) {
  return `<article class="card">
  <div class="card-top"><span class="cat">${escape(deal.category)}</span>${verdictBadge(deal)}</div>
  <h3><a href="#/deal/${encodeURIComponent(deal.id)}">${escape(deal.title)}</a></h3>
  <p class="store">${escape(deal.store)}</p>
  <p class="prices"><strong>${usd(deal.price)}</strong> <s>${usd(deal.was)}</s> <span class="off">${discountOf(deal)}% off</span></p>
  <p class="save">You save ${usd(savingOf(deal))}</p>
  <p class="checked">Checked ${checkedAt(deal.checked)}</p>
  <p><a class="buy" href="${escape(deal.url)}" target="_blank" rel="noopener">View at ${escape(deal.store)} &rarr;</a></p>
</article>`;
}

export function dealRows(deals) {
  if (deals.length === 0) {
    return `<p class="empty">No deal matches those filters. Loosen the discount or clear the search.</p>`;
  }
  return `<div class="grid">${deals.map(dealCard).join("")}</div>`;
}

export function dealDetail(deal) {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="cat">${escape(deal.category)}</span>${verdictBadge(deal)}</div>
  <h1>${escape(deal.title)}</h1>
  <p class="prices big"><strong>${usd(deal.price)}</strong> <s>${usd(deal.was)}</s> <span class="off">${discountOf(deal)}% off</span></p>
  <p class="save">You save ${usd(savingOf(deal))} off the usual price.</p>
  <dl>
    <dt>Store</dt><dd>${escape(deal.store)}</dd>
    <dt>Category</dt><dd>${escape(deal.category)}</dd>
    <dt>Price checked</dt><dd>${checkedAt(deal.checked)}</dd>
    <dt>Where the price was read</dt><dd>${escape(deal.source)}</dd>
    <dt>Is it really a deal?</dt><dd><strong>${escape(deal.verdict)}</strong> — ${escape(deal.note)}</dd>
  </dl>
  <p><a class="buy" href="${escape(deal.url)}" target="_blank" rel="noopener">View at ${escape(deal.store)} &rarr;</a></p>
</article>`;
}

export function notFound() {
  return `<h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
