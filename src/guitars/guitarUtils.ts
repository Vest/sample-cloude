export function priceClass(price: number): string {
  if (price >= 2500) return 'cell-price-high';
  if (price >= 1500) return 'cell-price-mid';
  return 'cell-price-low';
}

export function formatPrice(price: number): string {
  return `$${price.toLocaleString()}`;
}
