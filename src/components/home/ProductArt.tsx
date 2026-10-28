import Image from "next/image";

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

function GahatDalArt() {
  return (
    <g>
      <path d="M50 112h100c-4 28-22 46-50 46s-46-18-50-46Z" fill="#e9aa93" {...stroke} />
      <path d="M46 106c0-5 5-8 12-8h84c7 0 12 3 12 8s-5 8-12 8H58c-7 0-12-3-12-8Z" fill="#d98666" {...stroke} />
      <g fill="#b67c26" stroke="none">
        <ellipse cx="78" cy="102" rx="8" ry="5" transform="rotate(-18 78 102)" />
        <ellipse cx="96" cy="98" rx="8" ry="5" transform="rotate(8 96 98)" />
        <ellipse cx="114" cy="101" rx="8" ry="5" transform="rotate(-10 114 101)" />
        <ellipse cx="88" cy="111" rx="7" ry="4.5" transform="rotate(20 88 111)" />
        <ellipse cx="107" cy="110" rx="7" ry="4.5" transform="rotate(-6 107 110)" />
      </g>
      <path
        d="M74 101c3-1 6-1 8 0m8-5c3-1 6-1 8 0"
        stroke="#e4b763"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M56 58c8 10 13 22 15 36" stroke="#427057" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M62 70c-8-1-13-6-14-13 8 0 13 5 14 13Zm9 12c8-2 12-8 12-15-8 1-12 7-12 15Z" fill="#427057" stroke="none" />
      <ellipse cx="156" cy="112" rx="9" ry="6" fill="#a74d30" transform="rotate(-24 156 112)" />
      <path d="M161 118c7 5 12 10 15 16" stroke="#a74d30" strokeWidth="4.5" strokeLinecap="round" fill="none" />
    </g>
  );
}

function BhattDalArt() {
  return (
    <g>
      <rect x="64" y="54" width="72" height="100" rx="16" fill="#f7f1e5" {...stroke} />
      <rect x="78" y="42" width="44" height="18" rx="6" fill="#a74d30" {...stroke} />
      <path d="M70 60h60" stroke="#dfcfb6" strokeWidth="2.5" fill="none" />
      <g fill="#3c4436" stroke="none">
        <ellipse cx="80" cy="76" rx="8" ry="5.5" transform="rotate(-16 80 76)" />
        <ellipse cx="99" cy="73" rx="8" ry="5.5" transform="rotate(6 99 73)" />
        <ellipse cx="118" cy="77" rx="8" ry="5.5" transform="rotate(-8 118 77)" />
        <ellipse cx="74" cy="88" rx="8" ry="5.5" transform="rotate(14 74 88)" />
        <ellipse cx="93" cy="86" rx="8" ry="5.5" transform="rotate(-10 93 86)" />
        <ellipse cx="112" cy="89" rx="8" ry="5.5" transform="rotate(18 112 89)" />
        <ellipse cx="128" cy="90" rx="7" ry="5" transform="rotate(-4 128 90)" />
        <ellipse cx="82" cy="100" rx="7.5" ry="5" transform="rotate(-6 82 100)" />
        <ellipse cx="103" cy="101" rx="7.5" ry="5" transform="rotate(10 103 101)" />
      </g>
      <path
        d="M77 76c2-1 4-1 6 0m15-3c2-1 4-1 6 0m13 4c2-1 4-1 6 0"
        stroke="#d8cfae"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M72 66v76" stroke="#efe6d4" strokeWidth="3" strokeLinecap="round" fill="none" />
      <rect x="82" y="118" width="36" height="22" rx="4" fill="#e4b763" {...stroke} />
      <path d="M88 129h24" stroke="#a74d30" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="152" cy="146" rx="7" ry="4.5" fill="#3c4436" stroke="none" transform="rotate(-14 152 146)" />
      <ellipse cx="164" cy="154" rx="6" ry="4" fill="#3c4436" stroke="none" transform="rotate(12 164 154)" />
      <path d="M158 138c3-2 6-2 9 0" stroke="#d8cfae" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </g>
  );
}

