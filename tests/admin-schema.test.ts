import { describe, expect, it } from "vitest";

import { categorySchema, productSchema } from "@/lib/admin/schema";

const categoryId = "11111111-1111-4111-8111-111111111111";

function validProduct() {
  return {
    name: "  Wild Forest Honey  ",
    nameHi: "",
    slug: "Wild-Forest-Honey",
    categoryId,
    description: "A small-batch hill honey with a deep floral aroma.",
    images:
      "/products/wild-forest-honey.jpg\nhttps://demo.supabase.co/storage/v1/object/public/media/products/honey.jpg",
    origin: "  Bageshwar hills  ",
    shelfLife: "",
    storageTips: "  Store in a cool, dry place. ",
    seasonNote: "",
    isActive: "on",
    bestSellerRank: " 2 ",
    trendingRank: " 1 ",
    sortOrder: "",
    variants: [
      { label: " 250 g ", priceInr: "₹ 450", stockStatus: "in_stock" },
      { label: "500 g", priceInr: "1,450", stockStatus: "coming_soon" },
    ],
  };
}

describe("productSchema", () => {
  it("normalises editor form values into product input", () => {
    const parsed = productSchema.parse(validProduct());

    expect(parsed).toMatchObject({
      name: "Wild Forest Honey",
      nameHi: null,
      slug: "wild-forest-honey",
      categoryId,
      origin: "Bageshwar hills",
      shelfLife: null,
      storageTips: "Store in a cool, dry place.",
      seasonNote: null,
      isActive: true,
      isSeasonal: false,
      bestSellerRank: 2,
      trendingRank: 1,
      sortOrder: 0,
      images: [
        "/products/wild-forest-honey.jpg",
        "https://demo.supabase.co/storage/v1/object/public/media/products/honey.jpg",
      ],
    });
    expect(parsed.variants).toEqual([
      { label: "250 g", priceInr: 450, stockStatus: "in_stock" },
      { label: "500 g", priceInr: 1450, stockStatus: "coming_soon" },
    ]);
  });

  it("rejects two variants sharing a label regardless of case", () => {
    const result = productSchema.safeParse({
      ...validProduct(),
      variants: [
        { label: "250 g", priceInr: "450", stockStatus: "in_stock" },
        { label: "250 G", priceInr: "800", stockStatus: "out_of_stock" },
      ],
    });

    expect(result.success).toBe(false);
    if (result.success) {
      return;
    }

    const issue = result.error.issues.find(
      (item) => item.path[0] === "variants" && item.path[1] === 1,
    );
    expect(issue?.message).toBe("Two variants cannot share a label.");
  });

  it("only accepts site paths or public Supabase Storage images", () => {
    const rejected = [
      "https://example.com/honey.jpg",
      "http://demo.supabase.co/storage/v1/object/public/media/honey.jpg",
      "//cdn.example.com/honey.jpg",
      "products/honey.jpg",
    ];

    for (const image of rejected) {
      const result = productSchema.safeParse({
        ...validProduct(),
        images: image,
      });

      expect(result.success, image).toBe(false);
      if (!result.success) {
        expect(
          result.error.issues.some((issue) => issue.path[0] === "images"),
        ).toBe(true);
      }
    }
  });

  it("rejects missing shelves, malformed slugs, and thin descriptions", () => {
    const result = productSchema.safeParse({
      ...validProduct(),
      categoryId: "",
      slug: "Hill Honey",
      description: "Too short",
      variants: [],
    });

    expect(result.success).toBe(false);
    if (result.success) {
      return;
    }

    const fields = new Set(result.error.issues.map((issue) => issue.path[0]));
    expect(fields).toContain("categoryId");
    expect(fields).toContain("slug");
    expect(fields).toContain("description");
    expect(fields).toContain("variants");
  });

  it("rejects prices that are not whole rupees", () => {
    const result = productSchema.safeParse({
      ...validProduct(),
      variants: [{ label: "250 g", priceInr: "450.50", stockStatus: "low" }],
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(
        result.error.issues.some((issue) => issue.path.includes("priceInr")),
      ).toBe(true);
    }
  });
});

describe("categorySchema", () => {
  it("defaults order and clears optional text", () => {
    const parsed = categorySchema.parse({
      name: "  Hill Honey ",
      slug: "hill-honey",
      blurb: "   ",
    });

    expect(parsed).toEqual({
      name: "Hill Honey",
      nameHi: null,
      slug: "hill-honey",
      blurb: null,
      sortOrder: 0,
    });
  });

  it("rejects slugs with spaces", () => {
    const result = categorySchema.safeParse({
      name: "Hill Honey",
      slug: "hill honey",
    });

    expect(result.success).toBe(false);
  });
});
