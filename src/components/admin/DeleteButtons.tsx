"use client";

import { Loader2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { deleteCategory, deleteProduct } from "@/app/admin/actions";
import { cn } from "@/lib/utils";

function ConfirmDelete({
  name,
  onDelete,
  redirectTo,
}: {
  name: string;
  onDelete: () => Promise<{ ok: boolean; message?: string }>;
  redirectTo?: string;
}) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function remove() {
    setError(null);

    startTransition(async () => {
      const result = await onDelete();

      if (!result.ok) {
        setError(result.message ?? "Could not delete this. Try again.");
        setConfirming(false);
        return;
      }

      if (redirectTo) {
        router.push(redirectTo);
      }
    });
  }

  return (
    <div className="flex flex-col items-end gap-1">
      {confirming ? (
        <div
          role="group"
          aria-label={`Confirm deleting ${name}`}
          className="inline-flex items-center gap-1 rounded-lg border border-terracotta-600/30 bg-terracotta-500/8 p-1"
        >
          <span className="px-1.5 text-[0.6rem] font-bold uppercase tracking-[0.1em] text-terracotta-700">
            Delete?
          </span>
          <button
            type="button"
            onClick={remove}
            disabled={pending}
            className="inline-flex h-7 items-center gap-1 rounded-md bg-terracotta-600 px-2 text-[0.6rem] font-bold uppercase tracking-[0.08em] text-ivory-50 transition-colors hover:bg-terracotta-700 disabled:opacity-60"
          >
            {pending ? (
              <Loader2 className="h-3 w-3 animate-spin" strokeWidth={2} aria-hidden="true" />
            ) : null}
            Yes
          </button>
          <button
            type="button"
            onClick={() => {
              setConfirming(false);
              setError(null);
            }}
            disabled={pending}
            className="inline-flex h-7 items-center rounded-md px-2 text-[0.6rem] font-bold uppercase tracking-[0.08em] text-stone-500 transition-colors hover:text-forest-950 disabled:opacity-60"
          >
            No
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            setConfirming(true);
            setError(null);
          }}
          aria-label={`Delete ${name}`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-terracotta-500/10 hover:text-terracotta-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-500/40"
        >
          <Trash2 className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
        </button>
      )}
      {error ? (
        <span
          role="alert"
          className={cn("max-w-[16rem] text-right text-[0.6rem] leading-4 text-terracotta-700")}
        >
          {error}
        </span>
      ) : null}
    </div>
  );
}

export function DeleteProductButton({
  productId,
  productName,
  redirectTo,
}: {
  productId: string;
  productName: string;
  redirectTo?: string;
}) {
  return (
    <ConfirmDelete
      name={productName}
      onDelete={() => deleteProduct(productId)}
      redirectTo={redirectTo}
    />
  );
}

export function DeleteCategoryButton({
  categoryId,
  categoryName,
  redirectTo,
}: {
  categoryId: string;
  categoryName: string;
  redirectTo?: string;
}) {
  return (
    <ConfirmDelete
      name={categoryName}
      onDelete={() => deleteCategory(categoryId)}
      redirectTo={redirectTo}
    />
  );
}
