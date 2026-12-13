import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ProductArt } from "@/components/home/ProductArt";
import { Reveal } from "@/components/home/Reveal";
import { AddToCartControls } from "@/components/shop/AddToCartControls";
import { Container } from "@/components/ui/Container";
import {
  defaultVariant,
  formatInr,
  seasonalShelf,
  stockLabel,
  type CatalogCategory,
  type CatalogProduct,
} from "@/lib/catalog";
import { categoryTint } from "@/lib/category-tints";
import { cn } from "@/lib/utils";

/**
 * Short seasonal shelf. Arched preserve-jar panels keep it visually distinct
 * from the product grid; only products flagged seasonal are curated in.
 */
export function SeasonShelf({
  products,
  categories,
}: {
  products: CatalogProduct[];
  categories: CatalogCategory[];
}) {
  const shelf = seasonalShelf(products);
  if (shelf.length === 0) return null;

  const categoryNameBySlug = new Map(
    categories.map((category) => [category.slug, category.name]),
  );

  return (
    <section
      aria-labelledby="season-heading"
      className="border-y border-forest-900/10 bg-ivory-50 py-20 sm:py-28"
    >
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="eyebrow flex items-center gap-3 text-terracotta-700">
                <span className="h-px w-9 bg-terracotta-500/60" />
                What&apos;s hot this season
              </p>
              <h2
                id="season-heading"
                className="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-forest-950 sm:text-5xl"
              >
                A short shelf,{" "}
                <span className="italic text-terracotta-600">
                  while it lasts.
                </span>
              </h2>
            </div>
            <div className="max-w-xs">
              <p className="text-[0.82rem] leading-6 text-stone-500">
                The hills keep their own calendar. Whatever is ready is put up in
                small lots and listed here until the jars run out.
              </p>
              <p className="mt-4 text-[0.58rem] font-bold uppercase tracking-[0.2em] text-forest-800">
                {shelf.length} in season now
              </p>
            </div>
          </div>
        </Reveal>

        <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
          {shelf.map((product, index) => {
            const variant = defaultVariant(product);

            return (
              <Reveal key={product.slug} delay={index * 0.07} className="h-full w-[80%] max-w-[20rem] shrink-0 snap-center sm:w-auto sm:max-w-none">
                <article className="group flex h-full flex-col">
                  <div
                    className={cn(
                      "relative overflow-hidden rounded-b-[1.5rem] rounded-t-[9rem] border border-forest-900/10 px-6 pb-4 pt-12",
                      categoryTint(product.categorySlug),
                    )}
                  >
                    <span
                      className="absolute left-1/2 top-5 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-forest-950 px-3 py-1 text-[0.52rem] font-bold uppercase tracking-[0.16em] text-ivory-50"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-saffron-400"
                        aria-hidden="true"
                      />
                      In season
                    </span>
                    <div className="flex h-44 items-end justify-center">
                      <ProductArt
                        slug={product.slug}
                        name={product.name}
                        image={product.image}
                        className="h-44 w-auto drop-shadow-[0_24px_20px_rgba(14,29,22,0.18)] transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-forest-900/12 pt-3 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-forest-900/60">
                      <span>
                        {categoryNameBySlug.get(product.categorySlug) ??
                          product.categorySlug}
                      </span>
                      <span>{variant.label}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-serif text-[1.55rem] leading-[1.05] tracking-[-0.035em] text-forest-950">
                          {product.name}
                        </h3>
                        <p className="mt-1 font-hindi text-[0.76rem] text-terracotta-700">
                          {product.nameHi}
                        </p>
                      </div>
                      {variant.stockStatus !== "in_stock" ? (
                        <span className="mt-0.5 shrink-0 rounded-full border border-forest-900/15 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-stone-600">
                          {stockLabel(variant.stockStatus)}
                        </span>
                      ) : null}
                    </div>

                    {product.seasonNote ? (
                      <p className="mt-4 border-l-2 border-terracotta-500/35 pl-3 font-serif text-[0.85rem] italic leading-6 text-stone-600">
                        {product.seasonNote}
                      </p>
                    ) : null}

                    <div className="mt-auto pt-6">
                      <div>
                        <p className="font-serif text-2xl tracking-[-0.03em] text-forest-950">
                          {formatInr(variant.priceInr)}
                        </p>
                        <p className="mt-0.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-stone-500">
                          {variant.label} · small lot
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
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t-2 border-forest-900/15 pt-6">
            <p className="text-[0.78rem] leading-6 text-stone-500">
              Small lots only. The hills set the schedule, not us.
            </p>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-forest-800 transition-colors hover:text-terracotta-700"
            >
              Browse the whole pantry
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
