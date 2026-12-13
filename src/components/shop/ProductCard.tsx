import { ArrowUpRight, Flame } from "lucide-react";
import Link from "next/link";

import { ProductArt } from "@/components/home/ProductArt";
import { AddToCartControls } from "@/components/shop/AddToCartControls";
import {
  defaultVariant,
  formatInr,
  stockLabel,
  type CatalogProduct,
} from "@/lib/catalog";
import { categoryTint } from "@/lib/category-tints";
import { cn } from "@/lib/utils";

/**
 * Phones get a compact row (photo left, details and add controls right) so
 * four or five products fit on one screen. From `sm` up it is the tall card.
 */
export function ProductCard({
  product,
  index,
  className,
}: {
  product: CatalogProduct;
  index?: number;
  className?: string;
}) {
  const variant = defaultVariant(product);
  const unavailable =
    variant.stockStatus === "out_of_stock" ||
    variant.stockStatus === "coming_soon";

  return (
    <article
      className={cn(
        "group relative flex h-full flex-row overflow-hidden rounded-[1.4rem] border border-forest-900/12 bg-ivory-50 shadow-[0_24px_70px_-60px_rgba(14,29,22,0.65)] transition-[transform,box-shadow,border-color] duration-500 hover:border-forest-900/25 sm:min-h-[30rem] sm:flex-col sm:rounded-[1.75rem] sm:hover:-translate-y-1.5 sm:hover:shadow-lift",
        className,
      )}
    >
      <div
        className={cn(
          "relative w-[7.5rem] shrink-0 overflow-hidden border-r border-forest-900/10 p-2.5 sm:min-h-64 sm:w-auto sm:flex-1 sm:border-b sm:border-r-0 sm:p-7",
          categoryTint(product.categorySlug),
        )}
      >
        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="flex flex-wrap gap-1 sm:gap-2">
            {product.isSeasonal ? (
              <span className="rounded-full bg-saffron-400 px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-forest-950 sm:px-3 sm:py-1 sm:tracking-[0.14em]">Seasonal</span>
            ) : null}
            {typeof product.trendingRank === "number" ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-terracotta-600 px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-ivory-50 sm:px-3 sm:py-1 sm:tracking-[0.14em]">
                <Flame className="h-3 w-3" strokeWidth={1.9} aria-hidden="true" />
                Hot
              </span>
            ) : null}
            {variant.stockStatus !== "in_stock" ? (
              <span className="rounded-full border border-forest-900/15 bg-ivory-50/85 px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-stone-600 backdrop-blur-sm sm:px-3 sm:py-1 sm:tracking-[0.14em]">
                {stockLabel(variant.stockStatus)}
              </span>
            ) : null}
          </div>
          {typeof index === "number" ? (
            <span className="hidden font-serif text-sm italic text-forest-950/35 sm:block">{String(index + 1).padStart(2, "0")}</span>
          ) : null}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-9 flex items-center justify-center sm:top-12">
          <div className="absolute h-24 w-24 rounded-full border border-forest-900/10 bg-ivory-50/25 blur-[1px] transition-transform duration-700 group-hover:scale-110 sm:h-40 sm:w-40" aria-hidden="true" />
          <ProductArt
            slug={product.slug}
            name={product.name}
            image={product.image}
            className="relative h-[6rem] w-auto max-w-[90%] drop-shadow-[0_16px_14px_rgba(14,29,22,0.18)] transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-[1.04] sm:h-[13rem] sm:max-w-[78%] sm:drop-shadow-[0_24px_20px_rgba(14,29,22,0.18)]"
          />
        </div>

        <span className="absolute bottom-4 left-5 hidden text-[0.65rem] font-bold uppercase tracking-[0.18em] text-forest-900/55 sm:block">
          {product.origin}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-3.5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-serif text-[1.3rem] leading-[1.05] tracking-[-0.035em] text-forest-950 sm:text-[1.55rem]">{product.name}</h3>
            <p className="mt-0.5 font-hindi text-[0.76rem] text-terracotta-700 sm:mt-1">{product.nameHi}</p>
          </div>
          <Link href="/shop" aria-label={`See ${product.name} in the shop`} className="mt-1 hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-forest-900/15 text-forest-800 transition-colors hover:border-forest-900 hover:bg-forest-900 hover:text-ivory-50 sm:inline-flex">
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-1.5 line-clamp-2 text-[0.8rem] leading-5 text-stone-600 sm:mt-3 sm:line-clamp-none sm:text-[0.84rem] sm:leading-6">{product.tagline}</p>

        <div className="mt-auto pt-3 sm:pt-6">
          <div className="flex items-baseline justify-between gap-2 sm:block">
            <p className="font-serif text-xl tracking-[-0.03em] text-forest-950 sm:text-2xl">{formatInr(variant.priceInr)}</p>
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-stone-500 sm:mt-0.5 sm:tracking-[0.16em]">{unavailable ? stockLabel(variant.stockStatus) : `From ${variant.label}`}</p>
          </div>
          <AddToCartControls className="mt-2.5 sm:mt-4" variantId={variant.id} productName={product.name} stockStatus={variant.stockStatus} />
        </div>
      </div>
    </article>
  );
}
