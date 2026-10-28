import type { AdminProduct, StockStatus } from "./types";

const priority: Record<StockStatus, number> = {
  in_stock: 0,
  low: 1,
  coming_soon: 2,
  out_of_stock: 3,
};

/** The most cautious state across a product's variants, for list overviews. */
export function productStockStatus(product: AdminProduct): StockStatus {
  if (product.variants.length === 0) {
    return "out_of_stock";
  }

  return product.variants.reduce<StockStatus>(
    (worst, variant) =>
      priority[variant.stock_status] > priority[worst]
        ? variant.stock_status
        : worst,
    "in_stock",
  );
}

export function productPriceRange(product: AdminProduct): {
  min: number;
  max: number;
} | null {
  if (product.variants.length === 0) {
    return null;
  }

  const prices = product.variants.map((variant) => variant.price_inr);

  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function needsAttention(product: AdminProduct): boolean {
  return !product.is_active || productStockStatus(product) !== "in_stock";
}
