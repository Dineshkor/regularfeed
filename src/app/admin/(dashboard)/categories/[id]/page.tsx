import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { CategoryForm } from "@/components/admin/CategoryForm";
import { DeleteCategoryButton } from "@/components/admin/DeleteButtons";
import { getAdminCatalog } from "@/lib/admin/data";

export const metadata: Metadata = {
  title: "Edit a shelf",
};

function FormSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite">
      <div className="h-28 animate-pulse rounded-2xl bg-forest-900/5" />
      <div className="mt-6 h-80 animate-pulse rounded-2xl bg-forest-900/5" />
    </div>
  );
}

async function EditShelf({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { categories, products } = await getAdminCatalog();
  const category = categories.find((entry) => entry.id === id);

  if (!category) {
    notFound();
  }

  const shelfProducts = products.filter(
    (product) => product.category_id === category.id,
  );
  const liveProducts = shelfProducts.filter((product) => product.is_active);

  return (
    <div>
      <div className="border-b border-forest-900/10 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/admin/categories"
            className="group inline-flex items-center gap-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-stone-500 transition-colors hover:text-terracotta-700"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            Shelves
          </Link>
          <DeleteCategoryButton
            categoryId={category.id}
            categoryName={category.name}
            redirectTo="/admin/categories"
          />
        </div>

        <p className="eyebrow mt-5 flex items-center gap-3 text-terracotta-700">
          <span className="h-px w-9 bg-terracotta-500/60" />
          Shelf
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-[0.95] tracking-[-0.045em] text-forest-950 sm:text-5xl">
          {category.name}
        </h1>
        <p className="mt-3 font-mono text-[0.7rem] text-stone-400">
          /{category.slug}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <p className="text-[0.7rem] text-stone-500">
            {shelfProducts.length}{" "}
            {shelfProducts.length === 1 ? "provision" : "provisions"} ·{" "}
            {liveProducts.length} live
          </p>
          <Link
            href={`/admin/products?category=${category.slug}`}
            className="group inline-flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-forest-800 transition-colors hover:text-terracotta-700"
          >
            See its provisions
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      <CategoryForm
        initial={{
          id: category.id,
          name: category.name,
          nameHi: category.name_hi ?? "",
          slug: category.slug,
          blurb: category.blurb,
          sortOrder: String(category.sort_order),
        }}
      />
    </div>
  );
}

export default function AdminEditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<FormSkeleton />}>
      <EditShelf params={params} />
    </Suspense>
  );
}
