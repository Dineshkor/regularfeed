import type { CatalogProduct, CatalogVariant } from "@/lib/catalog";
import type { CartItem } from "@/lib/store/cart";

export type CartLine = {
  variantId: string;
  qty: number;
  product: CatalogProduct;
  variant: CatalogVariant;
  lineTotalInr: number;
};

/** Join stored cart ids with the catalog so prices always come from the source of truth. */
export function resolveCartLines(
  items: CartItem[],
  products: CatalogProduct[],
): CartLine[] {
  const index = new Map<
    string,
    { product: CatalogProduct; variant: CatalogVariant }
  >();

  for (const product of products) {
    for (const variant of product.variants) {
      index.set(variant.id, { product, variant });
    }
  }

  return items.flatMap((item) => {
    const match = index.get(item.variantId);
    if (!match || item.qty <= 0) return [];

    return [
      {
        variantId: item.variantId,
        qty: item.qty,
        product: match.product,
        variant: match.variant,
        lineTotalInr: match.variant.priceInr * item.qty,
      },
    ];
  });
}

export function cartSubtotal(lines: CartLine[]): number {
  return lines.reduce((total, line) => total + line.lineTotalInr, 0);
}