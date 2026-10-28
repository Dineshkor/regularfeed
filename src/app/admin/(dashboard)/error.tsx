"use client";

import { RefreshCw, TriangleAlert } from "lucide-react";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/Button";

export default function AdminError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-terracotta-600/25 bg-terracotta-500/10 text-terracotta-700">
        <TriangleAlert className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
      </span>
      <h1 className="mt-5 font-serif text-3xl leading-[1] tracking-[-0.04em] text-forest-950">
        The ledger did not open.
      </h1>
      <p className="mx-auto mt-3 max-w-sm text-[0.85rem] leading-7 text-stone-600">
        Something interrupted the connection to the shop database. Try again;
        if it keeps happening, check the Supabase project and migrations.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-2.5">
        <button
          type="button"
          onClick={reset}
          className={buttonStyles({ variant: "primary", size: "md" })}
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Try again
        </button>
        <Link
          href="/admin"
          className={buttonStyles({ variant: "outline", size: "md" })}
        >
          Back to the overview
        </Link>
      </div>
    </div>
  );
}