function JhangoraArt() {
  return (
    <g>
      <path
        d="M50 90c-2-14 21-24 50-24s52 10 50 24l8 50c2 16-18 26-58 26s-60-10-58-26l8-50Z"
        fill="#e4b763"
        {...stroke}
      />
      <path d="M50 90c10-10 90-10 100 0-8 10-28 14-50 14s-42-4-50-14Z" fill="#d29a3d" {...stroke} />
      <path
        d="M64 104l-6 52m78-52 6 52M78 118l-3 38m50-38 3 38"
        stroke="#b67c26"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <g fill="#b67c26" stroke="none">
        <circle cx="70" cy="80" r="2.2" />
        <circle cx="82" cy="73" r="2.2" />
        <circle cx="96" cy="70" r="2.2" />
        <circle cx="110" cy="73" r="2.2" />
        <circle cx="124" cy="79" r="2.2" />
        <circle cx="136" cy="84" r="2.2" />
        <circle cx="62" cy="88" r="2.2" />
        <circle cx="142" cy="88" r="2.2" />
        <circle cx="89" cy="64" r="2.2" />
        <circle cx="118" cy="64" r="2.2" />
        <circle cx="152" cy="82" r="2.2" />
        <circle cx="158" cy="94" r="2.2" />
        <circle cx="150" cy="106" r="2.2" />
      </g>
      <path d="M134 126c14-3 25 2 26 10s-9 12-23 11" fill="#f7f1e5" {...stroke} />
      <path d="M158 136c6 0 10 2 12 5" stroke="#a74d30" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M166 48c-4 10-4 20 0 30" stroke="#427057" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M166 58c6-2 10-6 10-12-6 0-9 5-10 12Z" fill="#427057" stroke="none" />
    </g>
  );
}

function PahadiGheeArt() {
  return (
    <g>
      <path
        d="M64 92h72v26c0 6 4 10 10 15 7 6 10 12 10 20v12c0 10-8 17-18 17H62c-10 0-18-7-18-17v-12c0-8 3-14 10-20 6-5 10-9 10-15V92Z"
        fill="#f7f1e5"
        {...stroke}
      />
      <path
        d="M74 98h52v20c0 6 3 9 8 13 6 5 9 11 9 19v11c0 7-5 11-12 11H69c-7 0-12-4-12-11v-11c0-8 3-14 9-19 5-4 8-7 8-13V98Z"
        fill="#e4b763"
        stroke="none"
      />
      <rect x="82" y="64" width="36" height="30" rx="6" fill="#f7f1e5" {...stroke} />
      <path d="M76 66c0-9 10-13 24-13s24 4 24 13c-8 6-40 6-48 0Z" fill="#f7f1e5" {...stroke} />
      <path d="M82 70c10 4 26 4 36 0" stroke="#b84a3e" strokeWidth="3" strokeLinecap="round" fill="none" />
      <rect x="84" y="128" width="32" height="24" rx="4" fill="#f7f1e5" {...stroke} />
      <path d="M90 140h20" stroke="#b67c26" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M70 112v32" stroke="#fdf7ea" strokeWidth="4" strokeLinecap="round" fill="none" />
      <ellipse cx="156" cy="86" rx="9" ry="6" fill="#a74d30" transform="rotate(-30 156 86)" />
      <path d="M161 92c6 8 8 16 7 24" stroke="#a74d30" strokeWidth="4.5" strokeLinecap="round" fill="none" />
    </g>
  );
}

