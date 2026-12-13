"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { formatInr } from "@/lib/catalog";
import {
  CART_ADDED_EVENT,
  useCart,
  type CartAddedDetail,
} from "@/lib/store/cart";
import { useHydrated } from "@/lib/use-hydrated";

const CONFIRM_MS = 2200;

/**
 * Phone-only basket bar pinned to the bottom of the screen once something is
 * in the basket: item count, running total, and a direct route to the cart.
 * Each add briefly turns it into a confirmation, which replaces the toast on
 * phones. `prices` maps variant id to rupees; totals are display-only, since
 * checkout recomputes every price on the server.
 */
export function BasketBar({ prices }: { prices: Record<string, number> }) {
  const hydrated = useHydrated();
  const pathname = usePathname();
  const items = useCart((state) => state.items);
  const reducedMotion = useReducedMotion();
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function onAdd(event: Event) {
      const detail = (event as CustomEvent<CartAddedDetail>).detail;
      if (!detail) return;
      setJustAdded(detail.productName);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setJustAdded(null), CONFIRM_MS);
    }

    window.addEventListener(CART_ADDED_EVENT, onAdd);
    return () => {
      window.removeEventListener(CART_ADDED_EVENT, onAdd);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const count = items.reduce((total, item) => total + item.qty, 0);
  const total = items.reduce(
    (sum, item) => sum + item.qty * (prices[item.variantId] ?? 0),
    0,
  );
  const visible = hydrated && count > 0 && pathname !== "/cart";

  return (
    <>
      <span className="sr-only" role="status" aria-live="polite">
        {justAdded ? `${justAdded} added to basket` : ""}
      </span>
      <AnimatePresence>
        {visible ? (
          <motion.div
            data-basket-bar
            key="basket-bar"
            initial={reducedMotion ? false : { y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reducedMotion ? undefined : { y: 90, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
            className="fixed bottom-[calc(env(safe-area-inset-bottom)+1.25rem)] left-3 right-3 z-40 sm:hidden [body:has([data-whatsapp-fab])_&]:right-[5.5rem]"
          >
            <Link
              href="/cart"
              aria-label={`View basket, ${count} ${count === 1 ? "item" : "items"}${total > 0 ? `, ${formatInr(total)}` : ""}`}
              className="flex h-14 items-center gap-3 rounded-full bg-forest-950 pl-2 pr-4 text-ivory-50 shadow-[0_22px_44px_-18px_rgba(14,29,22,0.85)] ring-1 ring-ivory-50/15 transition-colors active:bg-forest-900"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-saffron-400 text-forest-950">
                <ShoppingBag className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.9} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1 leading-tight" aria-hidden="true">
                {justAdded ? (
                  <span className="flex items-center gap-1.5 text-[0.82rem] font-semibold text-saffron-300">
                    <Check className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                    <span className="truncate">{justAdded} added</span>
                  </span>
                ) : (
                  <>
                    <span className="block text-[0.82rem] font-semibold">
                      {count} {count === 1 ? "item" : "items"}
                    </span>
                    {total > 0 ? (
                      <span className="block font-serif text-[0.95rem] text-saffron-300">
                        {formatInr(total)}
                      </span>
                    ) : null}
                  </>
                )}
              </span>
              <span
                className="inline-flex shrink-0 items-center gap-1 text-[0.7rem] font-bold uppercase tracking-[0.1em] text-ivory-50"
                aria-hidden="true"
              >
                Basket
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </Link>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
