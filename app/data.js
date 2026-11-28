// app/data.js
// The 12 researched, sourced Black Friday 2026 deals this site shows. Nothing here is invented: every price,
// store, source and "checked" date was supplied as already-verified research. If a future edit adds a deal,
// it must carry the same five facts (store, sale price, usual price, source, checked date) or it does not belong.
//
// verdictTier is a coarse bucket derived from each deal's own verdict text, used only to color-code the badge:
//   'new-low'  — described as a new low / all-time low / lowest price (ever or in months)
//   'strong'   — a strong discount, clearly below typical, but not asserted as a new low
//   'routine'  — a real discount that is modest or "routine", not a standout
//   'inflated' — reserved for a deal whose "sale" isn't meaningfully below typical (none of the 12 below are this)
// The bucket never overrides the verdict text shown on the card; it only picks which color the badge gets.

export const CATEGORIES = ['Audio', 'Tech Accessories', 'Storage', 'TVs', 'Gaming', 'Phones', 'Monitors', 'Laptops', 'Home'];
export const STORES = ['Amazon', 'Best Buy', 'Walmart'];

export const DEALS = [
  {
    id: 'airpods-pro-3',
    product: 'Apple AirPods Pro 3',
    store: 'Amazon',
    category: 'Audio',
    salePrice: 149.99,
    usualPrice: 249.99,
    verdictText: 'Lowest price in over 3 months',
    verdictTier: 'new-low',
    source: '9to5toys.com Black Friday Hub',
    checked: '2026-11-28',
    link: 'https://www.amazon.com/blackfriday',
  },
  {
    id: 'airtag',
    product: 'Apple AirTag',
    store: 'Amazon',
    category: 'Tech Accessories',
    salePrice: 18.99,
    usualPrice: 29.99,
    verdictText: 'Lowest price ever',
    verdictTier: 'new-low',
    source: 'NBC Select (nbcnews.com/select)',
    checked: '2026-11-28',
    link: 'https://www.amazon.com/blackfriday',
  },
  {
    id: 'samsung-9100-pro-2tb',
    product: 'Samsung 9100 PRO 2TB PCIe 5.0 SSD',
    store: 'Best Buy',
    category: 'Storage',
    salePrice: 349.99,
    usualPrice: 679.97,
    verdictText: 'Strong price, well below typical',
    verdictTier: 'strong',
    source: 'PCGuide (pcguide.com)',
    checked: '2026-11-28',
    link: 'https://www.bestbuy.com',
  },
  {
    id: 'lg-c6-77-oled',
    product: 'LG 77" C6 OLED 4K TV',
    store: 'Best Buy',
    category: 'TVs',
    salePrice: 1899.99,
    usualPrice: 2499.99,
    verdictText: 'Solid discount, not an all-time low',
    verdictTier: 'routine',
    source: 'PCGuide',
    checked: '2026-11-28',
    link: 'https://www.bestbuy.com',
  },
  {
    id: 'sony-bravia-6-77-oled',
    product: 'Sony 77" BRAVIA 6 OLED 4K TV',
    store: 'Best Buy',
    category: 'TVs',
    salePrice: 1798.0,
    usualPrice: 2999.99,
    verdictText: 'New low for this model',
    verdictTier: 'new-low',
    source: 'PCGuide',
    checked: '2026-11-28',
    link: 'https://www.bestbuy.com',
  },
  {
    id: 'switch2-mario-kart-bundle',
    product: 'Nintendo Switch 2 + Mario Kart World bundle',
    store: 'Walmart',
    category: 'Gaming',
    salePrice: 499.0,
    usualPrice: 549.99,
    verdictText: 'Routine sale, modest discount',
    verdictTier: 'routine',
    source: 'PCGuide',
    checked: '2026-11-28',
    link: 'https://www.walmart.com',
  },
  {
    id: 'galaxy-s26-ultra-256',
    product: 'Samsung Galaxy S26 Ultra 256GB',
    store: 'Best Buy',
    category: 'Phones',
    salePrice: 949.99,
    usualPrice: 1399.99,
    verdictText: 'Strong carrier-free discount',
    verdictTier: 'strong',
    source: 'PCGuide',
    checked: '2026-11-28',
    link: 'https://www.bestbuy.com',
  },
  {
    id: 'acer-predator-x32x',
    product: 'Acer Predator X32 X 32" 4K QD-OLED 240Hz monitor',
    store: 'Best Buy',
    category: 'Monitors',
    salePrice: 649.99,
    usualPrice: 999.99,
    verdictText: 'New low, strong deal',
    verdictTier: 'new-low',
    source: 'PCGuide',
    checked: '2026-11-28',
    link: 'https://www.bestbuy.com',
  },
  {
    id: 'logitech-g502-x',
    product: 'Logitech G502 X gaming mouse',
    store: 'Best Buy',
    category: 'Gaming',
    salePrice: 39.99,
    usualPrice: 99.99,
    verdictText: 'Lowest price in months',
    verdictTier: 'new-low',
    source: 'PCGuide',
    checked: '2026-11-28',
    link: 'https://www.bestbuy.com',
  },
  {
    id: 'macbook-air-m5-13',
    product: '13-inch M5 MacBook Air 16GB/1TB',
    store: 'Amazon',
    category: 'Laptops',
    salePrice: 1199.0,
    usualPrice: 1599.0,
    verdictText: 'Strong price, $400 off',
    verdictTier: 'strong',
    source: '9to5toys.com Black Friday Hub',
    checked: '2026-11-28',
    link: 'https://www.amazon.com/blackfriday',
  },
  {
    id: 'macbook-pro-m6-14',
    product: '14-inch M6 MacBook Pro 16GB/1TB',
    store: 'Amazon',
    category: 'Laptops',
    salePrice: 1749.0,
    usualPrice: 1999.0,
    verdictText: 'All-time low for this model',
    verdictTier: 'new-low',
    source: '9to5toys.com Black Friday Hub',
    checked: '2026-11-28',
    link: 'https://www.amazon.com/blackfriday',
  },
  {
    id: 'energizer-aa-36pack',
    product: 'Energizer AA Batteries (36-pack)',
    store: 'Amazon',
    category: 'Home',
    salePrice: 14.99,
    usualPrice: 19.99,
    verdictText: 'Lowest price in over 3 months',
    verdictTier: 'new-low',
    source: 'NBC Select',
    checked: '2026-11-28',
    link: 'https://www.amazon.com/blackfriday',
  },
];

/** The discount percentage for a deal, computed from its two prices and rounded to the nearest whole percent. */
export function discountPercent(deal) {
  return Math.round((1 - deal.salePrice / deal.usualPrice) * 100);
}

/** A price formatted as US currency, e.g. 1199 -> "$1,199.00". */
export function formatPrice(amount) {
  return amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

/** A checked ISO date ("2026-11-28") formatted for display, e.g. "Nov 28, 2026". */
export function formatChecked(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}