function GalgalPickleArt() {
  return (
    <g>
      <rect x="58" y="88" width="84" height="82" rx="18" fill="#f7f1e5" {...stroke} />
      <rect x="74" y="62" width="52" height="30" rx="8" fill="#f7f1e5" {...stroke} />
      <path d="M68 62c0-8 12-12 32-12s32 4 32 12c-10 6-54 6-64 0Z" fill="#e9aa93" {...stroke} />
      <path d="M74 66c12 4 40 4 52 0" stroke="#873c28" strokeWidth="3" strokeLinecap="round" fill="none" />
      <rect x="70" y="100" width="20" height="15" rx="5" fill="#d9a93f" stroke="none" transform="rotate(-12 80 107)" />
      <rect x="94" y="96" width="22" height="16" rx="5" fill="#e4b763" stroke="none" transform="rotate(8 105 104)" />
      <rect x="112" y="112" width="18" height="14" rx="5" fill="#d29a3d" stroke="none" transform="rotate(-8 121 119)" />
      <rect x="74" y="122" width="22" height="15" rx="5" fill="#e4b763" stroke="none" transform="rotate(10 85 129)" />
      <rect x="100" y="132" width="20" height="14" rx="5" fill="#d9a93f" stroke="none" transform="rotate(-14 110 139)" />
      <path d="M120 94c7-2 12 2 11 9-1 6-7 9-12 7" fill="#b84a3e" stroke="none" />
      <path d="M122 93c0-3 2-5 5-6" stroke="#427057" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M88 96c-6-5-6-11 0-15 6 4 6 10 0 15Z" fill="#427057" stroke="none" />
      <path d="M68 108v42" stroke="#fdf7ea" strokeWidth="4" strokeLinecap="round" fill="none" />
    </g>
  );
}

function LingdiPickleArt() {
  return (
    <g>
      <rect x="62" y="88" width="76" height="82" rx="16" fill="#f7f1e5" {...stroke} />
      <rect x="78" y="64" width="44" height="28" rx="6" fill="#f7f1e5" {...stroke} />
      <path d="M72 66c0-8 12-12 28-12s28 4 28 12c-8 5-48 5-56 0Z" fill="#dce8de" {...stroke} />
      <path d="M78 69c10 3 34 3 44 0" stroke="#427057" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path
        d="M80 132c0-8 6-14 14-14s14 6 14 14c0 6-5 11-11 11-5 0-9-4-9-9 0-4 3-7 7-7 3 0 5 2 5 5"
        stroke="#427057"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M106 120c0-6 5-11 11-11 7 0 12 5 12 12 0 5-4 9-9 9-4 0-7-3-7-7 0-3 2-5 5-5"
        stroke="#427057"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M104 100c6-2 11 1 11 7 0 5-5 8-10 7" fill="#b84a3e" stroke="none" />
      <path d="M106 99c0-3 2-5 4-5" stroke="#427057" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M84 108c-6-4-6-10 0-14 6 4 6 10 0 14Z" fill="#427057" stroke="none" />
      <path d="M72 108v42" stroke="#fdf7ea" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </g>
  );
}

function BhangjeeraChutneyArt() {
  return (
    <g>
      <rect x="58" y="96" width="86" height="68" rx="16" fill="#f7f1e5" {...stroke} />
      <rect x="74" y="76" width="54" height="26" rx="6" fill="#f7f1e5" {...stroke} />
      <path d="M68 78c0-8 12-12 33-12s33 4 33 12c-10 5-56 5-66 0Z" fill="#e4b763" {...stroke} />
      <path d="M74 81c12 3 40 3 54 0" stroke="#873c28" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M64 122h74c0 22-16 36-37 36s-37-14-37-36Z" fill="#5c5a32" stroke="none" />
      <path d="M80 142c6-5 14-5 20 0s14 5 20 0" stroke="#8a8752" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path
        d="M84 112c2-4 6-4 8 0-2 4-6 4-8 0Zm14-8c2-4 6-4 8 0-2 4-6 4-8 0Zm14 10c2-4 6-4 8 0-2 4-6 4-8 0Z"
        fill="#3c3a22"
        stroke="none"
      />
      <ellipse cx="140" cy="120" rx="9" ry="6" fill="#a74d30" transform="rotate(-34 140 120)" />
      <path d="M146 126c8 4 14 12 16 20" stroke="#a74d30" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M68 110v30" stroke="#fdf7ea" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </g>
  );
}

