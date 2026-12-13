import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ProductArt } from "@/components/home/ProductArt";
import { Reveal } from "@/components/home/Reveal";
import { AddToCartControls } from "@/components/shop/AddToCartControls";
import { QuickAddButton } from "@/components/shop/QuickAddButton";
import { Container } from "@/components/ui/Container";
import {
  bestSellers,
  defaultVariant,
  formatInr,
  stockLabel,
  type CatalogCategory,
  type CatalogProduct,
} from "@/lib/catalog";
import { categoryTint } from "@/lib/category-tints";
import { cn } from "@/lib/utils";

/**
 * Ranked best-seller board. The first product gets a full feature card; the
 * rest read like a counter ledger on the dark section.
 */
export function BestSellers({
  products,
  categories,
}: {
  products: CatalogProduct[];
  categories: CatalogCategory[];
}) {
  const ranked = bestSellers(products);
  const [first, ...rest] = ranked;
  if (!first) return null;

  const categoryNameBySlug = new Map(
    categories.map((category) => [category.slug, category.name]),
  );

  const firstVariant = defaultVariant(first);

  return (
    <section
      aria-labelledby="best-sellers-heading"
      className="relative isolate overflow-hidden bg-forest-950 py-20 text-ivory-50 sm:py-28"
    >
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.1] mix-blend-overlay"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-1/4 h-[26rem] w-[26rem] rounded-full border border-saffron-300/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-16 top-1/3 h-[18rem] w-[18rem] rounded-full border border-saffron-300/10"
        aria-hidden="true"
      />

      <Container className="relative">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="eyebrow flex items-center gap-3 text-saffron-300">
                <span className="h-px w-9 bg-saffron-400/60" />
                Best sellers · the counter&apos;s short list
              </p>
              <h2
                id="best-sellers-heading"
                className="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.04em] sm:text-5xl"
              >
                What leaves the shelf{" "}
                <span className="italic text-saffron-300">first.</span>
              </h2>
            </div>
            <div className="max-w-xs">
              <p className="text-[0.82rem] leading-6 text-ivory-100/55">
                {ranked.length}{" "}
                {ranked.length === 1 ? "provision" : "provisions"} that keep
                going back to the packing table. Chosen by the counter, not an
                algorithm.
              </p>
              <p className="mt-4 text-[0.58rem] font-bold uppercase tracking-[0.2em] text-saffron-300">
                Ranked 01 — {String(ranked.length).padStart(2, "0")}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <Reveal className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-[1.9rem] bg-ivory-50 text-forest-950 shadow-[0_45px_100px_-55px_rgba(0,0,0,0.85)]">
              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-saffron-200/75 px-6 pb-4 pt-12">
                <span className="absolute left-6 top-6 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-forest-900/60">
                  The counter&apos;s pick
                </span>
                <span
                  className="absolute right-5 top-5 flex h-14 w-14 flex-col items-center justify-center rounded-full border border-forest-900/25 bg-ivory-50/55 font-serif leading-none"
                  aria-hidden="true"
                >
                  <span className="text-[0.5rem] italic tracking-wide text-forest-900/55">
                    No.
                  </span>
                  <span className="text-xl italic">01</span>
                </span>
                <span
                  className="absolute h-56 w-56 rounded-full border border-forest-900/12 sm:h-64 sm:w-64"
                  aria-hidden="true"
                />
                <span
                  className="absolute h-72 w-72 rounded-full border border-forest-900/8"
                  aria-hidden="true"
                />
                <ProductArt
                  slug={first.slug}
                  name={first.name}
                  image={first.image}
                  className="relative h-56 w-auto drop-shadow-[0_28px_24px_rgba(14,29,22,0.22)] transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-[1.03] sm:h-64"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-hindi text-sm text-terracotta-700">
                    {first.nameHi}
                  </p>
                  <span className="shrink-0 rounded-full border border-forest-900/15 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-stone-500">
                    {categoryNameBySlug.get(first.categorySlug) ??
                      first.categorySlug}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-[2.3rem] leading-[0.95] tracking-[-0.045em]">
                  {first.name}
                </h3>
                <p className="mt-3 text-[0.86rem] leading-6 text-stone-600">
                  {first.tagline}
                </p>

                <div className="mt-6 border-t border-forest-900/12 pt-5">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="font-serif text-2xl tracking-[-0.03em]">
                        {formatInr(firstVariant.priceInr)}
                      </p>
                      <p className="mt-0.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-stone-500">
                        {firstVariant.label} · {stockLabel(firstVariant.stockStatus)}
                      </p>
                    </div>
                  </div>
                  <AddToCartControls
                    className="mt-4"
                    variantId={firstVariant.id}
                    productName={first.name}
                    stockStatus={firstVariant.stockStatus}
                  />
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1} className="flex h-full flex-col">
            <p className="flex items-center justify-between gap-4 pb-3 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-ivory-100/50">
              <span>Rank / provision</span>
              <span>Price · add</span>
            </p>
            <ol className="divide-y divide-ivory-50/10 border-y border-ivory-50/10">
              {rest.map((product, index) => {
                const variant = defaultVariant(product);

                return (
                  <li key={product.slug} className="group">
                    <div className="-mx-3 flex items-center gap-3 rounded-xl px-3 py-4 transition-colors duration-300 hover:bg-ivory-50/[0.045] sm:gap-5 sm:py-5">
                      <span className="w-8 shrink-0 font-serif text-[1.6rem] italic leading-none text-ivory-50/20 transition-colors duration-300 group-hover:text-saffron-400/70 sm:w-10 sm:text-[2rem]">
                        {String(index + 2).padStart(2, "0")}
                      </span>
                      <Link
                        href={`/shop?category=${product.categorySlug}#collection`}
                        className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4"
                      >
                        <span
                          className={cn(
                            "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-forest-950/10 transition-transform duration-500 group-hover:-rotate-3 sm:h-16 sm:w-16",
                            categoryTint(product.categorySlug),
                          )}
                        >
                          <ProductArt
                            slug={product.slug}
                            name={product.name}
                            image={product.image}
                            className="h-11 w-auto sm:h-12"
                          />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-serif text-[1.15rem] leading-tight tracking-[-0.02em] text-ivory-50 sm:text-[1.3rem]">
                            {product.name}
                          </span>
                          <span className="mt-1 block truncate text-[0.62rem] font-bold uppercase tracking-[0.12em] text-ivory-100/55">
                            {categoryNameBySlug.get(product.categorySlug) ??
                              product.categorySlug}{" "}
                            · {variant.label}
                          </span>
                        </span>
                      </Link>
                      <span className="shrink-0 font-serif text-base text-saffron-300/90 sm:text-lg">
                        {formatInr(variant.priceInr)}
                      </span>
                      <QuickAddButton
                        variantId={variant.id}
                        productName={product.name}
                        stockStatus={variant.stockStatus}
                        compact
                        className="bg-ivory-50 text-forest-950 hover:bg-saffron-300"
                      />
                    </div>
                  </li>
                );
              })}
            </ol>

            <p className="mt-5 text-[0.75rem] leading-6 text-ivory-100/55">
              A short list, not the whole shelf. Packing order follows the
              season, so sizes sell out unevenly.
            </p>

            <div className="mt-auto pt-6">
              <Link
                href="/shop"
                className="group/link inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-ivory-50 transition-colors hover:text-saffron-300"
              >
                See every provision
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
