import Link from "next/link";

import { cn } from "@/lib/utils";

import { MountainMark } from "./MountainMark";

const sizes = {
  sm: {
    mark: "h-9 w-9",
    name: "text-xl",
    sub: "text-[0.52rem] tracking-[0.3em]",
  },
  md: {
    mark: "h-11 w-11",
    name: "text-2xl",
    sub: "text-[0.58rem] tracking-[0.32em]",
  },
  lg: {
    mark: "h-14 w-14",
    name: "text-3xl",
    sub: "text-[0.65rem] tracking-[0.34em]",
  },
} as const;

export function Wordmark({
  tone = "dark",
  size = "md",
  className,
}: {
  tone?: "dark" | "light";
  size?: keyof typeof sizes;
  className?: string;
}) {
  const styles = sizes[size];

  return (
    <Link
      href="/"
      aria-label="Himalaya Products — home"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <MountainMark
        className={cn(
          styles.mark,
          "shrink-0 transition-transform duration-300 group-hover:-rotate-3",
        )}
      />
      <span className="flex flex-col">
        <span
          className={cn(
            "font-serif leading-none tracking-[-0.035em]",
            styles.name,
            tone === "light" ? "text-ivory-50" : "text-forest-950",
          )}
        >
          Himalaya
        </span>
        <span
          className={cn(
            "mt-1 font-sans font-bold uppercase leading-none",
            styles.sub,
            tone === "light" ? "text-ivory-200/80" : "text-stone-500",
          )}
        >
          Products
        </span>
      </span>
    </Link>
  );
}
