import { ArrowLeft, Layers3 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { ProductForm } from "@/components/admin/ProductForm";
import { buttonStyles } from "@/components/ui/Button";
import { getAdminCatalog } from "@/lib/admin/data";
import type { ProductFormValues } from "@/lib/admin/types";

export const metadata: Metadata = {
  title: "Add a provision",
};

function FormSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite">
      <div className="h-24 animate-pulse rounded-2xl bg-forest-900/5" />
      <div className="mt-6 h-80 animate-pulse rounded-2xl bg-forest-900/5" />
    </div>
  );
}

async function NewProduct() {
  const { categories } = await getAdminCatalog();

  const initial: ProductFormValues = {
    name: "",
    nameHi: "",
    slug: "",
    categoryId: categories[0]?.id ?? "",
    description: "",
    images: "",
    origin: "",
    shelfLife: "",
    storageTips: "",
    seasonNote: "",
    isActive: true,
    isSeasonal: false,
    bestSellerRank: "",
    trendingRank: "",
    sortOrder: "",
    variants: [
      {
        key: "initial",
        label: "",
        priceInr: "",
        stockStatus: "in_stock",
      },
    ],
  };

  return (
    <div>
      <div className="border-b border-forest-900/10 pb-8">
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
        <p className="eyebrow mt-5 flex items-center gap-3 text-terracotta-700">
          <span className="h-px w-9 bg-terracotta-500/60" />
          New provision
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-[0.95] tracking-[-0.045em] text-forest-950 sm:text-5xl">
          Add to the{" "}
          <span className="italic text-terracotta-600">pantry.</span>
        </h1>
        <p className="mt-3 max-w-xl text-[0.9rem] leading-7 text-stone-600">
          One provision, its sizes, and where it sits on the shelves. Hindi
          names and pictures are optional.
        </p>
      </div>

      {categories.length === 0 ? (
        <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-saffron-500/30 bg-saffron-200/35 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-xl leading-tight tracking-[-0.03em] text-forest-950">
              Add a shelf before a provision.
            </p>
            <p className="mt-1.5 max-w-lg text-[0.8rem] leading-6 text-forest-900/80">
              Every provision belongs to a category. Create the first shelf,
              then come back here.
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
      ) : (
        <ProductForm
          initial={initial}
          categories={categories.map((category) => ({
            id: category.id,
            name: category.name,
          }))}
        />
      )}
    </div>
  );
}

export default function AdminNewProductPage() {
  return (
    <Suspense fallback={<FormSkeleton />}>
      <NewProduct />
    </Suspense>
  );
}
