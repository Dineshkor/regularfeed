import { cn } from "@/lib/utils";

/**
 * Small stroke motifs for shop category cards, keyed by category slug.
 */

const stroke = {
  stroke: "currentColor",
  strokeWidth: 3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  fill: "none",
} as const;

function HoneyMotif() {
  return (
    <g {...stroke}>
      <path d="M32 8v14" />
      <path d="M22 22h20l-4 10H26l-4-10Z" />
      <path d="M26 32c0 6-4 9-4 14a10 10 0 0 0 20 0c0-5-4-8-4-14" />
      <path d="M28 48c1 3 3 4 5 4" strokeWidth="2.4" />
    </g>
  );
}

function MilletMotif() {
  return (
    <g {...stroke}>
      <path d="M20 54c2-16 6-28 14-38" />
      <path d="M34 16c-6 0-10-4-10-10 6 0 10 4 10 10Zm2 2c6-2 8-8 6-14-6 2-8 8-6 14Z" strokeWidth="2.6" />
      <path d="M40 54c0-10 2-18 8-24" />
      <path d="M48 30c-5 0-9-4-9-9 5 0 9 4 9 9Zm2 1c5-1 7-6 6-11-5 1-7 6-6 11Z" strokeWidth="2.6" />
      <path d="M12 54h40" />
    </g>
  );
}

function SpiceMotif() {
  return (
    <g {...stroke}>
      <path d="M14 32h36c0 12-8 20-18 20s-18-8-18-20Z" />
      <path d="M12 26h40" />
      <path d="M40 24 52 10" />
      <path d="M50 8c2-2 6-2 8 0s2 6 0 8l-4 2-4-4 0-6Z" strokeWidth="2.6" />
      <circle cx="24" cy="22" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="32" cy="20" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="40" cy="23" r="1.6" fill="currentColor" stroke="none" />
    </g>
  );
}

function TeaMotif() {
  return (
    <g {...stroke}>
      <path d="M16 30h28c0 10-6 17-14 17s-14-7-14-17Z" />
      <path d="M44 33c5 0 8 3 8 6s-4 6-9 5" />
      <path d="M24 22c-2 3 2 5 0 8m10-8c-2 3 2 5 0 8" strokeWidth="2.6" />
      <path d="M12 54h36" />
    </g>
  );
}

const motifBySlug: Record<string, () => React.JSX.Element> = {
  "hill-honey": HoneyMotif,
  "millets-pulses": MilletMotif,
  "spices-masalas": SpiceMotif,
  "teas-beverages": TeaMotif,
};

export function CategoryMotif({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const Motif = motifBySlug[slug] ?? MilletMotif;

  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      className={cn("h-14 w-14", className)}
    >
      <Motif />
    </svg>
  );
}
