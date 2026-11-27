// Wiring for the deal finder: hash routes, the toolbar (search, category, store,
// discount, sort), and re-rendering the list as the shopper types or picks.
// Routes: #/ the list, #/deal/<id> one deal. window.__shotReady tells a
// screenshot script when the page has finished rendering.

import { deals } from "./deals.js";
import { CATEGORIES, STORES, DISCOUNT_STEPS, applyFilters, discountOf, emptyState } from "./filters.js";
import { dealDetail, dealRows, notFound } from "./render.js";

const app = document.getElementById("app");
const state = emptyState();

function option(value, label, selected) {
  return `<option value="${value}"${value === selected ? " selected" : ""}>${label}</option>`;
}

function toolbar(count) {
  return `<div class="toolbar" role="search">
  <label class="search">Search deals <input id="q" type="search" placeholder="Try “MacBook”, “OLED” or “Sony”…" value="${state.query.replace(/"/g, "&quot;")}"></label>
  <label>Category <select id="cat"><option value="All">All categories</option>${CATEGORIES.map((c) => option(c, c, state.category)).join("")}</select></label>
  <label>Store <select id="store"><option value="All">All stores</option>${STORES.map((s) => option(s, s, state.store)).join("")}</select></label>
  <label>Min. discount <select id="disc">${DISCOUNT_STEPS.map((d) => option(String(d), d === 0 ? "Any discount" : `${d}% off or more`, String(state.minDiscount))).join("")}</select></label>
  <label>Sort <select id="sort">
    ${option("discount", "Biggest % off", state.sort)}
    ${option("saving", "Biggest saving ($)", state.sort)}
    ${option("price-low", "Price: low to high", state.sort)}
    ${option("price-high", "Price: high to low", state.sort)}
  </select></label>
</div>
<p class="count" id="count">${count} of ${deals.length} deals — biggest discount first. Prices checked 27 Nov 2026 (UTC).</p>`;
}

function renderList() {
  const shown = applyFilters(deals, state);
  document.title = "Deal Lantern — Black Friday Tech Deals";
  app.innerHTML = `<h1>Black Friday tech deals, checked today</h1>
<p class="intro">36 laptops, phones, tablets, TVs, headphones and smart-home gadgets from Amazon, Best Buy, Dell, Sony and the Google Store — each price read at its store or in a deals source that names the store, on 27 Nov 2026. Every card carries an honest verdict: a new low, a strong price, or a routine sale.</p>
${toolbar(shown.length)}
<div id="results">${dealRows(shown)}</div>
<p class="fine">Prices move during Black Friday week — always confirm the price at the store before you buy. Store links open the product search at that store.</p>`;
  const q = document.getElementById("q");
  q.addEventListener("input", () => {
    state.query = q.value;
    refreshResults();
  });
  document.getElementById("cat").addEventListener("change", (e) => {
    state.category = e.target.value;
    refreshResults();
  });
  document.getElementById("store").addEventListener("change", (e) => {
    state.store = e.target.value;
    refreshResults();
  });
  document.getElementById("disc").addEventListener("change", (e) => {
    state.minDiscount = Number(e.target.value);
    refreshResults();
  });
  document.getElementById("sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    refreshResults();
  });
  q.focus();
}

function refreshResults() {
  const shown = applyFilters(deals, state);
  document.getElementById("results").innerHTML = dealRows(shown);
  document.getElementById("count").textContent =
    `${shown.length} of ${deals.length} deals — biggest discount first. Prices checked 27 Nov 2026 (UTC).`;
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Deal Lantern`;
    app.innerHTML = found ? dealDetail(found) : notFound();
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
