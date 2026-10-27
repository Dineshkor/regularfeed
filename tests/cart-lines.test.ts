import { describe, expect, it } from "vitest";

import { catalogProducts } from "@/lib/catalog";
import { cartSubtotal, resolveCartLines } from "@/lib/cart-lines";

describe("cart lines", () => {
  it("resolves stored variant ids against the catalog", () => {
    const lines = resolveCartLines(
      [
        { variantId: "11000000-0000-4000-8000-000000000001", qty: 2 },
        { variantId: "11000000-0000-4000-8000-000000000007", qty: 1 },
      ],
      catalogProducts,
    );

    expect(lines).toHaveLength(2);
    expect(lines[0].product.slug).toBe("wild-forest-honey");
    expect(lines[0].variant.label).toBe("250 g");
    expect(lines[0].lineTotalInr).toBe(798);
    expect(lines[1].product.slug).toBe("pahadi-rajma");
    expect(lines[1].lineTotalInr).toBe(199);
  });

  it("drops unknown variants instead of rendering a broken line", () => {
    const lines = resolveCartLines(
      [{ variantId: "not-a-real-variant", qty: 3 }],
      catalogProducts,
    );

    expect(lines).toEqual([]);
    expect(cartSubtotal(lines)).toBe(0);
  });

  it("subtotal sums quantity times unit price", () => {
    const lines = resolveCartLines(
      [
        { variantId: "11000000-0000-4000-8000-000000000001", qty: 2 },
        { variantId: "11000000-0000-4000-8000-000000000007", qty: 3 },
      ],
      catalogProducts,
    );

    expect(cartSubtotal(lines)).toBe(2 * 399 + 3 * 199);
  });
});
