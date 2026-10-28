import {
  ArrowRight,
  ArrowUpRight,
  CircleAlert,
  EyeOff,
  Layers3,
  Package,
  Plus,
  Sparkles,
  Trophy,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { StockBadge } from "@/components/admin/StockBadge";
import { buttonStyles } from "@/components/ui/Button";
import { formatInr } from "@/lib/catalog";
import { getAdminCatalog } from "@/lib/admin/data";
import {
  needsAttention,
  productPriceRange,
  productStockStatus,
} from "@/lib/admin/summary";

export const metadata: Metadata = {
  title: "Overview",
};

export default async function AdminOverviewPage() {
  const { categories, products } = await getAdminCatalog();

  const active = products.filter((product) => product.is_active);
  const hidden = products.filter((product) => !product.is_active);
  const attention = products
    .filter(needsAttention)
    .sort((left, right) => {
      if (left.is_active !== right.is_active) return left.is_active ? -1 : 1;
      return left.name.localeCompare(right.name);
    });
  const unavailable = products.filter((product) => {
    const status = productStockStatus(product);
    return status === "out_of_stock" || status === "coming_soon";
  });

  const shelfCounts = categories
    .map((category) => ({
      ...category,
      count: products.filter(
        (product) => product.category_id === category.id,
      ).length,
    }))
    .sort(
      (left, right) =>
        right.count - left.count || left.name.localeCompare(right.name),
    );
  const shelvesInUse = shelfCounts.filter((shelf) => shelf.count > 0).length;

  const ranked = products
    .filter((product) => product.best_seller_rank !== null)
    .sort(
      (left, right) =>
        (left.best_seller_rank ?? 0) - (right.best_seller_rank ?? 0),
    );
  const seasonal = active.filter((product) => product.is_seasonal);

  const stats = [
    {
      label: "Provisions",
      value: products.length,
      note: `${active.length} live on the shop`,
      icon: Package,
    },
    {
      label: "Shelves",
      value: categories.length,
      note: `${shelvesInUse} holding stock`,
      icon: Layers3,
    },
    {
      label: "Need attention",
      value: attention.length,
      note: `${unavailable.length} sold out or arriving`,
      icon: CircleAlert,
    },
    {
      label: "Hidden",
      value: hidden.length,
      note: "kept out of the storefront",
      icon: EyeOff,
    },
  ] as const;

  return (
    <div>
      <div className="flex flex-col justify-between gap-6 border-b border-forest-900/10 pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow flex items-center gap-3 text-terracotta-700">
            <span className="h-px w-9 bg-terracotta-500/60" />
            Overview · Shama
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[0.95] tracking-[-0.045em] text-forest-950 sm:text-5xl">
            The shop{" "}
            <span className="italic text-terracotta-600">ledger.</span>
          </h1>
          <p className="mt-3 max-w-xl text-[0.9rem] leading-7 text-stone-600">
            What is on the shelves, what needs a hand, and what the storefront
            is showing right now.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/admin/products/new"
            className={buttonStyles({ variant: "primary", size: "md" })}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add a provision
          </Link>
          <Link
            href="/admin/categories"
            className={buttonStyles({ variant: "outline", size: "md" })}
          >
            <Layers3 className="h-4 w-4" aria-hidden="true" />
            Manage shelves
          </Link>
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-forest-900/10 bg-ivory-50 p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-[0.58rem] font-bold uppercase tracking-[0.18em] text-stone-500">
                  {stat.label}
                </p>
                <Icon
                  className="h-4 w-4 text-terracotta-600"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </div>
              <p className="mt-4 font-serif text-4xl leading-none tracking-[-0.04em] text-forest-950">
                {String(stat.value).padStart(2, "0")}
              </p>
              <p className="mt-2 text-[0.7rem] leading-5 text-stone-500">
                {stat.note}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <section className="rounded-2xl border border-forest-900/10 bg-ivory-50 p-5 sm:p-6">
          <div className="flex items-end justify-between gap-4 border-b border-forest-900/10 pb-4">
            <div>
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.18em] text-stone-500">
                The shelves
              </p>
              <h2 className="mt-2 font-serif text-2xl leading-none tracking-[-0.03em] text-forest-950">
                Where everything sits.
              </h2>
            </div>
            <Link
              href="/admin/categories"
              className="group inline-flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-forest-800 transition-colors hover:text-terracotta-700"
            >
              All shelves
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
          </div>

          {shelfCounts.length === 0 ? (
            <p className="mt-5 text-[0.82rem] leading-6 text-stone-500">
              No shelves yet. Add one before placing provisions.
            </p>
          ) : (
            <ul className="mt-2 divide-y divide-forest-900/8">
              {shelfCounts.map((shelf) => (
                <li key={shelf.id}>
                  <Link
                    href={`/admin/products?category=${shelf.slug}`}
                    className="group flex items-center justify-between gap-4 py-3"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[0.85rem] font-semibold text-forest-950">
                        {shelf.name}
                      </span>
                      <span className="mt-0.5 block text-[0.62rem] text-stone-400">
                        {shelf.slug}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-stone-500">
                        {shelf.count} {shelf.count === 1 ? "item" : "items"}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-forest-800/35 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-terracotta-700"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-forest-900/10 bg-ivory-50 p-5 sm:p-6">
          <div className="flex items-end justify-between gap-4 border-b border-forest-900/10 pb-4">
            <div>
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.18em] text-stone-500">
                Needs attention
              </p>
              <h2 className="mt-2 font-serif text-2xl leading-none tracking-[-0.03em] text-forest-950">
                A hand on the shelf.
              </h2>
            </div>
            <Link
              href="/admin/products?attention=1"
              className="group inline-flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-forest-800 transition-colors hover:text-terracotta-700"
            >
              Review
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
          </div>

          {attention.length === 0 ? (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-forest-800/15 bg-forest-100/60 p-4">
              <Sparkles
                className="mt-0.5 h-4 w-4 shrink-0 text-forest-800"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <p className="text-[0.8rem] leading-6 text-forest-900">
                Every shelf is stocked and visible. Nothing needs a hand right
                now.
              </p>
            </div>
          ) : (
            <ul className="mt-2 divide-y divide-forest-900/8">
              {attention.slice(0, 5).map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/admin/products/${product.id}`}
                    className="group flex items-center justify-between gap-3 py-3"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[0.85rem] font-semibold text-forest-950">
                        {product.name}
                      </span>
                      <span className="mt-0.5 block text-[0.62rem] text-stone-400">
                        {product.categoryName ?? "No shelf"}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      {!product.is_active ? (
                        <span className="rounded-full border border-forest-900/15 bg-ivory-100 px-2 py-1 text-[0.52rem] font-bold uppercase tracking-[0.12em] text-stone-500">
                          Hidden
                        </span>
                      ) : null}
                      <StockBadge status={productStockStatus(product)} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {attention.length > 5 ? (
            <p className="mt-3 border-t border-forest-900/8 pt-3 text-[0.65rem] text-stone-400">
              and {attention.length - 5} more
            </p>
          ) : null}
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-forest-900/10 bg-ivory-50 p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-3 border-b border-forest-900/10 pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[0.58rem] font-bold uppercase tracking-[0.18em] text-stone-500">
              Front of the shop
            </p>
            <h2 className="mt-2 font-serif text-2xl leading-none tracking-[-0.03em] text-forest-950">
              What the home page is showing.
            </h2>
          </div>
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-forest-800 transition-colors hover:text-terracotta-700"
          >
            See it live
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-5 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-stone-500">
              <Trophy className="h-3.5 w-3.5 text-terracotta-600" strokeWidth={1.8} aria-hidden="true" />
              Best sellers board
            </p>
            {ranked.length === 0 ? (
              <p className="mt-3 text-[0.8rem] leading-6 text-stone-500">
                No ranks set yet. Open a provision and give it a best-seller
                rank to pin it to the board.
              </p>
            ) : (
              <ol className="mt-3 space-y-2">
                {ranked.slice(0, 4).map((product) => {
                  const range = productPriceRange(product);

                  return (
                    <li key={product.id}>
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="flex items-center justify-between gap-3 text-[0.8rem] transition-colors hover:text-terracotta-700"
                      >
                        <span className="flex min-w-0 items-baseline gap-3">
                          <span className="font-serif text-lg leading-none text-terracotta-600/70">
                            {String(product.best_seller_rank).padStart(2, "0")}
                          </span>
                          <span className="truncate font-semibold text-forest-950">
                            {product.name}
                          </span>
                        </span>
                        <span className="shrink-0 text-[0.7rem] tabular-nums text-stone-500">
                          {range
                            ? formatInr(range.min)
                            : "—"}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>

          <div>
            <p className="flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-stone-500">
              <Sparkles className="h-3.5 w-3.5 text-terracotta-600" strokeWidth={1.8} aria-hidden="true" />
              Seasonal shelf
            </p>
            {seasonal.length === 0 ? (
              <p className="mt-3 text-[0.8rem] leading-6 text-stone-500">
                Nothing is marked seasonal. Tick “in season” on a live provision
                to place it on the shelf.
              </p>
            ) : (
              <div className="mt-3 flex flex-wrap gap-2">
                {seasonal.map((product) => (
                  <Link
                    key={product.id}
                    href={`/admin/products/${product.id}`}
                    className="rounded-full border border-forest-900/12 bg-ivory-100 px-3 py-1.5 text-[0.72rem] font-semibold text-forest-900 transition-colors hover:border-terracotta-600/40 hover:text-terracotta-700"
                  >
                    {product.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
