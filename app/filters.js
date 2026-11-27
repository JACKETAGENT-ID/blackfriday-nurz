// Filtering and sorting for the deal finder. Pure functions over the deal list:
// no DOM here, so the rules can be tested on their own.

export const CATEGORIES = ["Laptops", "Audio", "TVs", "Tablets", "Phones", "Smart home"];
export const STORES = ["Amazon", "Best Buy", "Dell", "Sony", "Google Store"];
export const DISCOUNT_STEPS = [0, 20, 30, 40, 50];

export function discountOf(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savingOf(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

// state: { query, category, store, minDiscount, sort }
export function emptyState() {
  return { query: "", category: "All", store: "All", minDiscount: 0, sort: "discount" };
}

export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  const kept = deals.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountOf(d) < state.minDiscount) return false;
    if (q !== "" && !`${d.title} ${d.store} ${d.category} ${d.verdict}`.toLowerCase().includes(q)) return false;
    return true;
  });
  return sortDeals(kept, state.sort);
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === "discount") list.sort((a, b) => discountOf(b) - discountOf(a) || a.price - b.price);
  else if (sort === "saving") list.sort((a, b) => savingOf(b) - savingOf(a));
  else if (sort === "price-low") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-high") list.sort((a, b) => b.price - a.price);
  return list;
}

export function countBy(deals, key) {
  const counts = {};
  for (const d of deals) counts[d[key]] = (counts[d[key]] || 0) + 1;
  return counts;
}
