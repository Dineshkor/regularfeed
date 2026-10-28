import { Flame, Layers3, Pencil, Plus, Search, SlidersHorizontal, Trophy } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { DeleteProductButton } from "@/components/admin/DeleteButtons";
import {
  StockControl,
  VisibilityToggle,
} from "@/components/admin/ProductRowControls";
import { ProductArt } from "@/components/home/ProductArt";
import { buttonStyles } from "@/components/ui/Button";
import { getAdminCatalog } from "@/lib/admin/data";
import {
  needsAttention,
  productPriceRange,
  productStockStatus,
} from "@/lib/admin/summary";
import type { AdminProduct, StockStatus } from "@/lib/admin/types";
import { categoryTint } from "@/lib/category-tints";
import { formatInr } from "@/lib/catalog";
import { stockLabel, stockStatusValues } from "@/lib/stock";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Provisions",
};

type ProductFilters = {
  q: string;
  category: string;
  stock: StockStatus | "all";
  visibility: "all" | "live" | "hidden";
  attention: boolean;
};

function readFilters(
  params: Record<string, string | string[] | undefined>,
  categorySlugs: Set<string>,
): ProductFilters {
  const first = (value: string | string[] | undefined) =>
    Array.isArray(value) ? value[0] : value;

  const stockValue = first(params.stock);
  const visibilityValue = first(params.visibility);
  const categoryValue = first(params.category) ?? "all";

  return {
    q: (first(params.q) ?? "").trim().slice(0, 80),
    category:
      categoryValue === "all" || categorySlugs.has(categoryValue)
        ? categoryValue
        : "all",
    stock: stockStatusValues.includes(stockValue as StockStatus)
      ? (stockValue as StockStatus)
      : "all",
    visibility:
      visibilityValue === "live" || visibilityValue === "hidden"
        ? visibilityValue
        : "all",
    attention: first(params.attention) === "1",
  };
}

function sortForShelf(products: AdminProduct[]): AdminProduct[] {
  return [...products].sort(
    (left, right) =>
      (left.categoryName ?? "").localeCompare(right.categoryName ?? "") ||
      left.sort_order - right.sort_order ||
      left.name.localeCompare(right.name),
  );
}

function filterProducts(
  products: AdminProduct[],
  filters: ProductFilters,
): AdminProduct[] {
  const needle = filters.q.toLowerCase();

  return products.filter((product) => {
    if (filters.category !== "all" && product.categorySlug !== filters.category) {
      return false;
    }

    if (
      filters.stock !== "all" &&
      productStockStatus(product) !== filters.stock
    ) {
      return false;
    }

    if (filters.visibility === "live" && !product.is_active) return false;
    if (filters.visibility === "hidden" && product.is_active) return false;
    if (filters.attention && !needsAttention(product)) return false;

    if (needle) {
      const haystack =
        `${product.name} ${product.name_hi ?? ""} ${product.slug}`.toLowerCase();
      if (!haystack.includes(needle)) return false;
    }

    return true;
  });
}

function ProductsSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite">
      <div className="h-24 animate-pulse rounded-2xl bg-forest-900/5" />
      <div className="mt-6 h-36 animate-pulse rounded-2xl bg-forest-900/5" />
      <div className="mt-6 h-72 animate-pulse rounded-2xl bg-forest-900/5" />
    </div>
  );
}

