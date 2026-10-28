import { ArrowRight, ArrowUpRight, Flame } from "lucide-react";
import Link from "next/link";

import { ProductArt } from "@/components/home/ProductArt";
import { Reveal } from "@/components/home/Reveal";
import { CategoryMotif } from "@/components/home/CategoryMotif";
import { Container } from "@/components/ui/Container";
import type { CatalogCategory, CatalogProduct } from "@/lib/catalog";
import { categoryTint } from "@/lib/category-tints";
import { cn } from "@/lib/utils";

function productsOnShelf(
  category: CatalogCategory,
  products: CatalogProduct[],
) {
  return products.filter((product) => product.categorySlug === category.slug);
}

export function PantryIndex({
  categories,
  products,
}: {
  categories: CatalogCategory[];
  products: CatalogProduct[];
}) {
  const shelves = categories.filter((category) =>
    products.some((product) => product.categorySlug === category.slug),
  );

  if (shelves.length === 0) return null;

  return (
    <section
      id="pantry"
      aria-labelledby="pantry-heading"
      className="scroll-mt-20 py-20 sm:py-28"
    >
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="eyebrow flex items-center gap-3 text-terracotta-700">
                <span className="h-px w-9 bg-terracotta-500/60" />
                The pantry map
              </p>
              <h2
                id="pantry-heading"
                className="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-forest-950 sm:text-5xl"
              >
                Every shelf,{" "}
                <span className="italic text-terracotta-600">one hillside.</span>
              </h2>
            </div>
            <div className="max-w-xs">
              <p className="text-[0.82rem] leading-6 text-stone-500">
                Dals and ghee for the week, pickles and chutneys for the
                plate. Every shelf opens the pantry already sorted.
              </p>
              <p className="mt-4 text-[0.58rem] font-bold uppercase tracking-[0.2em] text-forest-800">
                {products.length} provisions · {shelves.length} shelves
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-x-14 border-b border-forest-900/12 lg:grid-cols-2">
          {shelves.map((category, index) => {
            const shelfProducts = productsOnShelf(category, products);
            const count = shelfProducts.length;
            const hotCount = shelfProducts.filter(
              (product) => typeof product.trendingRank === "number",
            ).length;

            return (
              <Reveal key={category.slug} delay={(index % 4) * 0.05}>
                <Link
                  href={`/shop?category=${category.slug}#collection`}
                  aria-label={`Open the ${category.name} shelf, ${count} ${count === 1 ? "provision" : "provisions"}`}
                  className="group relative -mx-3 flex min-w-0 items-center gap-4 rounded-2xl border-t border-forest-900/12 px-3 py-5 transition-colors duration-300 hover:bg-ivory-50 sm:gap-5 sm:py-6"
                >
                  <span
                    className={cn(
                      "flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.25rem] border border-forest-900/10 text-forest-800 transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-[1.04]",
                      categoryTint(category.slug),
                    )}
                  >
                    <CategoryMotif
                      slug={category.slug}
                      className="h-9 w-9"
                    />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-3">
                      <span className="text-[0.52rem] font-bold uppercase tracking-[0.22em] text-stone-500">
                        Shelf 0{index + 1}
                      </span>
                      {hotCount > 0 ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-terracotta-600/10 px-2 py-0.5 text-[0.5rem] font-bold uppercase tracking-[0.14em] text-terracotta-700">
                          <Flame
                            className="h-2.5 w-2.5"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          Hot
                        </span>
                      ) : null}
                      <span
                        className="h-px flex-1 border-t border-dotted border-forest-900/25"
                        aria-hidden="true"
                      />
                      <span className="shrink-0 text-[0.55rem] font-bold uppercase tracking-[0.14em] text-stone-500">
                        {count} {count === 1 ? "item" : "items"}
                      </span>
                    </span>
                    <span className="mt-1.5 block font-serif text-[1.4rem] leading-none tracking-[-0.035em] text-forest-950">
                      {category.name}
                      <span className="ml-2 font-hindi text-[0.72rem] tracking-normal text-terracotta-700">
                        {category.nameHi}
                      </span>
                    </span>
                    <span className="mt-2 block truncate text-[0.76rem] leading-5 text-stone-500">
                      {shelfProducts.map((product) => product.name).join(" · ")}
                    </span>
                  </span>

                  <span
                    className="hidden -space-x-2.5 md:flex"
                    aria-hidden="true"
                  >
                    {shelfProducts
                      .filter((product) => product.image)
                      .slice(0, 3)
                      .map((product) => (
                        <span
                          key={product.slug}
                          className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-ivory-100 bg-ivory-50 shadow-sm"
                        >
                          <ProductArt
                            slug={product.slug}
                            name={product.name}
                            image={product.image}
                            className="h-full w-full"
                          />
                        </span>
                      ))}
                  </span>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest-900/15 text-forest-800 transition-colors duration-300 group-hover:border-forest-900 group-hover:bg-forest-900 group-hover:text-ivory-50">
                    <ArrowUpRight
                      className="h-4 w-4"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[0.78rem] leading-6 text-stone-500">
              Can&apos;t choose a shelf? Start with the counter&apos;s short
              list below.
            </p>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-forest-800 transition-colors hover:text-terracotta-700"
            >
              Open the full pantry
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
