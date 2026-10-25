import { cn } from "@/lib/utils";

/**
 * Illustrated product tiles. Real photography replaces these in the admin
 * (Phase 5 uploads to Supabase Storage); until then each product gets a
 * hand-drawn motif keyed by slug so cards never look empty.
 */

const stroke = {
  stroke: "#203a2d",
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function HoneyArt() {
  return (
    <g>
      <rect x="70" y="78" width="60" height="76" rx="14" fill="#efce8b" {...stroke} />
      <rect x="70" y="78" width="16" height="76" rx="8" fill="#f6e1b3" stroke="none" />
      <rect x="64" y="60" width="72" height="22" rx="8" fill="#873c28" {...stroke} />
      <path d="M100 60v-8c0-6 8-6 8-12" fill="none" {...stroke} />
      <path
        d="M84 116c0 5 3.6 9 8 9s8-4 8-9c0-4-3.6-7-8-9-4.4 2-8 5-8 9Z"
        fill="#b67c26"
        stroke="none"
      />
      <path d="M86 96h28" stroke="#b67c26" strokeWidth="3" strokeLinecap="round" />
      <path
        d="m158 46 4.5 7.5-4.5 7.5-4.5-7.5Zm14 14 4.5 7.5-4.5 7.5-4.5-7.5Z"
        fill="#d29a3d"
        stroke="none"
      />
      <path d="m40 148 4.5 7.5L40 163l-4.5-7.5Z" fill="#d29a3d" stroke="none" />
    </g>
  );
}

function MilletMixArt() {
  return (
    <g>
      <path d="M52 108h96c0 26-18 46-48 46s-48-20-48-46Z" fill="#f7f1e5" {...stroke} />
      <path d="M60 108c4-16 18-26 40-26s36 10 40 26" fill="#e4b763" {...stroke} />
      <path
        d="M84 92c1-4 6-6 10-4m-2 12c2-4 7-5 10-2m-30-2c1-3 5-5 9-4"
        fill="none"
        stroke="#b67c26"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M148 128c14 2 24-2 28-10 2 10-6 18-18 19" fill="#f7f1e5" {...stroke} />
      <circle cx="70" cy="164" r="3.5" fill="#e4b763" stroke="none" />
      <circle cx="86" cy="170" r="3" fill="#d29a3d" stroke="none" />
      <circle cx="120" cy="168" r="3.5" fill="#e4b763" stroke="none" />
    </g>
  );
}

function ManduaFlourArt() {
  return (
    <g>
      <path
        d="M66 74c-6 22-6 50 0 72 3 10 12 16 34 16s31-6 34-16c6-22 6-50 0-72-14-6-54-6-68 0Z"
        fill="#e9aa93"
        {...stroke}
      />
      <path d="M66 74c14-6 54-6 68 0-4 10-16 14-34 14s-30-4-34-14Z" fill="#d98666" {...stroke} />
      <path d="M88 66c0-8 4-12 12-12s12 4 12 12" fill="none" {...stroke} />
      <ellipse cx="100" cy="126" rx="26" ry="9" fill="#f7f1e5" stroke="none" />
      <path d="M78 122c8-5 36-5 44 0m-40 6c6-3 28-3 34 0" stroke="#dfcfb6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M138 96c10-10 24-12 32-8-2 10-12 18-26 20" fill="#f7f1e5" {...stroke} />
      <path d="M52 96c-8-4-16-2-20 4 4 6 14 8 22 5" fill="none" {...stroke} />
    </g>
  );
}

function RajmaArt() {
  return (
    <g>
      <path d="M48 104h104c-2 28-22 50-52 50s-50-22-52-50Z" fill="#c16543" {...stroke} />
      <path d="M44 96c0-6 6-10 14-10h84c8 0 14 4 14 10s-6 10-14 10H58c-8 0-14-4-14-10Z" fill="#a74d30" {...stroke} />
      {[
        [78, 130],
        [102, 138],
        [124, 128],
        [90, 146],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <path
            d={`M${cx - 9} ${cy}c0-6 4-10 9-10s9 4 9 10-4 9-9 9-9-3-9-9Z`}
            fill="#8f3322"
            stroke="none"
          />
          <path d={`M${cx - 3} ${cy - 6}c3-1 5 0 6 2`} stroke="#f7f1e5" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      ))}
      <path d="M70 78c4-8 12-12 22-10" fill="none" stroke="#427057" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="140" cy="72" r="4" fill="#427057" stroke="none" />
    </g>
  );
}

