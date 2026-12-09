import Link from "next/link";

import { cn } from "@/lib/utils";

import { FeedMark } from "./FeedMark";

const sizes = {
  sm: {
    mark: "h-9 w-9",
    name: "text-[1.35rem]",
    sub: "text-[0.6rem] tracking-[0.26em]",
  },
  md: {
    mark: "h-11 w-11",
    name: "text-[1.65rem]",
    sub: "text-[0.62rem] tracking-[0.3em]",
  },
  lg: {
    mark: "h-14 w-14",
    name: "text-4xl",
    sub: "text-[0.7rem] tracking-[0.32em]",
  },
} as const;

/** Regular Feed lockup: the bowl mark, the name with an italic "Feed", and the place. */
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
  const light = tone === "light";

  return (
    <Link
      href="/"
      aria-label="Regular Feed — home"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <FeedMark
        className={cn(
          styles.mark,
          "shrink-0 transition-transform duration-300 group-hover:-rotate-6",
        )}
      />
      <span className="flex flex-col">
        <span
          className={cn(
            "hero-display whitespace-nowrap font-serif leading-none tracking-[-0.035em]",
            styles.name,
            light ? "text-ivory-50" : "text-forest-950",
          )}
        >
          Regular{" "}
          <span className={cn("italic", light ? "text-saffron-300" : "text-terracotta-600")}>
            Feed
          </span>
        </span>
        <span
          className={cn(
            "mt-1 whitespace-nowrap font-sans font-bold uppercase leading-none",
            styles.sub,
            light ? "text-ivory-200/80" : "text-stone-500",
          )}
        >
          Hill pantry · Shama
        </span>
      </span>
    </Link>
  );
}
