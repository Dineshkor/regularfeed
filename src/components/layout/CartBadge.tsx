"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import {
  CART_ADDED_EVENT,
  selectCartCount,
  useCart,
} from "@/lib/store/cart";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";

export function CartBadge({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const hydrated = useHydrated();
  const count = useCart(selectCartCount);
  const [pop, setPop] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const visibleCount = hydrated ? count : 0;

  useEffect(() => {
    function acknowledge() {
      setPop(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setPop(false), 720);
    }

    window.addEventListener(CART_ADDED_EVENT, acknowledge);
    return () => {
      window.removeEventListener(CART_ADDED_EVENT, acknowledge);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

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
      {pop ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border-2 border-saffron-400 motion-safe:animate-[cart-ring_700ms_ease-out_forwards]"
        />
      ) : null}
      <ShoppingBag
        className={cn(
          "h-[1.15rem] w-[1.15rem]",
          pop && "motion-safe:animate-[cart-pop_520ms_cubic-bezier(0.34,1.56,0.64,1)]",
        )}
        strokeWidth={1.7}
        aria-hidden="true"
      />
      {visibleCount > 0 ? (
        <span
          className={cn(
            "absolute -right-0.5 -top-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-terracotta-600 px-1 text-[0.6rem] font-bold leading-5 text-ivory-50",
            pop && "motion-safe:animate-[cart-pop_520ms_cubic-bezier(0.34,1.56,0.64,1)]",
          )}
        >
          {visibleCount > 99 ? "99+" : visibleCount}
        </span>
      ) : null}
    </Link>
  );
}
