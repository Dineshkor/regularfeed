import { describe, expect, it } from "vitest";

import * as catalogModule from "@/lib/catalog";

const { catalogProducts, defaultVariant } = catalogModule;

describe("catalog", () => {
  it("filters categories without mutating the source", () => {
    if (!("filterCatalog" in catalogModule)) {
      expect.fail("filterCatalog is not implemented");
    }

    const before = catalogProducts.length;
    const result = catalogModule.filterCatalog(catalogProducts, "hill-honey");

    expect(result.map((product) => product.slug).sort()).toEqual([
      "buransh-honey",
      "wild-forest-honey",
    ]);
    expect(catalogProducts).toHaveLength(before);
  });

  it("returns every product for all and prefers an available variant", () => {
    if (!("filterCatalog" in catalogModule)) {
      expect.fail("filterCatalog is not implemented");
    }

    expect(catalogModule.filterCatalog(catalogProducts, "all")).toHaveLength(
      catalogProducts.length,
    );

    const buransh = catalogProducts.find(
      (product) => product.slug === "buransh-squash",
    );
    expect(buransh && defaultVariant(buransh).stockStatus).toBe("low");
  });

  it("keeps every product on a real shelf", () => {
    const categorySlugs = new Set(
      catalogModule.catalogCategories.map((category) => category.slug),
    );

    for (const product of catalogProducts) {
      expect(categorySlugs.has(product.categorySlug)).toBe(true);
    }
  });

  it("resolves the curated best-seller and seasonal lists", () => {
    const bestSellers = catalogModule.productsBySlugs(
      catalogModule.bestSellerSlugs,
    );
    const seasonal = catalogModule.productsBySlugs(
      catalogModule.seasonalProductSlugs,
    );

    expect(bestSellers).toHaveLength(catalogModule.bestSellerSlugs.length);
    expect(seasonal).toHaveLength(catalogModule.seasonalProductSlugs.length);
    expect(seasonal.every((product) => product.isSeasonal)).toBe(true);
  });
});
