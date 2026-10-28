"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/admin/auth";
import { categorySchema, productSchema } from "@/lib/admin/schema";
import type {
  AdminActionState,
  QuickActionResult,
  StockStatus,
} from "@/lib/admin/types";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { stockStatusValues } from "@/lib/stock";

const failedMessage =
  "The change did not reach the shelves. Check the connection and try again.";

function readVariants(formData: FormData) {
  const ids = formData.getAll("variantId").map(String);
  const labels = formData.getAll("variantLabel").map(String);
  const prices = formData.getAll("variantPrice").map(String);
  const stocks = formData.getAll("variantStock").map(String);
  const count = Math.max(labels.length, prices.length, stocks.length);

  return Array.from({ length: count }, (_, index) => ({
    id: ids[index]?.trim() || undefined,
    label: labels[index] ?? "",
    priceInr: prices[index] ?? "",
    stockStatus: stocks[index] ?? "in_stock",
  }));
}

export async function saveProduct(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  await requireAdmin();

  const parsed = productSchema.safeParse({
    id: formData.get("id") || undefined,
    name: formData.get("name"),
    nameHi: formData.get("nameHi"),
    slug: formData.get("slug"),
    categoryId: formData.get("categoryId"),
    description: formData.get("description"),
    images: formData.get("images") ?? "",
    origin: formData.get("origin"),
    shelfLife: formData.get("shelfLife"),
    storageTips: formData.get("storageTips"),
    seasonNote: formData.get("seasonNote"),
    isActive: formData.get("isActive"),
    isSeasonal: formData.get("isSeasonal"),
    bestSellerRank: formData.get("bestSellerRank"),
    trendingRank: formData.get("trendingRank"),
    sortOrder: formData.get("sortOrder"),
    variants: readVariants(formData),
  });

  if (!parsed.success) {
    const flattened = parsed.error.flatten();
    const variantIssue = parsed.error.issues.find((issue) =>
      issue.path[0] === "variants",
    );

    return {
      status: "error",
      message: flattened.formErrors[0],
      fieldErrors: {
        name: flattened.fieldErrors.name?.[0],
        nameHi: flattened.fieldErrors.nameHi?.[0],
        slug: flattened.fieldErrors.slug?.[0],
        categoryId: flattened.fieldErrors.categoryId?.[0],
        description: flattened.fieldErrors.description?.[0],
        images: flattened.fieldErrors.images?.[0],
        bestSellerRank: flattened.fieldErrors.bestSellerRank?.[0],
        trendingRank: flattened.fieldErrors.trendingRank?.[0],
        sortOrder: flattened.fieldErrors.sortOrder?.[0],
        seasonNote: flattened.fieldErrors.seasonNote?.[0],
        shelfLife: flattened.fieldErrors.shelfLife?.[0],
        storageTips: flattened.fieldErrors.storageTips?.[0],
        origin: flattened.fieldErrors.origin?.[0],
        variants: variantIssue?.message,
      },
    };
  }

  const input = parsed.data;
  const supabase = await createServerSupabaseClient();

  const productPayload = {
    name: input.name,
    name_hi: input.nameHi,
    slug: input.slug,
    category_id: input.categoryId,
    description: input.description,
    images: input.images,
    origin: input.origin,
    shelf_life: input.shelfLife,
    storage_tips: input.storageTips,
    season_note: input.seasonNote,
    is_active: input.isActive,
    is_seasonal: input.isSeasonal,
    best_seller_rank: input.bestSellerRank,
    trending_rank: input.trendingRank,
    sort_order: input.sortOrder,
  };

  let productId = input.id;

  if (productId) {
    const { data, error } = await supabase
      .from("products")
      .update(productPayload)
      .eq("id", productId)
      .select("id")
      .maybeSingle();

    if (error) {
      if (error.code === "23505") {
        return {
          status: "error",
          fieldErrors: {
            slug: "That slug is already used by another provision.",
          },
        };
      }

      console.error("Product update failed", error);
      return { status: "error", message: failedMessage };
    }

    if (!data) {
      return {
        status: "error",
        message: "That provision is no longer in the ledger.",
      };
    }
  } else {
    const { data, error } = await supabase
      .from("products")
      .insert(productPayload)
      .select("id")
      .single();

    if (error) {
      if (error.code === "23505") {
        return {
          status: "error",
          fieldErrors: {
            slug: "That slug is already used by another provision.",
          },
        };
      }

      console.error("Product insert failed", error);
      return { status: "error", message: failedMessage };
    }

    productId = data.id;
  }

  const { data: currentVariants, error: currentError } = await supabase
    .from("product_variants")
    .select("id")
    .eq("product_id", productId);

  if (currentError) {
    console.error("Variant read failed", currentError);
    return { status: "error", message: failedMessage };
  }

  const allowedIds = new Set(currentVariants.map((variant) => variant.id));
  const submittedIds = new Set(
    input.variants
      .map((variant) => variant.id)
      .filter(
        (id): id is string => typeof id === "string" && allowedIds.has(id),
      ),
  );

  for (const [index, variant] of input.variants.entries()) {
    const sortOrder = index * 10;

    if (variant.id && submittedIds.has(variant.id)) {
      const { error } = await supabase
        .from("product_variants")
        .update({
          label: variant.label,
          price_inr: variant.priceInr,
          stock_status: variant.stockStatus,
          sort_order: sortOrder,
        })
        .eq("id", variant.id)
        .eq("product_id", productId);

      if (error) {
        console.error("Variant update failed", error);

        return {
          status: "error",
          fieldErrors: {
            variants:
              error.code === "23505"
                ? "Two variants cannot share a label."
                : "A variant could not be saved. Check the label and price.",
          },
        };
      }

      continue;
    }

    const { error } = await supabase.from("product_variants").insert({
      product_id: productId,
      label: variant.label,
      price_inr: variant.priceInr,
      stock_status: variant.stockStatus,
      sort_order: sortOrder,
    });

    if (error) {
      console.error("Variant insert failed", error);

      return {
        status: "error",
        fieldErrors: {
          variants:
            error.code === "23505"
              ? "Two variants cannot share a label."
              : "A variant could not be added. Check the label and price.",
        },
      };
    }
  }

  const removedIds = [...allowedIds].filter((id) => !submittedIds.has(id));

  if (removedIds.length > 0) {
    const { error } = await supabase
      .from("product_variants")
      .delete()
      .in("id", removedIds);

    if (error) {
      console.error("Variant delete failed", error);
      return { status: "error", message: failedMessage };
    }
  }

  updateTag("catalog");
  redirect(`/admin/products/${productId}?saved=1`);
}

