/**
 * Explicit PKR formatter: "PKR 2,500".
 * Intl's PKR currency style renders "Rs" inconsistently across browsers and
 * Node versions, so the prefix is added by hand for predictable output.
 */
const numberFormat = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 });

export function formatPrice(amount: number): string {
  return `PKR ${numberFormat.format(Math.round(amount))}`;
}
