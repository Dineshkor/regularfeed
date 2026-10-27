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

    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe("wild-forest-honey");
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
});
