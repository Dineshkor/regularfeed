import { ArrowDown, ArrowUpRight, PackageCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { ProductArt } from "@/components/home/ProductArt";
import { ShopExplorer } from "@/components/shop/ShopExplorer";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  bestSellers,
  defaultVariant,
  formatInr,
  type Catalog,
  type CatalogProduct,
} from "@/lib/catalog";
import { getCatalog } from "@/lib/catalog-source";
import { categoryTint } from "@/lib/category-tints";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Shop Hill Provisions",
  description:
    "Shop small-batch Bageshwar honey, ghee, gahat dal, hill rajma, mandua, pickles, chutneys, timur, buransh, and mountain tea from Himalaya Products in Shama.",
  alternates: { canonical: "/shop" },
  openGraph: {
    title: "The Hill Pantry · Himalaya Products",
    description:
      "Honey, ghee, dals, millets, pickles, chutneys, spices, and tea from around Shama, Bageshwar.",
    url: "/shop",
    type: "website",
  },
};

function featuredProducts(catalog: Catalog): CatalogProduct[] {
  const ranked = bestSellers(catalog.products, 3);
  if (ranked.length >= 3) return ranked;

  const picks = [...ranked];
  for (const product of catalog.products) {
    if (picks.length >= 3) break;
    if (!picks.some((pick) => pick.id === product.id)) picks.push(product);
  }
  return picks;
}

async function ShopFromSearch({
  searchParams,
  catalog,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
  catalog: Catalog;
}) {
  const params = await searchParams;
  const requested = Array.isArray(params.category)
    ? params.category[0]
    : params.category;
  const initialCategory =
    requested === "hot"
      ? "hot"
      : (catalog.categories.find((category) => category.slug === requested)
          ?.slug ?? "all");

  return (
    <ShopExplorer
      key={initialCategory}
      initialCategory={initialCategory}
      products={catalog.products}
      categories={catalog.categories}
    />
  );
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const catalog = await getCatalog();
  const featured = featuredProducts(catalog);

  return (
    <div className="bg-ivory-100 text-forest-950">
      <header className="relative isolate overflow-hidden bg-forest-950 pb-16 pt-32 text-ivory-50 sm:pb-20 sm:pt-40">
        <div className="absolute inset-0 opacity-[0.32]" aria-hidden="true">
          <div className="absolute -left-[25%] top-[10%] h-[42rem] w-[42rem] rounded-full border border-saffron-300/25" />
          <div className="absolute -left-[12%] top-[22%] h-[30rem] w-[30rem] rounded-full border border-ivory-100/15" />
          <div className="absolute -right-40 -top-48 h-[42rem] w-[42rem] rounded-full bg-terracotta-500/25 blur-3xl" />
        </div>
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-overlay" aria-hidden="true" />

        <Container className="relative grid items-center gap-14 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <p className="hero-reveal eyebrow flex items-center gap-3 text-saffron-300">
              <span className="h-px w-10 bg-saffron-400/70" />
              {siteConfig.locationLine}
            </p>
            <h1 className="hero-reveal mt-7 font-serif text-[clamp(4rem,9vw,7.5rem)] leading-[0.78] tracking-[-0.065em]">
              The hill
              <span className="block pl-[0.45em] italic text-saffron-300">pantry.</span>
            </h1>
            <p className="hero-reveal mt-8 max-w-lg text-base leading-8 text-ivory-100/75" style={{ animationDelay: "120ms" }}>
              Forest honey and hill ghee, gahat and rajma from field rows, pickles and chutneys cured the Kumaoni way. Real provisions from around Shama, packed close to home.
            </p>
            <div className="hero-reveal mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "200ms" }}>
              <Link href="#collection" className={buttonStyles({ variant: "saffron", size: "lg" })}>
                Explore all provisions
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/restaurant" className={buttonStyles({ variant: "outline", size: "lg", className: "border-ivory-50/35 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950" })}>
                Visit the eatery
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 border-t border-ivory-50/15 pt-5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-ivory-100/55">
              <span className="flex items-center gap-2"><PackageCheck className="h-4 w-4 text-saffron-300" aria-hidden="true" /> Packed in Shama</span>
              <span>Ships across India</span>
            </div>
          </div>

          <div className="relative mx-auto h-[25rem] w-full max-w-[31rem] sm:h-[32rem]" aria-label="Featured hill provisions">
            <div className="absolute inset-6 rounded-[50%] border border-ivory-50/15" aria-hidden="true" />
            <div className="absolute inset-16 rounded-[50%] border border-saffron-300/20" aria-hidden="true" />
            {featured.map((product, index) => {
              const variant = defaultVariant(product);
              const layout = [
                "left-[2%] top-[4%] z-30 w-[50%] -rotate-6",
                "right-0 top-[12%] z-20 w-[43%] rotate-6",
                "bottom-0 left-[22%] z-10 w-[43%] rotate-2",
              ][index];
              return (
                <div key={product.id} className={`hero-reveal absolute ${layout}`} style={{ animationDelay: `${180 + index * 110}ms` }}>
                  <div className="relative overflow-hidden rounded-[1.4rem] border border-ivory-50/20 bg-ivory-100 p-4 text-forest-950 shadow-[0_28px_70px_-25px_rgba(0,0,0,0.55)] sm:p-5">
                    <div className={cn("flex h-32 items-center justify-center rounded-xl sm:h-40", categoryTint(product.categorySlug))}>
                      <ProductArt slug={product.slug} name={product.name} className="h-full w-auto py-3" />
                    </div>
                    <div className="mt-3 flex items-end justify-between gap-2">
                      <div>
                        <p className="font-serif text-lg leading-none tracking-[-0.03em]">{product.name}</p>
                        <p className="mt-1 text-[0.55rem] font-bold uppercase tracking-[0.14em] text-stone-500">{variant.label}</p>
                      </div>
                      <span className="font-serif text-sm font-semibold text-terracotta-700">{formatInr(variant.priceInr)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
            <span className="absolute bottom-[28%] right-0 z-40 rounded-full border border-ivory-50/20 bg-forest-900/80 px-4 py-2 text-[0.58rem] font-bold uppercase tracking-[0.17em] text-ivory-100/75 backdrop-blur">
              Small batches · Hill origin
            </span>
          </div>
        </Container>
      </header>

      <div id="collection" className="scroll-mt-20 pt-8">
        <Suspense
          fallback={
            <ShopExplorer
              products={catalog.products}
              categories={catalog.categories}
            />
          }
        >
          <ShopFromSearch searchParams={searchParams} catalog={catalog} />
        </Suspense>
      </div>

      <Container className="pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-terracotta-700 px-7 py-12 text-ivory-50 sm:px-12 sm:py-16">
          <div className="grain absolute inset-0 opacity-[0.16]" aria-hidden="true" />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-saffron-200">Taste the place</p>
              <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[0.98] tracking-[-0.045em] sm:text-5xl">
                The pantry has a <span className="italic text-saffron-200">table with a view.</span>
              </h2>
            </div>
            <Link href="/restaurant" className={buttonStyles({ variant: "saffron", size: "lg", className: "shrink-0" })}>
              Meet The Click Eatery
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
