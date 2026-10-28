import "server-only";

import { createServerSupabaseClient } from "@/lib/supabase/server";

import { requireAdmin } from "./auth";
import type {
  AdminCatalog,
  AdminProduct,
  CategoryRow,
  ProductRow,
  VariantRow,
} from "./types";

function groupProducts(
  categories: CategoryRow[],
  products: ProductRow[],
  variants: VariantRow[],
): AdminProduct[] {
  const categoryById = new Map(
    categories.map((category) => [category.id, category]),
  );
  const variantsByProduct = new Map<string, VariantRow[]>();

  for (const variant of variants) {
    const bucket = variantsByProduct.get(variant.product_id);

    if (bucket) {
      bucket.push(variant);
    } else {
      variantsByProduct.set(variant.product_id, [variant]);
    }
  }

  return products.map((product) => {
    const category = categoryById.get(product.category_id) ?? null;

    return {
      ...product,
      categoryName: category?.name ?? null,
      categorySlug: category?.slug ?? null,
      variants: variantsByProduct.get(product.id) ?? [],
    };
  });
}

export async function getAdminCatalog(): Promise<AdminCatalog> {
  await requireAdmin();

  const supabase = await createServerSupabaseClient();
  const [categoriesResult, productsResult, variantsResult] = await Promise.all([
    supabase
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true }),
    supabase
      .from("products")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true }),
    supabase
      .from("product_variants")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("label", { ascending: true }),
  ]);

  const failure =
    categoriesResult.error ?? productsResult.error ?? variantsResult.error;

  if (failure) {
    throw new Error(`The shop ledger could not be loaded: ${failure.message}`);
  }

  return {
    categories: categoriesResult.data ?? [],
    products: groupProducts(
      categoriesResult.data ?? [],
      productsResult.data ?? [],
      variantsResult.data ?? [],
    ),
  };
}

export async function getAdminProduct(
  id: string,
): Promise<AdminProduct | null> {
  await requireAdmin();

  const supabase = await createServerSupabaseClient();
  const [productResult, variantsResult] = await Promise.all([
    supabase.from("products").select("*").eq("id", id).maybeSingle(),
    supabase
      .from("product_variants")
      .select("*")
      .eq("product_id", id)
      .order("sort_order", { ascending: true })
      .order("label", { ascending: true }),
  ]);

  const failure = productResult.error ?? variantsResult.error;

  if (failure) {
    throw new Error(`That provision could not be loaded: ${failure.message}`);
  }

  if (!productResult.data) {
    return null;
  }

  return {
    ...productResult.data,
    categoryName: null,
    categorySlug: null,
    variants: variantsResult.data ?? [],
  };
}