function TimurArt() {
  return (
    <g>
      <path d="M52 60c22 4 44 18 56 40 8 14 10 30 8 44" fill="none" stroke="#427057" strokeWidth="3" strokeLinecap="round" />
      <path d="M78 66c-2-8 2-16 8-20m6 34c-6-4-8-12-6-18m22 32c-2-8 2-16 8-20" fill="none" stroke="#427057" strokeWidth="2.5" strokeLinecap="round" />
      {[
        [70, 78, 6],
        [92, 96, 7],
        [112, 118, 6],
        [86, 120, 5],
        [106, 142, 6],
        [64, 102, 5],
      ].map(([cx, cy, r]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={r} fill="#c16543" stroke="none" />
          <circle cx={cx - r / 3} cy={cy - r / 3} r={r / 3} fill="#e9aa93" stroke="none" />
        </g>
      ))}
      <rect x="120" y="128" width="52" height="34" rx="8" fill="#f7f1e5" {...stroke} />
      <path d="M128 128v-6c0-4 3-6 7-6h22c4 0 7 2 7 6v6" fill="#e4b763" {...stroke} />
      <circle cx="138" cy="144" r="2.6" fill="#c16543" stroke="none" />
      <circle cx="148" cy="150" r="2.6" fill="#c16543" stroke="none" />
      <circle cx="158" cy="142" r="2.6" fill="#c16543" stroke="none" />
    </g>
  );
}

function BuranshArt() {
  return (
    <g>
      <path
        d="M88 52h24v14c0 6 2 10 6 14 6 7 10 13 10 24v40c0 10-8 18-18 18h-20c-10 0-18-8-18-18v-40c0-11 4-17 10-24 4-4 6-8 6-14V52Z"
        fill="#f7f1e5"
        {...stroke}
      />
      <path
        d="M74 108c0-9 3-14 8-20 4-4 6-8 6-14h24c0 6 2 10 6 14 5 6 8 11 8 20v34c0 8-6 14-14 14H88c-8 0-14-6-14-14v-34Z"
        fill="#b84a3e"
        stroke="none"
      />
      <rect x="84" y="40" width="32" height="16" rx="5" fill="#427057" {...stroke} />
      <rect x="82" y="116" width="36" height="22" rx="4" fill="#f7f1e5" {...stroke} />
      <path d="M88 127h24" stroke="#b84a3e" strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(150 74)">
        <path d="M0 12c-7 0-12-5-12-12 7 0 12 5 12 12Zm0 0c7 0 12-5 12-12-7 0-12 5-12 12Zm0 0c-5 5-12 5-16 1 4-5 11-5 16-1Zm0 0c5 5 12 5 16 1-4-5-11-5-16-1Z" fill="#b84a3e" stroke="none" />
        <circle cx="0" cy="14" r="4" fill="#427057" stroke="none" />
        <path d="M0 18v22" stroke="#427057" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </g>
    </g>
  );
}

function TeaArt() {
  return (
    <g>
      <path d="M56 96h84c0 26-16 44-42 44s-42-18-42-44Z" fill="#f7f1e5" {...stroke} />
      <path d="M140 104c12 0 20 6 20 14s-10 14-22 13" fill="none" {...stroke} />
      <ellipse cx="98" cy="96" rx="42" ry="8" fill="#e9aa93" {...stroke} />
      <path d="M74 52c-4 8 4 12 0 20m24-20c-4 8 4 12 0 20m24-20c-4 8 4 12 0 20" fill="none" stroke="#78776d" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M58 160h80" {...stroke} fill="none" />
      <g transform="translate(150 60)">
        <path d="M0 26C0 12 10 2 24 0c2 14-8 26-22 28" fill="#427057" stroke="none" />
        <path d="M2 24C10 16 16 10 22 4" stroke="#eff4ef" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M0 30v18" stroke="#203a2d" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <g transform="translate(34 66)">
        <path d="M6 26C6 12 -4 2 -18 0c-2 14 8 26 22 28" fill="#427057" stroke="none" />
        <path d="M4 24C-4 16 -10 10 -16 4" stroke="#eff4ef" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>
    </g>
  );
}

const artBySlug: Record<string, () => React.JSX.Element> = {
  "wild-forest-honey": HoneyArt,
  "himalayan-millet-mix": MilletMixArt,
  "mandua-flour": ManduaFlourArt,
  "pahadi-rajma": RajmaArt,
  "timur-pepper": TimurArt,
  "buransh-squash": BuranshArt,
  "herbal-mountain-tea": TeaArt,
};

export function ProductArt({
  slug,
  name,
  className,
}: {
  slug: string;
  name: string;
  className?: string;
}) {
  const Art = artBySlug[slug] ?? HoneyArt;

  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label={`Illustration of ${name}`}
      className={cn("h-full w-full", className)}
      focusable="false"
    >
      <Art />
    </svg>
  );
}
