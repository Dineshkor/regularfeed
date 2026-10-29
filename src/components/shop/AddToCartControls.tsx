"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import {
  isPurchasable,
  stockLabel,
  type StockStatus,
} from "@/lib/catalog";
import { useCart, announceCartAdd } from "@/lib/store/cart";
import { cn } from "@/lib/utils";

/**
 * Quantity stepper plus add button for product cards. The chosen quantity is
 * added in one go and a small "+N" chip lifts off the button as confirmation.
 */
export function AddToCartControls({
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
  const [qty, setQty] = useState(1);
  const [feedback, setFeedback] = useState<{ qty: number; id: number } | null>(
    null,
  );
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const burstRef = useRef(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const unavailable = !isPurchasable(stockStatus);

  function handleAdd() {
    addItem(variantId, qty);
    announceCartAdd({ productName, qty });
    burstRef.current += 1;
    setFeedback({ qty, id: burstRef.current });
    setQty(1);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setFeedback(null), 1800);
  }

  if (unavailable) {
    return (
      <p
        className={cn(
          "flex h-11 items-center justify-center rounded-full bg-forest-900/8 px-4 text-[0.66rem] font-bold uppercase tracking-[0.14em] text-stone-500",
          className,
        )}
      >
        {stockLabel(stockStatus)}
      </p>
    );
  }

  return (
    <div className={cn("flex items-stretch gap-2", className)}>
      <div
        role="group"
        aria-label={`Quantity for ${productName}`}
        className="flex h-11 shrink-0 items-center rounded-full border border-forest-900/15 bg-ivory-50"
      >
        <button
          type="button"
          onClick={() => setQty((value) => Math.max(1, value - 1))}
          disabled={qty <= 1}
          aria-label={`Decrease quantity of ${productName}`}
          className="inline-flex h-11 w-9 cursor-pointer items-center justify-center rounded-l-full text-forest-800 transition-colors hover:bg-forest-900/6 disabled:cursor-not-allowed disabled:text-stone-400 disabled:hover:bg-transparent"
        >
          <Minus className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
        </button>
        <span
          aria-live="polite"
          className="relative flex h-11 w-6 items-center justify-center overflow-hidden font-serif text-[1.05rem] leading-none text-forest-950 tabular-nums"
        >
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span
              key={qty}
              initial={reducedMotion ? false : { y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reducedMotion ? undefined : { y: -10, opacity: 0 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="block"
            >
              {qty}
            </motion.span>
          </AnimatePresence>
        </span>
        <button
          type="button"
          onClick={() => setQty((value) => Math.min(99, value + 1))}
          disabled={qty >= 99}
          aria-label={`Increase quantity of ${productName}`}
          className="inline-flex h-11 w-9 cursor-pointer items-center justify-center rounded-r-full text-forest-800 transition-colors hover:bg-forest-900/6 disabled:cursor-not-allowed disabled:text-stone-400 disabled:hover:bg-transparent"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
        </button>
      </div>

      <motion.button
        type="button"
        onClick={handleAdd}
        whileTap={reducedMotion ? undefined : { scale: 0.97 }}
        aria-label={
          qty > 1
            ? `Add ${qty} × ${productName} to basket`
            : `Add ${productName} to basket`
        }
        className={cn(
          "relative inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 text-[0.8rem] font-semibold tracking-[-0.01em] transition-[background-color,color,box-shadow] duration-200",
          feedback
            ? "bg-forest-700 text-ivory-50"
            : "bg-forest-900 text-ivory-50 shadow-[0_12px_28px_-16px_rgba(14,29,22,0.85)] hover:bg-terracotta-600",
        )}
      >
        <AnimatePresence initial={false} mode="wait">
          {feedback ? (
            <motion.span
              key="added"
              initial={reducedMotion ? false : { y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reducedMotion ? undefined : { y: -8, opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="inline-flex items-center gap-1.5"
            >
              <Check className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              Added
            </motion.span>
          ) : (
            <motion.span
              key="add"
              initial={reducedMotion ? false : { y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reducedMotion ? undefined : { y: -8, opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="inline-flex items-center gap-1.5"
            >
              <Plus className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              Add{qty > 1 ? ` ${qty}` : ""}
            </motion.span>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {feedback && !reducedMotion ? (
            <motion.span
              key={feedback.id}
              aria-hidden="true"
              initial={{ opacity: 0, y: 4, scale: 0.88 }}
              animate={{ opacity: [0, 1, 1, 0], y: -30, scale: 1 }}
              transition={{ duration: 0.85, times: [0, 0.18, 0.72, 1], ease: "easeOut" }}
              style={{ x: "-50%" }}
              className="pointer-events-none absolute -top-2 left-1/2 rounded-full bg-forest-950 px-2 py-0.5 text-[0.62rem] font-bold text-saffron-300 shadow-[0_8px_18px_-10px_rgba(14,29,22,0.9)]"
            >
              +{feedback.qty}
            </motion.span>
          ) : null}
        </AnimatePresence>

        <span className="sr-only" role="status" aria-live="polite">
          {feedback
            ? `${feedback.qty} × ${productName} added to basket`
            : ""}
        </span>
      </motion.button>
    </div>
  );
}
