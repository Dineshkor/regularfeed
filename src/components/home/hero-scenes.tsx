/**
 * Full-bleed illustrated scenes for the home hero slider. Each is a layered
 * landscape in the site palette; real photography replaces these later via the
 * admin media bucket, but the slider treats them as drop-in backgrounds.
 *
 * All scenes render at any aspect ratio via preserveAspectRatio="xMidYMid slice".
 */

export function PantryDawnScene({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e1d16" />
          <stop offset="45%" stopColor="#182d23" />
          <stop offset="78%" stopColor="#315945" />
          <stop offset="100%" stopColor="#427057" />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#e4b763" />
          <stop offset="55%" stopColor="#d29a3d" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#d29a3d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e1d16" stopOpacity="0" />
          <stop offset="100%" stopColor="#0e1d16" stopOpacity="0.8" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill={`url(#${id}-sky)`} />

      {/* rising sun over the valley */}
      <circle cx="1180" cy="560" r="240" fill={`url(#${id}-sun)`} />
      <circle cx="1180" cy="560" r="86" fill="#e4b763" />

      {/* far ridgelines */}
      <path
        d="M0 520 180 430 320 500 470 380 640 470 800 400 960 480 1120 420 1300 500 1600 430V900H0Z"
        fill="#203a2d"
        opacity="0.85"
      />
      <path
        d="M0 600 200 530 380 590 540 500 760 590 940 520 1140 600 1360 540 1600 600V900H0Z"
        fill="#182d23"
      />

      {/* mist bands */}
      <path
        d="M120 565c160-26 380-30 560-12s420 20 640-8"
        stroke="#f7f1e5"
        strokeWidth="3"
        strokeOpacity="0.14"
        fill="none"
      />
      <path
        d="M80 640c200-24 460-28 680-10s400 16 620-10"
        stroke="#f7f1e5"
        strokeWidth="2.5"
        strokeOpacity="0.1"
        fill="none"
      />

      {/* near ridge with pines */}
      <path
        d="M0 700 240 640 480 690 700 620 940 690 1180 630 1420 690 1600 650V900H0Z"
        fill="#0e1d16"
      />
      {[
        [140, 700],
        [205, 690],
        [560, 690],
        [625, 702],
        [980, 688],
        [1050, 700],
        [1380, 692],
      ].map(([x, y]) => (
        <path
          key={x}
          d={`M${x} ${y + 44} ${x - 13} ${y + 20}h7l-9-16h6l-8-14 12 4 3-18 4 18 12-4-8 14h6l-9 16h7Z`}
          fill="#0a1710"
        />
      ))}

      {/* fireflies / early lights */}
      {[
        [300, 660],
        [880, 640],
        [1260, 662],
        [520, 700],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.6" fill="#e4b763" opacity="0.75" />
      ))}

      <rect
        y="560"
        width="1600"
        height="340"
        fill={`url(#${id}-fade)`}
        opacity="0.55"
      />
    </svg>
  );
}

export function EateryDuskScene({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2b1a2e" />
          <stop offset="38%" stopColor="#6e3325" />
          <stop offset="68%" stopColor="#a74d30" />
          <stop offset="100%" stopColor="#c16543" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#e4b763" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#e4b763" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e1d16" stopOpacity="0" />
          <stop offset="100%" stopColor="#0e1d16" stopOpacity="0.8" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill={`url(#${id}-sky)`} />

      {/* setting sun */}
      <circle cx="430" cy="470" r="300" fill={`url(#${id}-glow)`} opacity="0.7" />
      <circle cx="430" cy="470" r="74" fill="#efce8b" opacity="0.95" />

      {/* birds */}
      <path
        d="M700 260q10-10 20 0m14-22q8-8 16 0m40 30q8-8 16 0"
        stroke="#2b1a2e"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />

      {/* far valley layers */}
      <path
        d="M0 560 220 470 420 540 640 440 860 530 1080 460 1320 540 1600 480V900H0Z"
        fill="#6e3325"
        opacity="0.55"
      />
      <path
        d="M0 640 260 560 520 630 760 540 1000 620 1260 550 1600 620V900H0Z"
        fill="#4b2a1f"
        opacity="0.9"
      />

      {/* terrace fields catching dusk light */}
      <path
        d="M0 640c220-30 420-24 640-6s420 20 960-14v70c-300 30-560 26-840 6S220 668 0 700Z"
        fill="#873c28"
        opacity="0.5"
      />
      <path
        d="M0 710c240-28 460-22 700-4s440 18 900-16v60c-340 32-620 26-900 6S240 726 0 756Z"
        fill="#3d231b"
        opacity="0.85"
      />

      {/* the eatery on the near ridge, windows glowing */}
      <path
        d="M0 780 280 720 560 770 860 710 1160 770 1600 730V900H0Z"
        fill="#1d1410"
      />
      <g transform="translate(680 646)">
        {/* warm halo */}
        <circle cx="70" cy="60" r="130" fill={`url(#${id}-glow)`} opacity="0.55" />
        {/* building */}
        <rect x="18" y="42" width="120" height="66" rx="5" fill="#0e1d16" />
        <path d="M6 46 78 4l104 42Z" fill="#182d23" />
        <rect x="44" y="46" width="10" height="8" fill="#0e1d16" />
        {/* glowing windows and door */}
        <rect x="34" y="62" width="26" height="26" rx="2" fill="#e4b763" />
        <rect x="72" y="62" width="26" height="26" rx="2" fill="#efce8b" />
        <rect x="110" y="56" width="20" height="52" rx="2" fill="#d29a3d" />
        {/* chimney smoke */}
        <path
          d="M112 40c-8-8 6-12-2-20s6-12-2-18"
          stroke="#f7f1e5"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.4"
        />
      </g>

      {/* string lights along the ridge */}
      <path
        d="M340 700c160 40 380 52 620 44"
        stroke="#f7f1e5"
        strokeWidth="1.6"
        strokeOpacity="0.35"
        fill="none"
      />
      {[
        [400, 712],
        [500, 730],
        [600, 740],
        [700, 744],
        [800, 740],
        [900, 730],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y + 8} r="3.4" fill="#e4b763" opacity="0.9" />
      ))}

      <rect
        y="560"
        width="1600"
        height="340"
        fill={`url(#${id}-fade)`}
        opacity="0.5"
      />
    </svg>
  );
}

