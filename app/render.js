// app/render.js
// Turns deal objects into DOM. No filtering logic lives here (see filters.js) and no event wiring (see main.js) —
// this file only knows how to build nodes from data, so a card's markup has exactly one place it's defined.

import { discountPercent, formatPrice, formatChecked } from './data.js';

const STORE_CLASS = { Amazon: 'store-amazon', 'Best Buy': 'store-bestbuy', Walmart: 'store-walmart' };

/** A short human label for a verdict tier, used as the badge's visible text alongside its color. */
const TIER_LABEL = { 'new-low': 'New low', strong: 'Strong deal', routine: 'Routine', inflated: 'Inflated' };

/** Builds one <article class="deal-card"> for a deal. Pure DOM construction, no side effects. */
export function buildCard(deal) {
  const pct = discountPercent(deal);
  const card = document.createElement('article');
  card.className = 'deal-card';
  card.dataset.id = deal.id;

  const top = document.createElement('div');
  top.className = 'deal-card__top';

  const storeTag = document.createElement('span');
  storeTag.className = `store-tag ${STORE_CLASS[deal.store] ?? ''}`;
  storeTag.textContent = deal.store;

  const discountBadge = document.createElement('span');
  discountBadge.className = 'discount-badge';
  discountBadge.textContent = `-${pct}%`;

  top.append(storeTag, discountBadge);

  const name = document.createElement('h3');
  name.className = 'deal-card__name';
  name.textContent = deal.product;

  const category = document.createElement('p');
  category.className = 'deal-card__category';
  category.textContent = deal.category;

  const prices = document.createElement('div');
  prices.className = 'deal-card__prices';
  const salePrice = document.createElement('span');
  salePrice.className = 'price-sale';
  salePrice.textContent = formatPrice(deal.salePrice);
  const usualPrice = document.createElement('span');
  usualPrice.className = 'price-usual';
  usualPrice.textContent = formatPrice(deal.usualPrice);
  prices.append(salePrice, usualPrice);

  const verdict = document.createElement('p');
  verdict.className = `verdict verdict--${deal.verdictTier}`;
  const verdictBadge = document.createElement('span');
  verdictBadge.className = 'verdict__badge';
  verdictBadge.textContent = TIER_LABEL[deal.verdictTier] ?? deal.verdictTier;
  verdict.append(verdictBadge, document.createTextNode(` ${deal.verdictText}`));

  const meta = document.createElement('p');
  meta.className = 'deal-card__meta';
  meta.textContent = `Checked ${formatChecked(deal.checked)} · source: ${deal.source}`;

  const link = document.createElement('a');
  link.className = 'deal-card__link';
  link.href = deal.link;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = `View at ${deal.store} ↗`;

  card.append(top, name, category, prices, verdict, meta, link);
  return card;
}

/** Replaces `grid`'s contents with one card per deal (in the given order). */
export function renderDeals(grid, deals) {
  grid.replaceChildren(...deals.map(buildCard));
}

/** Shows or hides an "no deals match" placeholder inside `grid`, used when a filter yields zero results. */
export function renderEmptyState(container, visible) {
  container.hidden = !visible;
}

/** Updates a result-count element, e.g. "7 of 12 deals". */
export function renderCount(el, shown, total) {
  el.textContent = `Showing ${shown} of ${total} deal${total === 1 ? '' : 's'}`;
}
