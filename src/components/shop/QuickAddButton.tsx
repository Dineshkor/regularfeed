"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { announceCartAdd, useCart } from "@/lib/store/cart";
import { cn } from "@/lib/utils";
import {
  isPurchasable,
  stockLabel,
  type StockStatus,
} from "@/lib/catalog";

/**
 * Quick add-to-cart used in compact rows. Adds one unit of the given variant,
 * morphs to "Added", and lifts a small "+1" chip as confirmation.
 */
export function QuickAddButton({
  variantId,
  productName,
  stockStatus = "in_stock",
  className,
  compact = false,
}: {
  variantId: string;
  productName: string;
  stockStatus?: StockStatus;
  className?: string;
  /** Icon-only on phones, full label from `sm` up. */
  compact?: boolean;
}) {
  const addItem = useCart((state) => state.addItem);
  const [added, setAdded] = useState(false);
  const [burst, setBurst] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const unavailable = !isPurchasable(stockStatus);

  function handleAdd() {
    addItem(variantId, 1);
    announceCartAdd({ productName, qty: 1 });
    setAdded(true);
    setBurst((value) => value + 1);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAdded(false), 1600);
  }

  return (
    <motion.button
      type="button"
      onClick={handleAdd}
      disabled={unavailable}
      whileTap={reducedMotion || unavailable ? undefined : { scale: 0.96 }}
      aria-label={
        stockStatus === "coming_soon"
          ? `${productName} is arriving soon`
          : stockStatus === "out_of_stock"
            ? `${productName} is sold out`
            : `Add ${productName} to basket`
      }
      className={cn(
        "relative inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-4 text-[0.8rem] font-semibold tracking-[-0.01em] transition-[background-color,color,box-shadow] duration-200",
        compact && !unavailable && "w-11 px-0 sm:w-auto sm:px-4",
        unavailable
          ? "cursor-not-allowed bg-forest-900/8 text-stone-500"
          : added
            ? "bg-forest-700 text-ivory-50"
            : "bg-forest-900 text-ivory-50 shadow-[0_12px_28px_-16px_rgba(14,29,22,0.85)] hover:bg-terracotta-600",
        className,
      )}
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={added ? "added" : unavailable ? "unavailable" : "add"}
          initial={reducedMotion ? false : { y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reducedMotion ? undefined : { y: -8, opacity: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="inline-flex items-center gap-1.5"
        >
          {added ? (
            <>
              <Check className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              <span className={compact ? "sr-only sm:not-sr-only" : undefined}>Added</span>
            </>
          ) : unavailable ? (
            stockLabel(stockStatus)
          ) : (
            <>
              <Plus className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              <span className={compact ? "sr-only sm:not-sr-only" : undefined}>Add</span>
            </>
          )}
        </motion.span>
      </AnimatePresence>

      <AnimatePresence>
        {added && !reducedMotion ? (
          <motion.span
            key={burst}
            aria-hidden="true"
            initial={{ opacity: 0, y: 4, scale: 0.88 }}
            animate={{ opacity: [0, 1, 1, 0], y: -28, scale: 1 }}
            transition={{ duration: 0.8, times: [0, 0.18, 0.7, 1], ease: "easeOut" }}
            style={{ x: "-50%" }}
            className="pointer-events-none absolute -top-1.5 left-1/2 rounded-full bg-saffron-400 px-2 py-0.5 text-[0.62rem] font-bold text-forest-950 shadow-[0_8px_18px_-10px_rgba(14,29,22,0.9)]"
          >
            +1
          </motion.span>
        ) : null}
      </AnimatePresence>

      <span className="sr-only" role="status" aria-live="polite">
        {added ? `${productName} added to basket` : ""}
      </span>
    </motion.button>
  );
}
