import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { DeleteProductButton } from "@/components/admin/DeleteButtons";
import { ProductForm } from "@/components/admin/ProductForm";
import { StockBadge } from "@/components/admin/StockBadge";
import { getAdminCatalog } from "@/lib/admin/data";
import { productStockStatus } from "@/lib/admin/summary";
import type { ProductFormValues } from "@/lib/admin/types";

export const metadata: Metadata = {
  title: "Edit a provision",
};

function FormSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite">
      <div className="h-28 animate-pulse rounded-2xl bg-forest-900/5" />
      <div className="mt-6 h-80 animate-pulse rounded-2xl bg-forest-900/5" />
    </div>
  );
}

async function EditProduct({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string | string[] }>;
}) {
  const [{ id }, paramsValue] = await Promise.all([params, searchParams]);
  const { categories, products } = await getAdminCatalog();
  const product = products.find((entry) => entry.id === id);

  if (!product) {
    notFound();
  }

  const savedValue = Array.isArray(paramsValue.saved)
    ? paramsValue.saved[0]
    : paramsValue.saved;
  const justSaved = savedValue === "1";

  const initial: ProductFormValues = {
    id: product.id,
    name: product.name,
    nameHi: product.name_hi ?? "",
    slug: product.slug,
    categoryId: product.category_id,
    description: product.description,
    images: product.images.join("\n"),
    origin: product.origin ?? "",
    shelfLife: product.shelf_life ?? "",
    storageTips: product.storage_tips ?? "",
    seasonNote: product.season_note ?? "",
    isActive: product.is_active,
    isSeasonal: product.is_seasonal,
    bestSellerRank:
      product.best_seller_rank === null
        ? ""
        : String(product.best_seller_rank),
    trendingRank:
      product.trending_rank === null ? "" : String(product.trending_rank),
    sortOrder: String(product.sort_order),
    variants: product.variants.map((variant, index) => ({
      key: variant.id ?? `variant-${index}`,
      id: variant.id,
      label: variant.label,
      priceInr: String(variant.price_inr),
      stockStatus: variant.stock_status,
    })),
  };

  return (
    <div>
      <div className="border-b border-forest-900/10 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/admin/products"
            className="group inline-flex items-center gap-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-stone-500 transition-colors hover:text-terracotta-700"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            Provisions
          </Link>
          <div className="flex items-center gap-2">
            {product.is_active ? (
              <Link
                href="/shop"
                className="group inline-flex items-center gap-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-forest-800 transition-colors hover:text-terracotta-700"
              >
                View the shop
                <ExternalLink
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </Link>
            ) : (
              <span className="rounded-full border border-forest-900/15 bg-ivory-50 px-2.5 py-1 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-stone-500">
                Hidden from shop
              </span>
            )}
            <DeleteProductButton
              productId={product.id}
              productName={product.name}
              redirectTo="/admin/products"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <p className="eyebrow flex items-center gap-3 text-terracotta-700">
            <span className="h-px w-9 bg-terracotta-500/60" />
            {product.categoryName ?? "Unshelved"}
          </p>
          <StockBadge status={productStockStatus(product)} />
        </div>
        <h1 className="mt-4 font-serif text-4xl leading-[0.95] tracking-[-0.045em] text-forest-950 sm:text-5xl">
          {product.name}
        </h1>
        <p className="mt-3 font-mono text-[0.7rem] text-stone-400">
          /{product.slug}
        </p>
      </div>

      {justSaved ? (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-2xl border border-forest-800/20 bg-forest-100/70 px-4 py-3.5"
        >
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest-900 text-ivory-50">
            <Check className="h-3 w-3" strokeWidth={2.4} aria-hidden="true" />
          </span>
          <p className="text-[0.8rem] leading-6 text-forest-900">
            Saved. The storefront now shows this version of the provision.
          </p>
        </div>
      ) : null}

      <ProductForm
        initial={initial}
        categories={categories.map((category) => ({
          id: category.id,
          name: category.name,
        }))}
      />
    </div>
  );
}

export default function AdminEditProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<FormSkeleton />}>
      <EditProduct params={params} searchParams={searchParams} />
    </Suspense>
  );
}
