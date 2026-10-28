"use client";

import { ChevronDown, Eye, EyeOff, Loader2 } from "lucide-react";
import { useOptimistic, useState, useTransition } from "react";

import {
  setProductStock,
  setProductVisibility,
} from "@/app/admin/actions";
import type { StockStatus } from "@/lib/admin/types";
import { stockLabel, stockStatusValues } from "@/lib/stock";
import { cn } from "@/lib/utils";

export function StockControl({
  productId,
  status,
  mixed = false,
  className,
}: {
  productId: string;
  status: StockStatus;
  mixed?: boolean;
  className?: string;
}) {
  const [value, setValue] = useOptimistic(status);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function change(next: StockStatus) {
    setError(null);

    startTransition(async () => {
      setValue(next);
      const result = await setProductStock(productId, next);

      if (!result.ok) {
        setError(result.message ?? "Stock could not be updated.");
      }
    });
  }

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div className="relative inline-flex items-center">
        <select
          value={value}
          onChange={(event) => change(event.target.value as StockStatus)}
          disabled={pending}
          aria-label="Stock state for all variants"
          title={
            mixed
              ? "Variants have different states. Choosing one applies to all."
              : undefined
          }
          className={cn(
            "h-9 w-full appearance-none rounded-lg border border-forest-900/15 bg-ivory-50 pl-3 pr-8 text-[0.72rem] font-semibold text-forest-950 outline-none transition-colors focus:border-terracotta-600 focus:ring-2 focus:ring-terracotta-500/25 disabled:opacity-60",
            mixed && "border-dashed",
          )}
        >
          {stockStatusValues.map((statusValue) => (
            <option key={statusValue} value={statusValue}>
              {stockLabel(statusValue)}
            </option>
          ))}
        </select>
        {pending ? (
          <Loader2
            className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 animate-spin text-stone-500"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        ) : (
          <ChevronDown
            className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-stone-400"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        )}
      </div>
      {mixed ? (
        <span className="text-[0.55rem] font-bold uppercase tracking-[0.12em] text-stone-400">
          Mixed states
        </span>
      ) : null}
      {error ? (
        <span role="alert" className="text-[0.6rem] leading-4 text-terracotta-700">
          {error}
        </span>
      ) : null}
    </div>
  );
}

export function VisibilityToggle({
  productId,
  isActive,
}: {
  productId: string;
  isActive: boolean;
}) {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function toggle() {
    setError(null);

    startTransition(async () => {
      const result = await setProductVisibility(productId, !isActive);

      if (!result.ok) {
        setError(result.message ?? "Visibility could not be updated.");
      }
    });
  }

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={toggle}
        disabled={pending}
        aria-pressed={isActive}
        aria-label={isActive ? "Hide from the shop" : "Show in the shop"}
        className={cn(
          "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border px-3 text-[0.65rem] font-bold uppercase tracking-[0.1em] transition-colors disabled:opacity-60",
          isActive
            ? "border-forest-800/20 bg-forest-100 text-forest-800 hover:bg-forest-100/70"
            : "border-forest-900/15 bg-ivory-100 text-stone-500 hover:text-forest-950",
        )}
      >
        {pending ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.8} aria-hidden="true" />
        ) : isActive ? (
          <Eye className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
        ) : (
          <EyeOff className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
        )}
        {isActive ? "Live" : "Hidden"}
      </button>
      {error ? (
        <span role="alert" className="text-[0.6rem] leading-4 text-terracotta-700">
          {error}
        </span>
      ) : null}
    </div>
  );
}
