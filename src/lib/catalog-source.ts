import "server-only";

import { cacheTag } from "next/cache";

import {
  catalogCategories,
  catalogProducts,
  type Catalog,
} from "@/lib/catalog";
import { mapCatalog } from "@/lib/catalog-mapper";
import { isSupabaseConfigured } from "@/lib/env";
import { createPublicSupabaseClient } from "@/lib/supabase/public";

/**
 * The storefront catalog. Once Supabase is configured the admin owns this
 * data; until then the local stand-in keeps every page renderable.
 */
export async function getCatalog(): Promise<Catalog> {
  "use cache";
  cacheTag("catalog");

  if (!isSupabaseConfigured()) {
    return { categories: catalogCategories, products: catalogProducts };
  }

  const supabase = createPublicSupabaseClient();

  const [categories, products, variants] = await Promise.all([
    supabase
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true }),
    supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true }),
    supabase
      .from("product_variants")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("label", { ascending: true }),
  ]);

  const failure = categories.error ?? products.error ?? variants.error;
  if (failure) {
    throw new Error(`The pantry could not be loaded: ${failure.message}`);
  }

  return mapCatalog(
    categories.data ?? [],
    products.data ?? [],
    variants.data ?? [],
  );
}
