const formatter = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** Formats whole taka as "৳2,890". Uses Indian digit grouping, as is common in Bangladesh. */
export function formatPrice(amount: number): string {
  return `৳${formatter.format(Math.round(amount))}`;
}

export function discountPercent(price: number, compareAt?: number): number | null {
  if (!compareAt || compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}
