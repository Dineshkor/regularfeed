import { BasketBar } from "@/components/cart/BasketBar";
import { getCatalog } from "@/lib/catalog-source";

/**
 * Hands the bar a variant-id to price map from the cached catalog. If the
 * catalog is unavailable the bar still works, it just omits the total.
 */
export async function BasketBarLoader() {
  let prices: Record<string, number> = {};

  try {
    const { products } = await getCatalog();
    prices = Object.fromEntries(
      products.flatMap((product) =>
        product.variants.map((variant) => [variant.id, variant.priceInr]),
      ),
    );
  } catch {
    // Totals return as soon as the catalog does.
  }

  return <BasketBar prices={prices} />;
}
