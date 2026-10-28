"use client";

import { Check, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useCart } from "@/lib/store/cart";
import { cn } from "@/lib/utils";
import {
  isPurchasable,
  stockLabel,
  type StockStatus,
} from "@/lib/catalog";

/**
 * Quick add-to-cart used on cards. Adds one unit of the given variant and
 * flashes a short confirmation. Sold-out and arriving-soon variants are
 * disabled.
 */
export function QuickAddButton({
  variantId,
  productName,
  stockStatus = "in_stock",
  className,
}: {
  variantId: string;
  productName: string;
  stockStatus?: StockStatus;
  className?: string;
}) {
  const addItem = useCart((state) => state.addItem);
  const [added, setAdded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const unavailable = !isPurchasable(stockStatus);

  function handleAdd() {
    addItem(variantId, 1);
    setAdded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAdded(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={unavailable}
      aria-label={
        stockStatus === "coming_soon"
          ? `${productName} is arriving soon`
          : stockStatus === "out_of_stock"
            ? `${productName} is sold out`
            : `Add ${productName} to basket`
      }
      className={cn(
        "inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-4 text-[0.8rem] font-semibold tracking-[-0.01em] transition-[background-color,color,box-shadow,transform] duration-200 active:translate-y-px",
        unavailable
          ? "cursor-not-allowed bg-forest-900/8 text-stone-500"
          : added
            ? "bg-forest-700 text-ivory-50"
            : "bg-forest-900 text-ivory-50 shadow-[0_12px_28px_-16px_rgba(14,29,22,0.85)] hover:bg-terracotta-600",
        className,
      )}
    >
      {added ? (
        <>
          <Check className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
          Added
        </>
      ) : unavailable ? (
        stockLabel(stockStatus)
      ) : (
        <>
          <Plus className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
          Add
        </>
      )}
      <span className="sr-only" role="status" aria-live="polite">
        {added ? `${productName} added to basket` : ""}
      </span>
    </button>
  );
}
