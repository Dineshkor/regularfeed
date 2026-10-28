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
    expect(buransh && defaultVariant(buransh).stockStatus).toBe("coming_soon");
  });

  it("keeps every product on a real shelf", () => {
    const categorySlugs = new Set(
      catalogModule.catalogCategories.map((category) => category.slug),
    );

    for (const product of catalogProducts) {
      expect(categorySlugs.has(product.categorySlug)).toBe(true);
    }
  });

  it("orders the hot list by the counter's rank", () => {
    const hot = catalogModule.hotList(catalogProducts);

    expect(hot.length).toBeGreaterThan(0);
    expect(hot.length).toBeLessThanOrEqual(6);
    expect(hot.every((product) => typeof product.trendingRank === "number")).toBe(
      true,
    );
    expect(hot.map((product) => product.trendingRank)).toEqual(
      [...hot].map((product) => product.trendingRank).sort((a, b) => a! - b!),
    );
    expect(
      catalogModule
        .filterCatalog(catalogProducts, "hot")
        .map((product) => product.slug),
    ).toEqual(hot.map((product) => product.slug));
  });

  it("resolves ranked best sellers and the seasonal shelf", () => {
    const ranked = catalogModule.bestSellers(catalogProducts);
    const seasonal = catalogModule.seasonalShelf(catalogProducts);

    expect(ranked).toHaveLength(4);
    expect(
      ranked.map((product) => product.bestSellerRank),
    ).toEqual([1, 2, 3, 4]);
    expect(seasonal.length).toBeGreaterThan(0);
    expect(seasonal.length).toBeLessThanOrEqual(3);
    expect(seasonal.every((product) => product.isSeasonal)).toBe(true);
  });

  it("treats sold-out and arriving-soon variants as unpurchasable", () => {
    expect(catalogModule.isPurchasable("in_stock")).toBe(true);
    expect(catalogModule.isPurchasable("low")).toBe(true);
    expect(catalogModule.isPurchasable("out_of_stock")).toBe(false);
    expect(catalogModule.isPurchasable("coming_soon")).toBe(false);
  });
});
