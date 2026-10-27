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

function DalsMotif() {
  return (
    <g {...stroke}>
      <path d="M14 32h36c0 12-8 20-18 20s-18-8-18-20Z" />
      <path d="M12 28h40" />
      <ellipse cx="26" cy="24" rx="4.5" ry="3" transform="rotate(-18 26 24)" strokeWidth="2.4" />
      <ellipse cx="35" cy="21" rx="4.5" ry="3" transform="rotate(12 35 21)" strokeWidth="2.4" />
      <ellipse cx="41" cy="26" rx="4" ry="2.6" transform="rotate(-8 41 26)" strokeWidth="2.4" />
      <path d="M43 36c6 1 10-1 12-5" strokeWidth="2.4" />
      <path d="M20 18c-2-5 1-8 5-9 0 4-1 7-5 9Z" strokeWidth="2.4" />
    </g>
  );
}

function GheeMotif() {
  return (
    <g {...stroke}>
      <path d="M22 26h20v7c0 3 2 5 5 8 3 4 5 7 5 11 0 6-5 10-20 10S12 57 12 51c0-4 2-7 5-11 3-3 5-5 5-8v-7Z" />
      <path d="M20 22h24" />
      <path d="M27 13c3 2 3 5 0 7m10-7c3 2 3 5 0 7" strokeWidth="2.4" />
      <path d="M26 46h12" strokeWidth="2.4" />
      <path d="M47 34c5 2 7 6 6 10" strokeWidth="2.4" />
      <circle cx="52" cy="48" r="4" strokeWidth="2.4" />
    </g>
  );
}

function PickleMotif() {
  return (
    <g {...stroke}>
      <path d="M20 26h24v8c0 3 2 5 4 7 3 4 4 7 4 11 0 5-4 8-20 8s-20-3-20-8c0-4 1-7 4-11 2-2 4-4 4-7v-8Z" />
      <path d="M18 22h28" />
      <path d="M24 22c0-4 16-4 16 0" strokeWidth="2.6" />
      <path d="M35 38c4-1 7 1 7 5 0 5-5 9-10 9" strokeWidth="2.6" />
      <path d="M35 38c-1-3 1-5 3-6" strokeWidth="2.4" />
      <circle cx="26" cy="44" r="4.5" strokeWidth="2.4" />
    </g>
  );
}

function ChutneyMotif() {
  return (
    <g {...stroke}>
      <path d="M12 34h40c0 9-8 16-20 16s-20-7-20-16Z" />
      <path d="M10 30h44" />
      <path d="M22 30c0-6 4-9 10-9s10 3 10 9" />
      <path d="M42 20 52 8" strokeWidth="2.8" />
      <path d="M50 6c2-2 5-1 6 1s0 5-2 6l-4 2-2-4 2-5Z" strokeWidth="2.2" />
      <circle cx="26" cy="26" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="33" cy="24" r="1.4" fill="currentColor" stroke="none" />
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
  "dals-pulses": DalsMotif,
  "millets-grains": MilletMotif,
  "ghee-dairy": GheeMotif,
  "pickles-preserves": PickleMotif,
  "chutneys-condiments": ChutneyMotif,
  "hill-honey": HoneyMotif,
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
