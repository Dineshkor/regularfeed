import { describe, expect, it } from "vitest";

import { mapCatalog } from "@/lib/catalog-mapper";
import type { Database } from "@/lib/supabase/database.types";

type CategoryRow = Database["public"]["Tables"]["categories"]["Row"];
type ProductRow = Database["public"]["Tables"]["products"]["Row"];
type VariantRow = Database["public"]["Tables"]["product_variants"]["Row"];

const honeyCategoryId = "11111111-1111-4111-8111-111111111111";
const pickleCategoryId = "22222222-2222-4222-8222-222222222222";
const honeyProductId = "10000000-0000-4000-8000-000000000001";
const pickleProductId = "10000000-0000-4000-8000-000000000002";

function category(overrides: Partial<CategoryRow> = {}): CategoryRow {
  return {
    id: honeyCategoryId,
    slug: "hill-honey",
    name: "Hill Honey",
    name_hi: "पहाड़ी शहद",
    blurb: "Forest honey, bottled raw.",
    sort_order: 0,
    ...overrides,
  };
}

function product(overrides: Partial<ProductRow> = {}): ProductRow {
  return {
    id: honeyProductId,
    slug: "wild-forest-honey",
    name: "Wild Forest Honey",
    name_hi: null,
    description: "A small-batch hill honey.",
    category_id: honeyCategoryId,
    images: ["/products/wild-forest-honey.jpg"],
    origin: "Bageshwar hills",
    shelf_life: "18 months",
    storage_tips: "Keep cool.",
    is_active: true,
    is_seasonal: false,
    season_note: null,
    best_seller_rank: 1,
    trending_rank: null,
    sort_order: 3,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
    ...overrides,
  };
}

function variant(overrides: Partial<VariantRow> = {}): VariantRow {
  return {
    id: "20000000-0000-4000-8000-000000000001",
    product_id: honeyProductId,
    label: "250 g",
    price_inr: 450,
    stock_status: "in_stock",
    sort_order: 0,
    ...overrides,
  };
}

describe("mapCatalog", () => {
  it("maps rows into the storefront catalog shape", () => {
    const catalog = mapCatalog(
      [category()],
      [product()],
      [
        variant(),
        variant({
          id: "20000000-0000-4000-8000-000000000002",
          label: "500 g",
          price_inr: 850,
          stock_status: "low",
          sort_order: 1,
        }),
      ],
    );

    expect(catalog.categories).toEqual([
      {
        id: honeyCategoryId,
        slug: "hill-honey",
        name: "Hill Honey",
        nameHi: "पहाड़ी शहद",
        blurb: "Forest honey, bottled raw.",
      },
    ]);

    expect(catalog.products).toHaveLength(1);
    const [mapped] = catalog.products;

    expect(mapped).toMatchObject({
      id: honeyProductId,
      slug: "wild-forest-honey",
      name: "Wild Forest Honey",
      nameHi: "",
      tagline: "A small-batch hill honey.",
      categorySlug: "hill-honey",
      origin: "Bageshwar hills",
      isSeasonal: false,
      seasonNote: null,
      image: "/products/wild-forest-honey.jpg",
      bestSellerRank: 1,
      trendingRank: null,
      sortOrder: 3,
    });
    expect(mapped.variants).toEqual([
      { id: "20000000-0000-4000-8000-000000000001", label: "250 g", priceInr: 450, stockStatus: "in_stock" },
      { id: "20000000-0000-4000-8000-000000000002", label: "500 g", priceInr: 850, stockStatus: "low" },
    ]);
  });

  it("orders variants by sort order inside each product", () => {
    const catalog = mapCatalog(
      [category(), category({ id: pickleCategoryId, slug: "pickles", name: "Pickles" })],
      [
        product(),
        product({
          id: pickleProductId,
          slug: "galgal-pickle",
          name: "Galgal Pickle",
          category_id: pickleCategoryId,
        }),
      ],
      [
        variant({
          id: "20000000-0000-4000-8000-000000000003",
          label: "500 g",
          sort_order: 1,
        }),
        variant({
          id: "20000000-0000-4000-8000-000000000004",
          product_id: pickleProductId,
          label: "400 g",
          sort_order: 0,
        }),
        variant({
          id: "20000000-0000-4000-8000-000000000005",
          label: "250 g",
          sort_order: 0,
        }),
      ],
    );

    const honey = catalog.products.find((item) => item.slug === "wild-forest-honey");
    const pickle = catalog.products.find((item) => item.slug === "galgal-pickle");

    expect(honey?.variants.map((item) => item.label)).toEqual(["250 g", "500 g"]);
    expect(pickle?.variants.map((item) => item.label)).toEqual(["400 g"]);
  });

  it("skips products without a shelf or without a size", () => {
    const catalog = mapCatalog(
      [category()],
      [
        product(),
        product({
          id: pickleProductId,
          slug: "orphan-pickle",
          category_id: "99999999-9999-4999-8999-999999999999",
        }),
        product({
          id: "10000000-0000-4000-8000-000000000003",
          slug: "sizeless-honey",
        }),
      ],
      [variant()],
    );

    expect(catalog.products.map((item) => item.slug)).toEqual(["wild-forest-honey"]);
  });

  it("fills missing optional fields without leaking nulls", () => {
    const catalog = mapCatalog(
      [category({ name_hi: null })],
      [product({ name_hi: null, origin: null, images: [] })],
      [variant()],
    );

    expect(catalog.categories[0].nameHi).toBe("");
    expect(catalog.products[0]).toMatchObject({
      nameHi: "",
      origin: "",
      image: undefined,
    });
  });
});
