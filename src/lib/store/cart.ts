"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  variantId: string;
  qty: number;
};

type CartState = {
  items: CartItem[];
  addItem: (variantId: string, qty?: number) => void;
  removeItem: (variantId: string) => void;
  setQty: (variantId: string, qty: number) => void;
  clear: () => void;
};

function clampQty(qty: number): number {
  return Math.min(99, Math.max(1, Math.trunc(qty)));
}

/**
 * Guest cart. Only the variant id and quantity are stored; prices are always
 * resolved from the database during checkout.
 */
export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (variantId, qty = 1) =>
        set((state) => {
          const safeQty = clampQty(qty);
          const existing = state.items.find(
            (item) => item.variantId === variantId,
          );

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.variantId === variantId
                  ? { ...item, qty: clampQty(item.qty + safeQty) }
                  : item,
              ),
            };
          }

          return { items: [...state.items, { variantId, qty: safeQty }] };
        }),
      removeItem: (variantId) =>
        set((state) => ({
          items: state.items.filter((item) => item.variantId !== variantId),
        })),
      setQty: (variantId, qty) =>
        set((state) => {
          if (qty <= 0) {
            return {
              items: state.items.filter((item) => item.variantId !== variantId),
            };
          }

          return {
            items: state.items.map((item) =>
              item.variantId === variantId
                ? { ...item, qty: clampQty(qty) }
                : item,
            ),
          };
        }),
      clear: () => set({ items: [] }),
    }),
    {
      name: "himalaya-cart",
      version: 1,
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export const selectCartCount = (state: CartState): number =>
  state.items.reduce((total, item) => total + item.qty, 0);