function TimurChutneyArt() {
  return (
    <g>
      <path d="M150 52c-6 18-10 38-8 58" stroke="#427057" strokeWidth="3" strokeLinecap="round" fill="none" />
      <g fill="#c16543" stroke="none">
        <circle cx="148" cy="68" r="5.5" />
        <circle cx="143" cy="82" r="5.5" />
        <circle cx="146" cy="96" r="5.5" />
        <circle cx="140" cy="106" r="5" />
      </g>
      <g fill="#6e3325" stroke="none">
        <circle cx="148" cy="68" r="1.8" />
        <circle cx="143" cy="82" r="1.8" />
        <circle cx="146" cy="96" r="1.8" />
        <circle cx="140" cy="106" r="1.6" />
      </g>
      <rect x="62" y="96" width="80" height="70" rx="15" fill="#f7f1e5" {...stroke} />
      <rect x="78" y="74" width="48" height="26" rx="6" fill="#f7f1e5" {...stroke} />
      <path d="M72 76c0-8 11-12 29-12s29 4 29 12c-8 5-50 5-58 0Z" fill="#f7f1e5" {...stroke} />
      <path d="M78 79c10 3 34 3 44 0" stroke="#b84a3e" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M68 122h68c0 22-14 36-34 36s-34-14-34-36Z" fill="#b84a3e" stroke="none" />
      <path d="M82 140c5-4 12-4 17 0s12 4 17 0" stroke="#d98666" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M72 108v30" stroke="#fdf7ea" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </g>
  );
}

function JakhiyaArt() {
  return (
    <g>
      <path d="M46 114h108c-3 28-23 48-54 48s-51-20-54-48Z" fill="#a74d30" {...stroke} />
      <path d="M42 108c0-5 6-9 14-9h88c8 0 14 4 14 9s-6 9-14 9H56c-8 0-14-4-14-9Z" fill="#873c28" {...stroke} />
      <g fill="#2f3a2d" stroke="none">
        <ellipse cx="66" cy="104" rx="2.8" ry="2" />
        <ellipse cx="78" cy="101" rx="2.8" ry="2" />
        <ellipse cx="90" cy="100" rx="2.8" ry="2" />
        <ellipse cx="102" cy="100" rx="2.8" ry="2" />
        <ellipse cx="114" cy="101" rx="2.8" ry="2" />
        <ellipse cx="126" cy="104" rx="2.8" ry="2" />
        <ellipse cx="136" cy="107" rx="2.8" ry="2" />
        <ellipse cx="72" cy="110" rx="2.8" ry="2" />
        <ellipse cx="86" cy="108" rx="2.8" ry="2" />
        <ellipse cx="100" cy="107" rx="2.8" ry="2" />
        <ellipse cx="114" cy="108" rx="2.8" ry="2" />
        <ellipse cx="128" cy="110" rx="2.8" ry="2" />
      </g>
      <path d="M158 54c-10 12-16 26-18 40" stroke="#427057" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M154 66c8-3 12-9 11-16-8 2-12 8-11 16Zm-6 14c-8-2-12-8-11-15 8 1 12 7 11 15Z" fill="#427057" stroke="none" />
      <g fill="#e4b763" stroke="none">
        <circle cx="160" cy="50" r="3.5" />
        <circle cx="166" cy="58" r="2.8" />
        <circle cx="151" cy="44" r="2.8" />
      </g>
      <ellipse cx="152" cy="132" rx="2.8" ry="2" fill="#2f3a2d" stroke="none" />
      <ellipse cx="160" cy="140" rx="2.8" ry="2" fill="#2f3a2d" stroke="none" />
      <ellipse cx="150" cy="146" rx="2.8" ry="2" fill="#2f3a2d" stroke="none" />
    </g>
  );
}

