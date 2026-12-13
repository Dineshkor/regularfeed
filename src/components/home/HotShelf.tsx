"use client";

import { ArrowRight, Flame } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { ProductArt } from "@/components/home/ProductArt";
import { Reveal } from "@/components/home/Reveal";
import { AddToCartControls } from "@/components/shop/AddToCartControls";
import { Container } from "@/components/ui/Container";
import {
  defaultVariant,
  formatInr,
  hotList,
  stockLabel,
  type CatalogCategory,
  type CatalogProduct,
} from "@/lib/catalog";
import { categoryTint } from "@/lib/category-tints";
import { cn } from "@/lib/utils";

/**
 * The counter's hand-set hot list. Ranks come from the admin (`trendingRank`),
 * and the shelf chips let visitors narrow the heat to one category.
 */
export function HotShelf({
  products,
  categories,
}: {
  products: CatalogProduct[];
  categories: CatalogCategory[];
}) {
  const hot = hotList(products);
  const [activeCategory, setActiveCategory] = useState("all");

  if (hot.length === 0) return null;

  const shelves = categories.filter((category) =>
    hot.some((product) => product.categorySlug === category.slug),
  );
  const categoryNameBySlug = new Map(
    categories.map((category) => [category.slug, category.name]),
  );
  const visible =
    activeCategory === "all"
      ? hot
      : hot.filter((product) => product.categorySlug === activeCategory);

  return (
    <section
      id="hot"
      aria-labelledby="hot-heading"
      className="relative isolate scroll-mt-20 overflow-hidden border-y border-forest-900/10 bg-[linear-gradient(180deg,var(--color-ivory-100)_0%,#f5e6cb_48%,var(--color-ivory-100)_100%)] py-20 sm:py-24"
    >
      <div
        className="pointer-events-none absolute -right-24 top-8 h-[22rem] w-[22rem] rounded-full border border-terracotta-600/12"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-10 top-24 h-[14rem] w-[14rem] rounded-full border border-terracotta-600/10"
        aria-hidden="true"
      />

      <Container className="relative">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="eyebrow flex items-center gap-3 text-terracotta-700">
                <span className="h-px w-9 bg-terracotta-500/60" />
                What&apos;s hot · the counter&apos;s short list
              </p>
              <h2
                id="hot-heading"
                className="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-forest-950 sm:text-5xl"
              >
                The list we keep{" "}
                <span className="italic text-terracotta-600">rewriting.</span>
              </h2>
            </div>

            <div className="flex items-center gap-6">
              <div
                className="hidden h-24 w-24 shrink-0 -rotate-6 flex-col items-center justify-center rounded-full border-2 border-terracotta-600/40 text-terracotta-700 sm:flex"
                aria-hidden="true"
              >
                <Flame className="h-4 w-4" strokeWidth={1.8} />
                <span className="mt-1 font-serif text-[0.95rem] italic leading-none">
                  hot list
                </span>
                <span className="mt-1 text-[0.45rem] font-bold uppercase tracking-[0.18em]">
                  this week
                </span>
              </div>
              <div className="max-w-xs">
                <p className="text-[0.82rem] leading-6 text-stone-600">
                  Picked off the shelves by hand and moved as the week turns.
                  Not a chart, not an algorithm — just what the counter is
                  pointing at right now.
                </p>
                <p className="mt-4 text-[0.58rem] font-bold uppercase tracking-[0.2em] text-terracotta-700">
                  {hot.length} picks · {shelves.length} shelves
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 flex items-center gap-2 overflow-x-auto border-t border-dashed border-forest-900/20 pt-5 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden">
          <span className="mr-1 shrink-0 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-stone-500">
            Filter by shelf
          </span>
          {[{ slug: "all", name: "All shelves" }, ...shelves].map((category) => {
            const active = activeCategory === category.slug;

            return (
              <button
                key={category.slug}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category.slug)}
                className={cn(
                  "h-11 shrink-0 cursor-pointer rounded-full border px-4 text-[0.68rem] font-bold uppercase tracking-[0.12em] transition-colors sm:h-10",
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

        <p className="sr-only" role="status" aria-live="polite">
          {visible.length} {visible.length === 1 ? "hot pick" : "hot picks"}{" "}
          shown
        </p>

        <div className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {visible.map((product) => {
            const variant = defaultVariant(product);
            const rank = product.trendingRank ?? 0;

            return (
              <article
                key={product.slug}
                className="group relative flex h-auto w-[80%] max-w-[20rem] shrink-0 snap-center flex-col overflow-hidden rounded-[1.7rem] border border-forest-900/12 bg-ivory-50 sm:h-full sm:w-auto sm:max-w-none shadow-[0_30px_70px_-65px_rgba(14,29,22,0.8)] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-forest-900/25 hover:shadow-lift"
              >
                <div
                  className={cn(
                    "relative flex h-52 items-center justify-center overflow-hidden border-b border-forest-900/10 px-6 pt-6",
                    categoryTint(product.categorySlug),
                  )}
                >
                  <span className="absolute left-5 top-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-forest-950 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-saffron-300">
                    <Flame className="h-3 w-3" strokeWidth={1.9} aria-hidden="true" />
                    Hot {String(rank).padStart(2, "0")}
                  </span>
                  <span
                    className="absolute right-5 top-3 font-serif text-[2.7rem] italic leading-none text-forest-950/12"
                    aria-hidden="true"
                  >
                    {String(rank).padStart(2, "0")}
                  </span>
                  <span
                    className="absolute h-36 w-36 rounded-full border border-forest-900/10"
                    aria-hidden="true"
                  />
                  <ProductArt
                    slug={product.slug}
                    name={product.name}
                    image={product.image}
                    className="relative h-36 w-auto drop-shadow-[0_20px_18px_rgba(14,29,22,0.18)] transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 left-5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-forest-900/60">
                    {categoryNameBySlug.get(product.categorySlug) ??
                      product.categorySlug}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-[1.5rem] leading-[1.05] tracking-[-0.035em] text-forest-950">
                        {product.name}
                      </h3>
                      <p className="mt-1 font-hindi text-[0.74rem] text-terracotta-700">
                        {product.nameHi}
                      </p>
                    </div>
                    {variant.stockStatus !== "in_stock" ? (
                      <span className="mt-0.5 shrink-0 rounded-full border border-forest-900/15 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-stone-600">
                        {stockLabel(variant.stockStatus)}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-3 line-clamp-2 text-[0.82rem] leading-6 text-stone-600">
                    {product.tagline}
                  </p>

                  <div className="mt-auto pt-5">
                    <div>
                      <p className="font-serif text-2xl tracking-[-0.03em] text-forest-950">
                        {formatInr(variant.priceInr)}
                      </p>
                      <p className="mt-0.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-stone-500">
                        {variant.label}
                      </p>
                    </div>
                    <AddToCartControls
                      className="mt-4"
                      variantId={variant.id}
                      productName={product.name}
                      stockStatus={variant.stockStatus}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-forest-900/20 pt-5">
          <p className="max-w-md text-[0.78rem] leading-6 text-stone-500">
            The list moves with the shelves — a new batch, a short lot, a jar
            nearly gone.
          </p>
          <Link
            href="/shop?category=hot#collection"
            className="group inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-forest-800 transition-colors hover:text-terracotta-700"
          >
            See every hot pick
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
