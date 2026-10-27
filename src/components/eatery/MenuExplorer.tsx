"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Leaf, RotateCcw, Search, X } from "lucide-react";
import { useMemo, useState } from "react";

import {
  filterMenu,
  menuItemPrice,
  type EateryMenuCategory,
  type EateryMenuFilters,
  type EateryMenuItem,
} from "@/lib/eatery-menu";
import { formatInr } from "@/lib/catalog";
import { cn } from "@/lib/utils";

function DietMark({ item }: { item: EateryMenuItem }) {
  const vegetarian = item.isVeg || Boolean(item.variants?.some((variant) => variant.isVeg));
  const nonVegetarian = !item.isVeg || Boolean(item.variants?.some((variant) => !variant.isVeg));
  const mixed = vegetarian && nonVegetarian;
  const label = mixed
    ? "Vegetarian and non-vegetarian options"
    : vegetarian
      ? "Vegetarian"
      : "Non-vegetarian";
  const color = mixed
    ? "border-saffron-600 bg-saffron-500"
    : vegetarian
      ? "border-forest-600 bg-forest-600"
      : "border-terracotta-700 bg-terracotta-700";

  return (
    <span
      role="img"
      aria-label={label}
      className={cn(
        "mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border bg-transparent p-[3px]",
        color.split(" ")[0],
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", color.split(" ")[1])} />
    </span>
  );
}

export function MenuExplorer({ categories }: { categories: EateryMenuCategory[] }) {
  const reducedMotion = useReducedMotion();
  const [filters, setFilters] = useState<EateryMenuFilters>({
    query: "",
    category: "all",
    vegOnly: false,
  });
  const visibleMenu = useMemo(() => filterMenu(categories, filters), [categories, filters]);
  const resultCount = visibleMenu.reduce((total, category) => total + category.items.length, 0);
  const hasFilters = filters.query !== "" || filters.category !== "all" || filters.vegOnly;

  function resetFilters() {
    setFilters({ query: "", category: "all", vegOnly: false });
  }

  return (
    <div>
      <div className="sticky top-16 z-30 border-y border-forest-900/10 bg-ivory-50/95 py-3 backdrop-blur-xl md:top-[4.75rem]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 sm:px-8 lg:flex-row lg:items-center">
          <label className="relative block lg:w-72 lg:shrink-0">
            <span className="sr-only">Search the menu</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500" aria-hidden="true" />
            <input
              type="search"
              value={filters.query}
              onChange={(event) => setFilters((current) => ({ ...current, query: event.target.value }))}
              placeholder="Search momos, chai, paneer…"
              className="h-12 w-full rounded-full border border-forest-900/15 bg-ivory-100 pl-11 pr-10 text-sm text-forest-950 outline-none transition-colors placeholder:text-stone-500 hover:border-forest-900/35 focus:border-terracotta-600"
            />
            {filters.query ? (
              <button
                type="button"
                onClick={() => setFilters((current) => ({ ...current, query: "" }))}
                aria-label="Clear menu search"
                className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-stone-500 transition-colors hover:bg-ivory-200 hover:text-forest-950"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </label>

          <div className="flex min-w-0 items-center gap-3">
            <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [mask-image:linear-gradient(to_right,black_calc(100%-2rem),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Filter by menu category">
              {[{ slug: "all", name: "Everything" }, ...categories].map((category) => {
                const active = filters.category === category.slug;
                return (
                  <button
                    key={category.slug}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilters((current) => ({ ...current, category: category.slug }))}
                    className={cn(
                      "h-10 shrink-0 cursor-pointer rounded-full border px-4 text-[0.65rem] font-bold uppercase tracking-[0.13em] transition-colors",
                      active
                        ? "border-forest-900 bg-forest-900 text-ivory-50"
                        : "border-forest-900/15 bg-transparent text-stone-600 hover:border-forest-900/50 hover:text-forest-950",
                    )}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              aria-pressed={filters.vegOnly}
              onClick={() => setFilters((current) => ({ ...current, vegOnly: !current.vegOnly }))}
              className={cn(
                "flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-[0.65rem] font-bold uppercase tracking-[0.12em] transition-colors",
                filters.vegOnly
                  ? "border-forest-600 bg-forest-600 text-ivory-50"
                  : "border-forest-900/15 text-forest-700 hover:border-forest-600",
              )}
            >
              <Leaf className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              Veg only
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex min-h-16 items-center justify-between gap-4 border-b border-forest-900/10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500" role="status" aria-live="polite">
            {resultCount} {resultCount === 1 ? "dish" : "dishes"}
          </p>
          {hasFilters ? (
            <button type="button" onClick={resetFilters} className="flex cursor-pointer items-center gap-2 py-3 text-xs font-bold uppercase tracking-[0.14em] text-terracotta-700 transition-colors hover:text-forest-950">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset filters
            </button>
          ) : (
            <p className="hidden text-xs text-stone-500 sm:block">Green marks vegetarian · red marks non-vegetarian</p>
          )}
        </div>

        {visibleMenu.length ? (
          <div className="pb-8">
            {visibleMenu.map((category, categoryIndex) => (
              <motion.section
                key={category.slug}
                id={category.slug}
                aria-labelledby={`${category.slug}-heading`}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(categoryIndex * 0.025, 0.15) }}
                className="scroll-mt-44 border-b border-forest-900/10 py-12 sm:py-16"
              >
                <div className="flex items-end justify-between gap-5">
                  <div>
                    <p className="eyebrow text-terracotta-700">{String(categories.findIndex((entry) => entry.slug === category.slug) + 1).padStart(2, "0")} · From the kitchen</p>
                    <h2 id={`${category.slug}-heading`} className="mt-3 font-serif text-4xl leading-none tracking-[-0.045em] text-forest-950 sm:text-5xl">
                      {category.name}
                    </h2>
                  </div>
                  <span className="hidden h-px flex-1 bg-forest-900/15 sm:block" aria-hidden="true" />
                  <span className="pb-1 font-serif text-lg italic text-stone-500">{category.items.length} items</span>
                </div>

                <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
                  <AnimatePresence initial={false} mode="popLayout">
                    {category.items.map((item) => (
                      <motion.li
                        layout={!reducedMotion}
                        key={item.slug}
                        initial={reducedMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={reducedMotion ? undefined : { opacity: 0 }}
                        className="flex gap-4 border-t border-forest-900/10 py-6"
                      >
                        <DietMark item={item} />
                        <div className="min-w-0 flex-1">
                          <h3 className="font-serif text-[1.3rem] leading-tight tracking-[-0.025em] text-forest-950">{item.name}</h3>
                          {item.description ? <p className="mt-1.5 text-sm leading-6 text-stone-600">{item.description}</p> : null}
                          {item.addons?.length ? (
                            <p className="mt-2 text-xs leading-5 text-stone-500">
                              {item.addons.map((addon) => `${addon.label} ${formatInr(addon.priceInr)}`).join(" · ")}
                            </p>
                          ) : null}
                        </div>
                        <p className="max-w-[10rem] text-right font-serif text-base font-semibold leading-6 text-terracotta-700 sm:max-w-[12rem] sm:text-lg">
                          {menuItemPrice(item)}
                        </p>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </motion.section>
            ))}
          </div>
        ) : (
          <div className="flex min-h-[24rem] flex-col items-center justify-center py-20 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-forest-900/15 bg-ivory-200/60">
              <Search className="h-6 w-6 text-forest-700" strokeWidth={1.4} aria-hidden="true" />
            </span>
            <h2 className="mt-6 font-serif text-4xl tracking-[-0.04em]">Nothing on this shelf.</h2>
            <p className="mt-3 max-w-sm text-sm leading-7 text-stone-600">Try another craving or reset the filters to see the complete menu.</p>
            <button type="button" onClick={resetFilters} className="mt-6 cursor-pointer rounded-full bg-forest-900 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-ivory-50 transition-colors hover:bg-terracotta-700">
              Show everything
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
