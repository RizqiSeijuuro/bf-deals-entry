// app/main.js
// Wires the static controls in index.html to the pure filter logic (filters.js) and the pure DOM builders
// (render.js) over the fixed deal list (data.js). This is the only file that touches `document` for events.

import { DEALS } from './data.js';
import { filterDeals, DISCOUNT_TIERS } from './filters.js';
import { renderDeals, renderEmptyState, renderCount } from './render.js';

const state = { query: '', category: 'all', store: 'all', tier: 'any' };

const grid = document.getElementById('deal-grid');
const emptyState = document.getElementById('empty-state');
const countEl = document.getElementById('result-count');
const searchInput = document.getElementById('search-input');
const clearButton = document.getElementById('clear-filters');

/** Re-runs the current filter state over DEALS and re-renders the grid, count and empty state. */
function update() {
  const shown = filterDeals(DEALS, state);
  renderDeals(grid, shown);
  renderCount(countEl, shown.length, DEALS.length);
  renderEmptyState(emptyState, shown.length === 0);
}

/** Wires a group of `[data-filter-group]` buttons so clicking one sets `state[key]` to its `data-value` and
 *  toggles the `is-active` class, leaving exactly one button active at a time. */
function wireButtonGroup(groupEl, key) {
  const buttons = [...groupEl.querySelectorAll('button')];
  for (const button of buttons) {
    button.addEventListener('click', () => {
      state[key] = button.dataset.value;
      for (const b of buttons) b.classList.toggle('is-active', b === button);
      update();
    });
  }
}

function init() {
  // Build the discount-tier buttons from filters.js's own list, so the UI can never drift from the logic.
  const tierGroup = document.getElementById('tier-filters');
  for (const tier of DISCOUNT_TIERS) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.value = tier.id;
    button.textContent = tier.label;
    if (tier.id === state.tier) button.classList.add('is-active');
    tierGroup.append(button);
  }

  wireButtonGroup(document.getElementById('category-filters'), 'category');
  wireButtonGroup(document.getElementById('store-filters'), 'store');
  wireButtonGroup(tierGroup, 'tier');

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value;
    update();
  });

  clearButton.addEventListener('click', () => {
    state.query = '';
    state.category = 'all';
    state.store = 'all';
    state.tier = 'any';
    searchInput.value = '';
    for (const group of [document.getElementById('category-filters'), document.getElementById('store-filters'), tierGroup]) {
      const buttons = [...group.querySelectorAll('button')];
      for (const b of buttons) b.classList.toggle('is-active', b.dataset.value === 'all' || b.dataset.value === 'any');
    }
    update();
  });

  update();
}

init();