export async function saveCategory(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  await requireAdmin();

  const parsed = categorySchema.safeParse({
    id: formData.get("id") || undefined,
    name: formData.get("name"),
    nameHi: formData.get("nameHi"),
    slug: formData.get("slug"),
    blurb: formData.get("blurb"),
    sortOrder: formData.get("sortOrder"),
  });

  if (!parsed.success) {
    const flattened = parsed.error.flatten();

    return {
      status: "error",
      message: flattened.formErrors[0],
      fieldErrors: {
        name: flattened.fieldErrors.name?.[0],
        nameHi: flattened.fieldErrors.nameHi?.[0],
        slug: flattened.fieldErrors.slug?.[0],
        blurb: flattened.fieldErrors.blurb?.[0],
        sortOrder: flattened.fieldErrors.sortOrder?.[0],
      },
    };
  }

  const input = parsed.data;
  const supabase = await createServerSupabaseClient();
  const payload = {
    name: input.name,
    name_hi: input.nameHi,
    slug: input.slug,
    blurb: input.blurb ?? "",
    sort_order: input.sortOrder,
  };

  if (input.id) {
    const { data, error } = await supabase
      .from("categories")
      .update(payload)
      .eq("id", input.id)
      .select("id")
      .maybeSingle();

    if (error) {
      if (error.code === "23505") {
        return {
          status: "error",
          fieldErrors: { slug: "That slug is already used by another shelf." },
        };
      }

      console.error("Category update failed", error);
      return { status: "error", message: failedMessage };
    }

    if (!data) {
      return { status: "error", message: "That shelf is no longer in the ledger." };
    }
  } else {
    const { error } = await supabase.from("categories").insert(payload);

    if (error) {
      if (error.code === "23505") {
        return {
          status: "error",
          fieldErrors: { slug: "That slug is already used by another shelf." },
        };
      }

      console.error("Category insert failed", error);
      return { status: "error", message: failedMessage };
    }
  }

  updateTag("catalog");
  redirect("/admin/categories?saved=1");
}

export async function setProductStock(
  productId: string,
  stockStatus: StockStatus,
): Promise<QuickActionResult> {
  await requireAdmin();

  if (!stockStatusValues.includes(stockStatus)) {
    return { ok: false, message: "That stock state is not recognised." };
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from("product_variants")
    .update({ stock_status: stockStatus })
    .eq("product_id", productId);

  if (error) {
    console.error("Stock update failed", error);
    return { ok: false, message: failedMessage };
  }

  updateTag("catalog");
  refresh();

  return { ok: true };
}

export async function setProductVisibility(
  productId: string,
  isActive: boolean,
): Promise<QuickActionResult> {
  await requireAdmin();

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from("products")
    .update({ is_active: isActive })
    .eq("id", productId);

  if (error) {
    console.error("Visibility update failed", error);
    return { ok: false, message: failedMessage };
  }

  updateTag("catalog");
  refresh();

  return { ok: true };
}

export async function deleteProduct(
  productId: string,
): Promise<QuickActionResult> {
  await requireAdmin();

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from("products")
    .delete()
    .eq("id", productId);

  if (error) {
    console.error("Product delete failed", error);
    return {
      ok: false,
      message:
        "That provision could not be deleted. Check the connection and try again.",
    };
  }

  updateTag("catalog");
  refresh();

  return { ok: true };
}

export async function deleteCategory(
  categoryId: string,
): Promise<QuickActionResult> {
  await requireAdmin();

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from("categories")
    .delete()
    .eq("id", categoryId);

  if (error) {
    console.error("Category delete failed", error);

    if (error.code === "23503") {
      return {
        ok: false,
        message:
          "That shelf still holds provisions. Move or delete them before removing it.",
      };
    }

    return {
      ok: false,
      message:
        "That shelf could not be deleted. Check the connection and try again.",
    };
  }

  updateTag("catalog");
  refresh();

  return { ok: true };
}
