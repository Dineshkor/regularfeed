import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/Button";

export default function AdminNotFound() {
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <p className="eyebrow text-terracotta-700">Not in the ledger</p>
      <h1 className="mt-4 font-serif text-3xl leading-[1] tracking-[-0.04em] text-forest-950">
        That page has no shelf here.
      </h1>
      <p className="mx-auto mt-3 max-w-sm text-[0.85rem] leading-7 text-stone-600">
        The provision or shelf may have been deleted, or the address is wrong.
      </p>
      <Link
        href="/admin"
        className={buttonStyles({ variant: "primary", size: "md", className: "mt-7" })}
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to the overview
      </Link>
    </div>
  );
}
