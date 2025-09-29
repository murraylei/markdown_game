
export const INITIAL_INVENTORY = 2000;
export const TOTAL_WEEKS = 15;
export const SALVAGE_PRICE = 25;

export const PRICES = {
  FULL: 60,
  DISCOUNT_10: 54,
  DISCOUNT_20: 48,
  DISCOUNT_40: 36,
};

export const PRICE_OPTIONS = [
  { value: PRICES.FULL, label: `$${PRICES.FULL} (0% off)` },
  { value: PRICES.DISCOUNT_10, label: `$${PRICES.DISCOUNT_10} (10% off)` },
  { value: PRICES.DISCOUNT_20, label: `$${PRICES.DISCOUNT_20} (20% off)` },
  { value: PRICES.DISCOUNT_40, label: `$${PRICES.DISCOUNT_40} (40% off)` },
];