async function ProductsFromSearch({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const { categories, products } = await getAdminCatalog();
  const filters = readFilters(
    params,
    new Set(categories.map((category) => category.slug)),
  );
  const filtered = sortForShelf(filterProducts(products, filters));
  const hasFilters =
    filters.q.length > 0 ||
    filters.category !== "all" ||
    filters.stock !== "all" ||
    filters.visibility !== "all" ||
    filters.attention;

  return (
    <div>
      <div className="flex flex-col justify-between gap-5 border-b border-forest-900/10 pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow flex items-center gap-3 text-terracotta-700">
            <span className="h-px w-9 bg-terracotta-500/60" />
            The pantry ledger
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[0.95] tracking-[-0.045em] text-forest-950 sm:text-5xl">
            Provisions.
          </h1>
          <p className="mt-3 max-w-xl text-[0.9rem] leading-7 text-stone-600">
            {products.length} in the ledger ·{" "}
            {products.filter((product) => product.is_active).length} live ·{" "}
            {filtered.length} matching this view.
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className={buttonStyles({ variant: "primary", size: "md" })}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add a provision
        </Link>
      </div>

      {categories.length === 0 ? (
        <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-saffron-500/30 bg-saffron-200/35 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-xl leading-tight tracking-[-0.03em] text-forest-950">
              The pantry needs a shelf first.
            </p>
            <p className="mt-1.5 text-[0.8rem] leading-6 text-forest-900/80">
              Add a category, then this page can hold its provisions.
            </p>
          </div>
          <Link
            href="/admin/categories"
            className={buttonStyles({ variant: "primary", size: "md", className: "shrink-0" })}
          >
            <Layers3 className="h-4 w-4" aria-hidden="true" />
            Manage shelves
          </Link>
        </div>
      ) : null}

      <form
        method="get"
        action="/admin/products"
        className="mt-6 rounded-2xl border border-forest-900/10 bg-ivory-50 p-4 sm:p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-[0.58rem] font-bold uppercase tracking-[0.18em] text-stone-500">
            <SlidersHorizontal className="h-3.5 w-3.5 text-terracotta-600" strokeWidth={1.8} aria-hidden="true" />
            Find a provision
          </p>
          {hasFilters ? (
            <Link
              href="/admin/products"
              className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-stone-500 transition-colors hover:text-terracotta-700"
            >
              Clear filters
            </Link>
          ) : null}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_11rem_10rem_9rem_auto]">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <input
              type="search"
              name="q"
              defaultValue={filters.q}
              placeholder="Name, Hindi name, or slug"
              aria-label="Search provisions"
              className="h-11 w-full rounded-xl border border-forest-900/15 bg-ivory-100 pl-10 pr-3 text-[0.85rem] text-forest-950 outline-none transition-colors placeholder:text-stone-400 focus:border-terracotta-600 focus:ring-2 focus:ring-terracotta-500/25"
            />
          </div>

          <select
            name="category"
            defaultValue={filters.category}
            aria-label="Filter by shelf"
            className="h-11 rounded-xl border border-forest-900/15 bg-ivory-100 px-3 text-[0.8rem] font-semibold text-forest-950 outline-none focus:border-terracotta-600 focus:ring-2 focus:ring-terracotta-500/25"
          >
            <option value="all">Every shelf</option>
            {categories.map((category) => (
              <option key={category.id} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>

          <select
            name="stock"
            defaultValue={filters.stock}
            aria-label="Filter by stock state"
            className="h-11 rounded-xl border border-forest-900/15 bg-ivory-100 px-3 text-[0.8rem] font-semibold text-forest-950 outline-none focus:border-terracotta-600 focus:ring-2 focus:ring-terracotta-500/25"
          >
            <option value="all">Any stock state</option>
            {stockStatusValues.map((status) => (
              <option key={status} value={status}>
                {stockLabel(status)}
              </option>
            ))}
          </select>

          <select
            name="visibility"
            defaultValue={filters.visibility}
            aria-label="Filter by visibility"
            className="h-11 rounded-xl border border-forest-900/15 bg-ivory-100 px-3 text-[0.8rem] font-semibold text-forest-950 outline-none focus:border-terracotta-600 focus:ring-2 focus:ring-terracotta-500/25"
          >
            <option value="all">Live &amp; hidden</option>
            <option value="live">Live only</option>
            <option value="hidden">Hidden only</option>
          </select>

          <button
            type="submit"
            className={buttonStyles({ variant: "primary", size: "md", className: "h-11" })}
          >
            Filter
          </button>
        </div>

        {filters.attention ? (
          <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-terracotta-600/25 bg-terracotta-500/8 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-terracotta-700">
            Showing provisions that need attention
            <Link
              href="/admin/products"
              className="underline decoration-terracotta-600/40 underline-offset-2"
            >
              clear
            </Link>
          </p>
        ) : null}
      </form>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-forest-900/20 bg-ivory-50 px-6 py-14 text-center">
          <p className="font-serif text-2xl leading-tight tracking-[-0.03em] text-forest-950">
            {products.length === 0
              ? "The ledger is empty."
              : "No provisions match this view."}
          </p>
          <p className="mx-auto mt-2 max-w-sm text-[0.82rem] leading-6 text-stone-500">
            {products.length === 0
              ? "Add the first provision to start stocking the storefront."
              : "Try a different shelf, stock state, or search term."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            {hasFilters ? (
              <Link
                href="/admin/products"
                className={buttonStyles({ variant: "outline", size: "md" })}
              >
                Clear filters
              </Link>
            ) : null}
            <Link
              href="/admin/products/new"
              className={buttonStyles({ variant: "primary", size: "md" })}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add a provision
            </Link>
          </div>
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-forest-900/8 overflow-hidden rounded-2xl border border-forest-900/10 bg-ivory-50">
          {filtered.map((product) => {
            const status = productStockStatus(product);
            const mixed =
              new Set(product.variants.map((variant) => variant.stock_status))
                .size > 1;
            const range = productPriceRange(product);
            const image = product.images[0];

            return (
              <li
                key={product.id}
                className="flex flex-col gap-4 px-4 py-4 transition-colors hover:bg-ivory-100/60 sm:px-5 md:flex-row md:items-center md:gap-5"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <Link
                    href={`/admin/products/${product.id}`}
                    aria-label={`Edit ${product.name}`}
                    className={cn(
                      "relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-forest-900/10",
                      categoryTint(product.categorySlug ?? ""),
                    )}
                  >
                    {image ? (
                      <Image
                        src={image}
                        alt=""
                        width={56}
                        height={56}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ProductArt
                        slug={product.slug}
                        name={product.name}
                        className="h-full w-auto py-1.5"
                      />
                    )}
                  </Link>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="truncate font-serif text-lg leading-tight tracking-[-0.02em] text-forest-950 transition-colors hover:text-terracotta-700"
                      >
                        {product.name}
                      </Link>
                      {product.best_seller_rank !== null ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-saffron-500/35 bg-saffron-200/50 px-2 py-0.5 text-[0.5rem] font-bold uppercase tracking-[0.1em] text-forest-900">
                          <Trophy className="h-2.5 w-2.5" strokeWidth={1.8} aria-hidden="true" />
                          Rank {product.best_seller_rank}
                        </span>
                      ) : null}
                      {product.trending_rank !== null ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-terracotta-600/30 bg-terracotta-500/10 px-2 py-0.5 text-[0.5rem] font-bold uppercase tracking-[0.1em] text-terracotta-700">
                          <Flame className="h-2.5 w-2.5" strokeWidth={1.8} aria-hidden="true" />
                          Hot {product.trending_rank}
                        </span>
                      ) : null}
                      {product.is_seasonal ? (
                        <span className="rounded-full border border-forest-800/20 bg-forest-100 px-2 py-0.5 text-[0.5rem] font-bold uppercase tracking-[0.1em] text-forest-800">
                          Seasonal
                        </span>
                      ) : null}
                      {!product.is_active ? (
                        <span className="rounded-full border border-forest-900/15 bg-ivory-100 px-2 py-0.5 text-[0.5rem] font-bold uppercase tracking-[0.1em] text-stone-500">
                          Hidden
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 truncate text-[0.68rem] text-stone-500">
                      {product.name_hi ? (
                        <span className="font-hindi">{product.name_hi} · </span>
                      ) : null}
                      {product.categoryName ?? "No shelf"} ·{" "}
                      {product.variants.length}{" "}
                      {product.variants.length === 1 ? "variant" : "variants"}
                      {range ? (
                        <>
                          {" "}
                          ·{" "}
                          {range.min === range.max
                            ? formatInr(range.min)
                            : `${formatInr(range.min)}–${formatInr(range.max)}`}
                        </>
                      ) : null}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-end gap-2.5 md:justify-end">
                  <StockControl productId={product.id} status={status} mixed={mixed} />
                  <VisibilityToggle
                    productId={product.id}
                    isActive={product.is_active}
                  />
                  <Link
                    href={`/admin/products/${product.id}`}
                    aria-label={`Edit ${product.name}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-forest-900/5 hover:text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-900/30"
                  >
                    <Pencil className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  </Link>
                  <DeleteProductButton
                    productId={product.id}
                    productName={product.name}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<ProductsSkeleton />}>
      <ProductsFromSearch searchParams={searchParams} />
    </Suspense>
  );
}
