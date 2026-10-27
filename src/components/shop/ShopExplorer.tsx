"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

import { ProductCard } from "@/components/shop/ProductCard";
import {
  catalogCategories,
  catalogProducts,
  filterCatalog,
  type CatalogProduct,
} from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function ShopExplorer({ products = catalogProducts }: { products?: CatalogProduct[] }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const reducedMotion = useReducedMotion();
  const visibleProducts = filterCatalog(products, activeCategory);

  return (
    <section aria-labelledby="pantry-heading">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 border-t border-forest-900/15 py-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-terracotta-700">The pantry · {products.length} provisions</p>
            <h2 id="pantry-heading" className="mt-3 font-serif text-4xl leading-none tracking-[-0.045em] sm:text-5xl">
              Choose your <span className="italic text-terracotta-600">corner of the hills.</span>
            </h2>
          </div>
          <div className="flex max-w-full gap-2 overflow-x-auto pb-2 lg:max-w-[58%] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Filter products by category">
            {[{ slug: "all", name: "All provisions" }, ...catalogCategories].map((category) => {
              const active = activeCategory === category.slug;
              return (
                <button
                  key={category.slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(category.slug)}
                  className={cn(
                    "h-10 shrink-0 cursor-pointer rounded-full border px-4 text-[0.62rem] font-bold uppercase tracking-[0.13em] transition-colors",
                    active
                      ? "border-forest-900 bg-forest-900 text-ivory-50"
                      : "border-forest-900/20 text-stone-600 hover:border-forest-900/60 hover:text-forest-950",
                  )}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {visibleProducts.length} {visibleProducts.length === 1 ? "product" : "products"} shown
        </p>

        <motion.div layout={!reducedMotion} className="grid gap-5 pb-24 pt-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <AnimatePresence initial={false} mode="popLayout">
            {visibleProducts.map((product, index) => (
              <motion.div
                layout={!reducedMotion}
                key={product.id}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.36, delay: Math.min(index * 0.035, 0.18) }}
                className="h-full"
              >
                <ProductCard product={product} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
