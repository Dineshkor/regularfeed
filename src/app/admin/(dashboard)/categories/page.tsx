import { ArrowRight, Check, Layers3, Pencil, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { DeleteCategoryButton } from "@/components/admin/DeleteButtons";
import { buttonStyles } from "@/components/ui/Button";
import { getAdminCatalog } from "@/lib/admin/data";

export const metadata: Metadata = {
  title: "Shelves",
};

function ShelvesSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite">
      <div className="h-24 animate-pulse rounded-2xl bg-forest-900/5" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="h-44 animate-pulse rounded-2xl bg-forest-900/5" />
        <div className="h-44 animate-pulse rounded-2xl bg-forest-900/5" />
      </div>
    </div>
  );
}

async function ShelvesFromSearch({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string | string[] }>;
}) {
  const [{ categories, products }, params] = await Promise.all([
    getAdminCatalog(),
    searchParams,
  ]);
  const savedValue = Array.isArray(params.saved)
    ? params.saved[0]
    : params.saved;
  const justSaved = savedValue === "1";

  const shelves = categories.map((category) => {
    const shelfProducts = products.filter(
      (product) => product.category_id === category.id,
    );

    return {
      ...category,
      count: shelfProducts.length,
      liveCount: shelfProducts.filter((product) => product.is_active).length,
    };
  });

  return (
    <div>
      <div className="flex flex-col justify-between gap-5 border-b border-forest-900/10 pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow flex items-center gap-3 text-terracotta-700">
            <span className="h-px w-9 bg-terracotta-500/60" />
            The pantry map
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[0.95] tracking-[-0.045em] text-forest-950 sm:text-5xl">
            Shelves.
          </h1>
          <p className="mt-3 max-w-xl text-[0.9rem] leading-7 text-stone-600">
            {categories.length} shelves organising {products.length} provisions.
            A shelf can only be removed once it is empty.
          </p>
        </div>
        <Link
          href="/admin/categories/new"
          className={buttonStyles({ variant: "primary", size: "md" })}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add a shelf
        </Link>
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
            Saved. The shop filter and pantry index now use this shelf.
          </p>
        </div>
      ) : null}

      {shelves.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-forest-900/20 bg-ivory-50 px-6 py-14 text-center">
          <p className="font-serif text-2xl leading-tight tracking-[-0.03em] text-forest-950">
            No shelves yet.
          </p>
          <p className="mx-auto mt-2 max-w-sm text-[0.82rem] leading-6 text-stone-500">
            Start with a shelf such as Hill honey, Dals &amp; pulses, or Pickles
            &amp; preserves. Provisions hang from these.
          </p>
          <Link
            href="/admin/categories/new"
            className={buttonStyles({
              variant: "primary",
              size: "md",
              className: "mt-6",
            })}
          >
            <Layers3 className="h-4 w-4" aria-hidden="true" />
            Add the first shelf
          </Link>
        </div>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {shelves.map((shelf) => (
            <li
              key={shelf.id}
              className="flex flex-col rounded-2xl border border-forest-900/10 bg-ivory-50 p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="truncate font-serif text-2xl leading-none tracking-[-0.03em] text-forest-950">
                    {shelf.name}
                  </h2>
                  {shelf.name_hi ? (
                    <p className="mt-1.5 font-hindi text-[0.72rem] text-terracotta-800">
                      {shelf.name_hi}
                    </p>
                  ) : null}
                  <p className="mt-1 font-mono text-[0.65rem] text-stone-400">
                    {shelf.slug}
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-forest-900/12 bg-ivory-100 px-2.5 py-1 text-[0.55rem] font-bold uppercase tracking-[0.1em] text-stone-500">
                  Order {shelf.sort_order}
                </span>
              </div>

              <p className="mt-3 line-clamp-2 min-h-[2.6rem] text-[0.78rem] leading-6 text-stone-500">
                {shelf.blurb || "No blurb yet. Add one to describe the shelf."}
              </p>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-forest-900/8 pt-3.5">
                <div>
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-stone-500">
                    {shelf.count} {shelf.count === 1 ? "provision" : "provisions"}
                  </p>
                  <p className="mt-0.5 text-[0.6rem] text-stone-400">
                    {shelf.liveCount} live
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <Link
                    href={`/admin/products?category=${shelf.slug}`}
                    className="group inline-flex h-9 items-center gap-1 rounded-lg px-2 text-[0.6rem] font-bold uppercase tracking-[0.1em] text-forest-800 transition-colors hover:bg-forest-900/5 hover:text-terracotta-700"
                  >
                    View
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href={`/admin/categories/${shelf.id}`}
                    aria-label={`Edit ${shelf.name}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-forest-900/5 hover:text-forest-950"
                  >
                    <Pencil className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  </Link>
                  <DeleteCategoryButton
                    categoryId={shelf.id}
                    categoryName={shelf.name}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function AdminCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<ShelvesSkeleton />}>
      <ShelvesFromSearch searchParams={searchParams} />
    </Suspense>
  );
}