export function HoneyFieldScene({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fcf9f2" />
          <stop offset="40%" stopColor="#f6e1b3" />
          <stop offset="72%" stopColor="#e4b763" />
          <stop offset="100%" stopColor="#d29a3d" />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fcf9f2" />
          <stop offset="100%" stopColor="#fcf9f2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6e3325" stopOpacity="0" />
          <stop offset="100%" stopColor="#6e3325" stopOpacity="0.75" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill={`url(#${id}-sky)`} />
      <circle cx="320" cy="240" r="330" fill={`url(#${id}-sun)`} opacity="0.8" />
      <circle cx="320" cy="240" r="64" fill="#fcf9f2" />

      {/* honey-gold rolling hills */}
      <path
        d="M0 560c260-90 520-70 760-20s520 40 840-40v400H0Z"
        fill="#e4b763"
        opacity="0.7"
      />
      <path
        d="M0 660c280-80 560-60 820-10s500 30 780-50v300H0Z"
        fill="#d29a3d"
        opacity="0.75"
      />
      <path
        d="M0 750c300-70 580-50 860-6s460 22 740-40V900H0Z"
        fill="#b67c26"
      />

      {/* wildflower dots on the near hill */}
      {[
        [180, 790],
        [260, 810],
        [420, 800],
        [640, 816],
        [860, 800],
        [1080, 812],
        [1300, 796],
        [1460, 810],
        [340, 840],
        [960, 842],
        [1200, 844],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="4" fill="#c16543" />
          <circle cx={x} cy={y - 8} r="3" fill="#f7f1e5" opacity="0.9" />
          <path
            d={`M${x} ${y + 3}v14`}
            stroke="#8f5a1f"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* bees circling */}
      {[
        [520, 300],
        [610, 360],
        [700, 310],
      ].map(([x, y], i) => (
        <g key={i} opacity="0.85">
          <path
            d={`M${x - 20} ${y}c6-8 14-12 20-12`}
            stroke="#6e3325"
            strokeWidth="2"
            fill="none"
            opacity="0.4"
          />
          <ellipse cx={x} cy={y} rx="7" ry="5" fill="#d29a3d" />
          <path
            d={`M${x - 2} ${y - 5}v10M${x + 3} ${y - 5}v10`}
            stroke="#203a2d"
            strokeWidth="2"
          />
        </g>
      ))}

      {/* honey jar silhouette on the ridge */}
      <g transform="translate(1150 560)">
        <circle cx="52" cy="120" r="200" fill="#b67c26" opacity="0.18" />
        <path
          d="M8 60h88c0 34-16 52-44 52s-44-18-44-52Z"
          fill="#8f5a1f"
        />
        <path
          d="M4 56c0-6 6-10 14-10h72c8 0 14 4 14 10s-6 10-14 10H18c-8 0-14-4-14-10Z"
          fill="#6e3325"
        />
        <rect x="30" y="24" width="44" height="14" rx="4" fill="#427057" />
      </g>

      <rect
        y="580"
        width="1600"
        height="320"
        fill={`url(#${id}-fade)`}
        opacity="0.35"
      />
    </svg>
  );
}
