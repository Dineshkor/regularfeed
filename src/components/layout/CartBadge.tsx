"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";

import { selectCartCount, useCart } from "@/lib/store/cart";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";

export function CartBadge({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const hydrated = useHydrated();
  const count = useCart(selectCartCount);
  const visibleCount = hydrated ? count : 0;
  const label =
    visibleCount > 0
      ? `Cart, ${visibleCount} item${visibleCount === 1 ? "" : "s"}`
      : "Cart, empty";

  return (
    <Link
      href="/cart"
      aria-label={label}
      className={cn(
        "relative inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-200",
        tone === "light"
          ? "border-ivory-50/25 text-ivory-50 hover:bg-ivory-50/10"
          : "border-forest-900/15 text-forest-950 hover:bg-forest-900 hover:text-ivory-50",
      )}
    >
      <ShoppingBag
        className="h-[1.15rem] w-[1.15rem]"
        strokeWidth={1.7}
        aria-hidden="true"
      />
      {visibleCount > 0 ? (
        <span className="absolute -right-0.5 -top-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-terracotta-600 px-1 text-[0.6rem] font-bold leading-5 text-ivory-50">
          {visibleCount > 99 ? "99+" : visibleCount}
        </span>
      ) : null}
    </Link>
  );
}
