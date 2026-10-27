import { describe, expect, it } from "vitest";

import * as menuModule from "@/lib/eatery-menu";

const { eateryMenu } = menuModule;

describe("eateryMenu", () => {
  it("contains every photographed category and corrects mousse", () => {
    expect(eateryMenu).toHaveLength(13);
    expect(
      eateryMenu
        .flatMap((category) => category.items)
        .some((item) => item.name === "Chocolate Mousse"),
    ).toBe(true);
  });

  it("filters by search and category", () => {
    if (!("filterMenu" in menuModule)) {
      expect.fail("filterMenu is not implemented");
    }

    const searchResults = menuModule.filterMenu(eateryMenu, {
      query: "momo",
      category: "all",
      vegOnly: false,
    });
    expect(searchResults.flatMap((category) => category.items)).not.toHaveLength(0);

    const soupResults = menuModule.filterMenu(eateryMenu, {
      query: "",
      category: "soups",
      vegOnly: false,
    });
    expect(soupResults).toHaveLength(1);
    expect(soupResults[0].items).toHaveLength(2);
  });

  it("keeps only vegetarian items, variants, and add-ons", () => {
    if (!("filterMenu" in menuModule)) {
      expect.fail("filterMenu is not implemented");
    }

    const items = menuModule
      .filterMenu(eateryMenu, { query: "", category: "all", vegOnly: true })
      .flatMap((category) => category.items);

    expect(
      items.every(
        (item) =>
          (item.isVeg || Boolean(item.variants?.every((variant) => variant.isVeg))) &&
          Boolean(item.addons?.every((addon) => addon.isVeg) ?? true),
      ),
    ).toBe(true);
  });

  it("formats variant prices without losing labels", () => {
    const momos = eateryMenu.find((category) => category.slug === "momos");
    const tandoori = momos?.items.find((item) => item.slug === "tandoori-momo");
    expect(tandoori && menuModule.menuItemPrice(tandoori)).toBe(
      "Veg ₹130 · Chicken ₹170",
    );
  });
});
