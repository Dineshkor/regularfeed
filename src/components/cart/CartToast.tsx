"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { CART_ADDED_EVENT, type CartAddedDetail } from "@/lib/store/cart";

type ToastMessage = CartAddedDetail & { id: number };

const TOAST_MS = 4200;

/**
 * Small basket confirmation that appears on every add, with a direct route to
 * the cart — the header badge alone is easy to miss while reading a card.
 */
export function CartToast() {
  const [message, setMessage] = useState<ToastMessage | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    function handleAdd(event: Event) {
      const detail = (event as CustomEvent<CartAddedDetail>).detail;
      if (!detail) return;

      setMessage({ ...detail, id: Date.now() });
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setMessage(null), TOAST_MS);
    }

    window.addEventListener(CART_ADDED_EVENT, handleAdd);
    return () => {
      window.removeEventListener(CART_ADDED_EVENT, handleAdd);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-[calc(env(safe-area-inset-bottom)+5.25rem)] z-[60] flex justify-center max-sm:[body:has([data-basket-bar])_&]:hidden sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[23rem] sm:justify-start">
      <AnimatePresence>
        {message ? (
          <motion.div
            key={message.id}
            role="status"
            aria-live="polite"
            initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-2xl border border-ivory-50/12 bg-forest-950 py-3 pl-3.5 pr-3 text-ivory-50 shadow-[0_28px_60px_-26px_rgba(14,29,22,0.9)]"
          >
            <div className="flex items-center gap-3">
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-saffron-400 text-forest-950">
                <ShoppingBag
                  className="h-[1.15rem] w-[1.15rem]"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-terracotta-600 px-1 text-[0.55rem] font-bold leading-none text-ivory-50">
                  {message.qty > 99 ? "99+" : message.qty}
                </span>
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[0.52rem] font-bold uppercase tracking-[0.2em] text-saffron-300">
                  Added to basket
                </p>
                <p className="mt-0.5 truncate text-[0.84rem] font-semibold leading-5 text-ivory-50">
                  {message.productName}
                  {message.qty > 1 ? ` × ${message.qty}` : ""}
                </p>
              </div>
              <Link
                href="/cart"
                onClick={() => setMessage(null)}
                className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-ivory-50 px-3 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-forest-950 transition-colors hover:bg-saffron-300"
              >
                View basket
                <ArrowUpRight
                  className="h-3 w-3"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </Link>
            </div>
            {reducedMotion ? null : (
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: TOAST_MS / 1000, ease: "linear" }}
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-saffron-400/70"
              />
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
