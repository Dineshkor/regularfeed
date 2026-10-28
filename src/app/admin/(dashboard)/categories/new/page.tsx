import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { CategoryForm } from "@/components/admin/CategoryForm";

export const metadata: Metadata = {
  title: "Add a shelf",
};

export default function AdminNewCategoryPage() {
  return (
    <div>
      <div className="border-b border-forest-900/10 pb-8">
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
        <p className="eyebrow mt-5 flex items-center gap-3 text-terracotta-700">
          <span className="h-px w-9 bg-terracotta-500/60" />
          New shelf
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-[0.95] tracking-[-0.045em] text-forest-950 sm:text-5xl">
          Add a{" "}
          <span className="italic text-terracotta-600">shelf.</span>
        </h1>
        <p className="mt-3 max-w-xl text-[0.9rem] leading-7 text-stone-600">
          Group provisions under a shelf such as Hill honey, Pickles &amp;
          preserves, or Teas &amp; beverages.
        </p>
      </div>

      <CategoryForm
        initial={{
          name: "",
          nameHi: "",
          slug: "",
          blurb: "",
          sortOrder: "",
        }}
      />
    </div>
  );
}
