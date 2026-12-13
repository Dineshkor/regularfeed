"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { ProductCard } from "@/components/shop/ProductCard";
import {
  filterCatalog,
  type CatalogCategory,
  type CatalogProduct,
} from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function ShopExplorer({
  products,
  categories,
  initialCategory = "all",
}: {
  products: CatalogProduct[];
  categories: CatalogCategory[];
  initialCategory?: string;
}) {
  const shelves = categories.filter((category) =>
    products.some((product) => product.categorySlug === category.slug),
  );
  const hotCount = products.filter(
    (product) => typeof product.trendingRank === "number",
  ).length;
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const chipStripRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const visibleProducts = filterCatalog(products, activeCategory);

  useEffect(() => {
    const strip = chipStripRef.current;
    const chip = strip?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!strip || !chip) return;
    const chipLeft =
      chip.getBoundingClientRect().left -
      strip.getBoundingClientRect().left +
      strip.scrollLeft;
    const left = chipLeft - (strip.clientWidth - chip.offsetWidth) / 2;
    strip.scrollTo({
      left: Math.max(0, left),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [activeCategory, reducedMotion]);

  function selectCategory(slug: string) {
    setActiveCategory(slug);
    const url = new URL(window.location.href);
    if (slug === "all") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", slug);
    }
    window.history.replaceState(null, "", url);
  }

  return (
    <section aria-labelledby="pantry-heading">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 border-t border-forest-900/15 py-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-terracotta-700">
              The pantry ·{" "}
              {activeCategory === "all"
                ? `${products.length} provisions`
                : `${visibleProducts.length} of ${products.length} provisions`}
            </p>
            <h2 id="pantry-heading" className="mt-3 font-serif text-4xl leading-none tracking-[-0.045em] sm:text-5xl">
              Choose your <span className="italic text-terracotta-600">corner of the hills.</span>
            </h2>
          </div>
          <div ref={chipStripRef} className="flex max-w-full gap-2 overflow-x-auto pb-2 lg:max-w-[62%] lg:flex-wrap lg:justify-end lg:overflow-visible lg:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Filter products by category">
            {[
              { slug: "all", name: "All provisions" },
              ...(hotCount > 0 ? [{ slug: "hot", name: "Hot right now" }] : []),
              ...shelves,
            ].map((category) => {
              const active = activeCategory === category.slug;
              return (
                <button
                  key={category.slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectCategory(category.slug)}
                  className={cn(
                    "h-11 shrink-0 cursor-pointer rounded-full border px-4 text-[0.68rem] font-bold uppercase tracking-[0.12em] transition-colors",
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

        <motion.div layout={!reducedMotion} className="grid gap-3 pb-24 pt-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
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
