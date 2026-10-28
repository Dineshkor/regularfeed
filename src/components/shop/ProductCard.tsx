import { ArrowUpRight, Flame } from "lucide-react";
import Link from "next/link";

import { ProductArt } from "@/components/home/ProductArt";
import { QuickAddButton } from "@/components/shop/QuickAddButton";
import {
  defaultVariant,
  formatInr,
  stockLabel,
  type CatalogProduct,
} from "@/lib/catalog";
import { categoryTint } from "@/lib/category-tints";
import { cn } from "@/lib/utils";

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
        "group relative flex h-full min-h-[30rem] flex-col overflow-hidden rounded-[1.75rem] border border-forest-900/12 bg-ivory-50 shadow-[0_24px_70px_-60px_rgba(14,29,22,0.65)] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-forest-900/25 hover:shadow-lift",
        className,
      )}
    >
      <div className={cn("relative min-h-64 flex-1 overflow-hidden border-b border-forest-900/10 p-7", categoryTint(product.categorySlug))}>
        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {product.isSeasonal ? (
              <span className="rounded-full bg-saffron-400 px-3 py-1 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-forest-950">Seasonal</span>
            ) : null}
            {typeof product.trendingRank === "number" ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-terracotta-600 px-3 py-1 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-ivory-50">
                <Flame className="h-3 w-3" strokeWidth={1.9} aria-hidden="true" />
                Hot
              </span>
            ) : null}
            {variant.stockStatus !== "in_stock" ? (
              <span className="rounded-full border border-forest-900/15 bg-ivory-50/85 px-3 py-1 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-stone-600 backdrop-blur-sm">
                {stockLabel(variant.stockStatus)}
              </span>
            ) : null}
          </div>
          {typeof index === "number" ? (
            <span className="font-serif text-sm italic text-forest-950/35">{String(index + 1).padStart(2, "0")}</span>
          ) : null}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-12 flex items-center justify-center">
          <div className="absolute h-40 w-40 rounded-full border border-forest-900/10 bg-ivory-50/25 blur-[1px] transition-transform duration-700 group-hover:scale-110" aria-hidden="true" />
          <ProductArt
            slug={product.slug}
            name={product.name}
            image={product.image}
            className="relative h-[13rem] w-auto max-w-[78%] drop-shadow-[0_24px_20px_rgba(14,29,22,0.18)] transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-[1.04]"
          />
        </div>

        <span className="absolute bottom-4 left-5 text-[0.58rem] font-bold uppercase tracking-[0.18em] text-forest-900/55">
          {product.origin}
        </span>
      </div>

      <div className="flex flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-[1.55rem] leading-[1.05] tracking-[-0.035em] text-forest-950">{product.name}</h3>
            <p className="mt-1 font-hindi text-[0.76rem] text-terracotta-700">{product.nameHi}</p>
          </div>
          <Link href="/shop" aria-label={`See ${product.name} in the shop`} className="mt-1 inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-forest-900/15 text-forest-800 transition-colors hover:border-forest-900 hover:bg-forest-900 hover:text-ivory-50">
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-3 text-[0.84rem] leading-6 text-stone-600">{product.tagline}</p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <div>
            <p className="font-serif text-2xl tracking-[-0.03em] text-forest-950">{formatInr(variant.priceInr)}</p>
            <p className="mt-0.5 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-stone-500">{unavailable ? stockLabel(variant.stockStatus) : `From ${variant.label}`}</p>
          </div>
          <QuickAddButton variantId={variant.id} productName={product.name} stockStatus={variant.stockStatus} />
        </div>
      </div>
    </article>
  );
}
