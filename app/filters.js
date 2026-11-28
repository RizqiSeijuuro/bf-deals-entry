// app/filters.js
// Pure search/filter logic over the deal list: no DOM here, so it is easy to trace (and to unit test later) in
// isolation from rendering. Every filter is additive (AND'd together) and "any"/"" means "no restriction".

import { discountPercent } from './data.js';

/** The discount-tier options the UI offers, each a minimum percent a deal's discount must meet or exceed. */
export const DISCOUNT_TIERS = [
  { id: 'any', label: 'Any discount', min: 0 },
  { id: '30', label: '30% or more', min: 30 },
  { id: '50', label: '50% or more', min: 50 },
];

/**
 * Whether a single deal matches a free-text query against its product name and store name. Case-insensitive,
 * matches on substring. An empty/whitespace-only query matches everything.
 */
export function matchesQuery(deal, query) {
  const q = query.trim().toLowerCase();
  if (q === '') return true;
  return deal.product.toLowerCase().includes(q) || deal.store.toLowerCase().includes(q);
}

/** Whether a deal matches a category filter ('all' matches everything). */
export function matchesCategory(deal, category) {
  return category === 'all' || deal.category === category;
}

/** Whether a deal matches a store filter ('all' matches everything). */
export function matchesStore(deal, store) {
  return store === 'all' || deal.store === store;
}

/** Whether a deal's computed discount meets a discount-tier id's minimum (see DISCOUNT_TIERS). */
export function matchesDiscountTier(deal, tierId) {
  const tier = DISCOUNT_TIERS.find((t) => t.id === tierId) ?? DISCOUNT_TIERS[0];
  return discountPercent(deal) >= tier.min;
}

/**
 * The subset of `deals` matching every active filter in `state`:
 *   state.query    free text, matched against product + store (matchesQuery)
 *   state.category one of CATEGORIES, or 'all'
 *   state.store    one of STORES, or 'all'
 *   state.tier     one of DISCOUNT_TIERS' ids
 * Order is preserved from the input list.
 */
export function filterDeals(deals, state) {
  return deals.filter(
    (deal) =>
      matchesQuery(deal, state.query ?? '') &&
      matchesCategory(deal, state.category ?? 'all') &&
      matchesStore(deal, state.store ?? 'all') &&
      matchesDiscountTier(deal, state.tier ?? 'any'),
  );
}
