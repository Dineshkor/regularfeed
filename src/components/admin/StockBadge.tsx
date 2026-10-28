import type { StockStatus } from "@/lib/admin/types";
import { stockLabel } from "@/lib/stock";
import { cn } from "@/lib/utils";
const styles: Record<StockStatus, string> = {
  in_stock: "border-forest-800/20 bg-forest-100 text-forest-800",
  low: "border-saffron-500/40 bg-saffron-200/70 text-forest-900",
  out_of_stock: "border-terracotta-600/30 bg-terracotta-500/12 text-terracotta-700",
  coming_soon: "border-forest-900/15 border-dashed bg-ivory-100 text-stone-600",
};

export function StockBadge({
  status,
  className,
}: {
  status: StockStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.55rem] font-bold uppercase tracking-[0.12em]",
        styles[status],
        className,
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "in_stock"
            ? "bg-forest-700"
            : status === "low"
              ? "bg-saffron-600"
              : status === "out_of_stock"
                ? "bg-terracotta-600"
                : "bg-stone-400",
        )}
        aria-hidden="true"
      />
      {stockLabel(status)}
    </span>
  );
}