function BuranshHoneyArt() {
  return (
    <g>
      <rect x="66" y="86" width="68" height="78" rx="16" fill="#f7f1e5" {...stroke} />
      <path d="M74 106h52v34c0 8-6 14-14 14h-24c-8 0-14-6-14-14v-34Z" fill="#e4b763" stroke="none" />
      <rect x="80" y="64" width="40" height="26" rx="6" fill="#f7f1e5" {...stroke} />
      <path d="M74 66c0-8 10-12 26-12s26 4 26 12c-8 5-44 5-52 0Z" fill="#e9aa93" {...stroke} />
      <path d="M80 69c10 3 32 3 42 0" stroke="#873c28" strokeWidth="3" strokeLinecap="round" fill="none" />
      <rect x="84" y="126" width="32" height="22" rx="4" fill="#f7f1e5" {...stroke} />
      <path d="M90 137h20" stroke="#b67c26" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M74 96v50" stroke="#fdf7ea" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M148 78c-8 14-10 30-8 46" stroke="#427057" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M146 96c8-2 12-8 11-15-8 1-12 7-11 15Zm-6 16c-8-2-12-8-11-15 8 1 12 7 11 15Z" fill="#427057" stroke="none" />
      <g transform="translate(150 64)" fill="#b84a3e" stroke="none">
        <circle cx="0" cy="-7" r="5" />
        <circle cx="7" cy="-2" r="5" />
        <circle cx="4" cy="6" r="5" />
        <circle cx="-4" cy="6" r="5" />
        <circle cx="-7" cy="-2" r="5" />
        <circle cx="0" cy="0" r="3" fill="#e4b763" />
      </g>
      <g transform="translate(162 92) scale(0.8)" fill="#b84a3e" stroke="none">
        <circle cx="0" cy="-7" r="5" />
        <circle cx="7" cy="-2" r="5" />
        <circle cx="4" cy="6" r="5" />
        <circle cx="-4" cy="6" r="5" />
        <circle cx="-7" cy="-2" r="5" />
        <circle cx="0" cy="0" r="3" fill="#e4b763" />
      </g>
    </g>
  );
}

const artBySlug: Record<string, () => React.JSX.Element> = {
  "wild-forest-honey": HoneyArt,
  "buransh-honey": BuranshHoneyArt,
  "himalayan-millet-mix": MilletMixArt,
  "mandua-flour": ManduaFlourArt,
  jhangora: JhangoraArt,
  "pahadi-rajma": RajmaArt,
  "gahat-dal": GahatDalArt,
  "bhatt-dal": BhattDalArt,
  "pahadi-ghee": PahadiGheeArt,
  "galgal-pickle": GalgalPickleArt,
  "lingdi-pickle": LingdiPickleArt,
  "bhangjeera-chutney": BhangjeeraChutneyArt,
  "timur-chutney": TimurChutneyArt,
  "timur-pepper": TimurArt,
  jakhiya: JakhiyaArt,
  "buransh-squash": BuranshArt,
  "herbal-mountain-tea": TeaArt,
};

export const productImages: Record<string, string> = {
  "wild-forest-honey": "/products/wild-forest-honey.jpg",
  "buransh-honey": "/products/buransh-honey.jpg",
  "himalayan-millet-mix": "/products/himalayan-millet-mix.jpg",
  "mandua-flour": "/products/mandua-flour.jpg",
  jhangora: "/products/jhangora.jpg",
  "pahadi-rajma": "/products/pahadi-rajma.jpg",
  "gahat-dal": "/products/gahat-dal.jpg",
  "bhatt-dal": "/products/bhatt-dal.jpg",
  "pahadi-ghee": "/products/pahadi-ghee.jpg",
  "galgal-pickle": "/products/galgal-pickle.jpg",
  "lingdi-pickle": "/products/lingdi-pickle.jpg",
  "kiwi-pickle": "/products/kiwi-pickle.jpg",
  "pahadi-mirch-pickle": "/products/pahadi-mirch-pickle.jpg",
  "bhangjeera-chutney": "/products/bhangjeera-chutney.jpg",
  "timur-chutney": "/products/timur-chutney-jar.jpg",
  "timur-pepper": "/products/timur-pepper.jpg",
  jakhiya: "/products/jakhiya.jpg",
  "buransh-squash": "/products/buransh-squash.jpg",
  "herbal-mountain-tea": "/products/herbal-mountain-tea.jpg",
};

export function ProductArt({
  slug,
  name,
  className,
  image,
}: {
  slug: string;
  name: string;
  className?: string;
  image?: string;
}) {
  const imageSrc = image ?? productImages[slug];

  if (imageSrc) {
    return (
      <Image
        src={imageSrc}
        alt={name}
        width={400}
        height={400}
        sizes="(max-width: 640px) 160px, (max-width: 1024px) 240px, 320px"
        className={cn("aspect-square rounded-2xl object-cover shadow-sm", className)}
      />
    );
  }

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
