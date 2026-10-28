import type {
  Catalog,
  CatalogCategory,
  CatalogProduct,
  CatalogVariant,
  StockStatus,
} from "@/lib/catalog";
import type { Database } from "@/lib/supabase/database.types";

type CategoryRow = Database["public"]["Tables"]["categories"]["Row"];
type ProductRow = Database["public"]["Tables"]["products"]["Row"];
type VariantRow = Database["public"]["Tables"]["product_variants"]["Row"];

/**
 * Turn database rows into the shape the storefront renders. Products without a
 * shelf or a size are skipped so a half-saved row cannot break a card.
 */
export function mapCatalog(
  categoryRows: CategoryRow[],
  productRows: ProductRow[],
  variantRows: VariantRow[],
): Catalog {
  const categories: CatalogCategory[] = categoryRows.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    nameHi: row.name_hi ?? "",
    blurb: row.blurb,
  }));

  const categorySlugById = new Map(
    categories.map((category) => [category.id, category.slug]),
  );

  const orderedVariants = [...variantRows].sort(
    (left, right) =>
      left.product_id.localeCompare(right.product_id) ||
      left.sort_order - right.sort_order ||
      left.label.localeCompare(right.label),
  );

  const variantsByProduct = new Map<string, CatalogVariant[]>();
  for (const row of orderedVariants) {
    const list = variantsByProduct.get(row.product_id) ?? [];
    list.push({
      id: row.id,
      label: row.label,
      priceInr: row.price_inr,
      stockStatus: row.stock_status as StockStatus,
    });
    variantsByProduct.set(row.product_id, list);
  }

  const products: CatalogProduct[] = productRows.flatMap((row) => {
    const categorySlug = categorySlugById.get(row.category_id);
    const variants = variantsByProduct.get(row.id) ?? [];
    if (!categorySlug || variants.length === 0) return [];

    return [
      {
        id: row.id,
        slug: row.slug,
        name: row.name,
        nameHi: row.name_hi ?? "",
        tagline: row.description,
        categorySlug,
        origin: row.origin ?? "",
        isSeasonal: row.is_seasonal,
        seasonNote: row.season_note,
        image: row.images[0],
        bestSellerRank: row.best_seller_rank,
        trendingRank: row.trending_rank,
        sortOrder: row.sort_order,
        variants,
      },
    ];
  });

  return { categories, products };
}
