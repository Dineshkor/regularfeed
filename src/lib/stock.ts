export const stockStatusValues = [
  "in_stock",
  "low",
  "out_of_stock",
  "coming_soon",
] as const;

export type StockStatus = (typeof stockStatusValues)[number];

export function stockLabel(status: StockStatus): string {
  switch (status) {
    case "in_stock":
      return "In stock";
    case "low":
      return "Low stock";
    case "out_of_stock":
      return "Sold out";
    case "coming_soon":
      return "Arriving soon";
  }
}

/** Anything except sold out or still arriving can go in the basket. */
export function isPurchasable(status: StockStatus): boolean {
  return status !== "out_of_stock" && status !== "coming_soon";
}
