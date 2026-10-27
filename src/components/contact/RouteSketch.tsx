import { Compass } from "lucide-react";

/**
 * Decorative contour map of the climb from Bageshwar to the eatery. The route
 * steps beside it carry the same information as text, so the drawing itself
 * stays out of the accessibility tree.
 */
export function RouteSketch() {
  const contours = [
    "M -20 70 C 80 42 150 104 248 84 S 430 34 580 66",
    "M -20 118 C 90 88 162 148 258 128 S 436 82 580 112",
    "M -20 166 C 100 138 170 196 264 178 S 442 128 580 158",
    "M -20 216 C 110 190 178 246 270 228 S 446 178 580 208",
    "M -20 266 C 118 242 186 296 276 280 S 450 228 580 258",
    "M -20 318 C 126 294 194 346 282 332 S 454 280 580 310",
    "M -20 370 C 134 348 202 396 288 384 S 458 334 580 362",
    "M -20 422 C 142 400 210 446 294 436 S 462 388 580 414",
    "M -20 474 C 150 452 218 496 300 488 S 466 442 580 466",
  ];

  return (
    <figure className="relative overflow-hidden rounded-[2rem] border border-forest-900/20 bg-forest-950 p-3 shadow-lift sm:p-4">
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.08]"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-[1.5rem] border border-ivory-50/10">
        <svg
          viewBox="0 0 560 520"
          className="h-auto w-full"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <radialGradient id="route-pin-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#e4b763" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#e4b763" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="560" height="520" fill="#0e1d16" />

          <g fill="none" stroke="#f7f1e5" strokeWidth="1">
            {contours.map((path, index) => (
              <path
                key={path}
                d={path}
                strokeOpacity={0.055 + (index % 4) * 0.022}
              />
            ))}
          </g>

          <g fill="none" stroke="#f7f1e5">
            <ellipse cx="118" cy="352" rx="62" ry="42" strokeOpacity="0.16" strokeDasharray="2 6" />
            <ellipse cx="118" cy="352" rx="34" ry="22" strokeOpacity="0.22" strokeDasharray="2 6" />
            <ellipse cx="462" cy="272" rx="78" ry="48" strokeOpacity="0.1" strokeDasharray="2 6" />
            <ellipse cx="462" cy="272" rx="44" ry="26" strokeOpacity="0.16" strokeDasharray="2 6" />
          </g>
          <g fill="#e4b763" fillOpacity="0.5">
            <circle cx="118" cy="352" r="2.5" />
            <circle cx="462" cy="272" r="2.5" />
          </g>

          <path
            d="M 90 440 C 150 410 190 380 215 345 C 240 310 250 300 275 295 C 310 287 330 250 352 220 C 375 188 405 150 438 108"
            fill="none"
            stroke="#e4b763"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="2 9"
          />

          <g>
            {[
              { x: 90, y: 440, label: "1" },
              { x: 275, y: 295, label: "2" },
            ].map((node) => (
              <g key={node.label}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="13"
                  fill="#0e1d16"
                  stroke="#e4b763"
                  strokeWidth="1.6"
                />
                <text
                  x={node.x}
                  y={node.y + 3.5}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#f7f1e5"
                  fillOpacity="0.85"
                  fontFamily="sans-serif"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </g>

          <circle cx="438" cy="96" r="46" fill="url(#route-pin-glow)" />
          <path
            d="M438 78c9.4 0 17 7.6 17 17 0 12.6-17 29-17 29s-17-16.4-17-29c0-9.4 7.6-17 17-17Z"
            fill="#e4b763"
            stroke="#0e1d16"
            strokeWidth="2.5"
          />
          <circle cx="438" cy="95" r="5.5" fill="#0e1d16" />

          <g stroke="#f7f1e5" fill="none">
            <circle cx="504" cy="58" r="22" strokeOpacity="0.2" />
            <path d="M504 42v-8" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M504 47l5 9h-10Z" fill="#e4b763" stroke="none" />
          </g>
          <text
            x="504"
            y="61"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="1.5"
            fill="#f7f1e5"
            fillOpacity="0.5"
            fontFamily="sans-serif"
          >
            N
          </text>

          <text
            x="30"
            y="500"
            fontSize="9"
            fontWeight="700"
            letterSpacing="2"
            fill="#f7f1e5"
            fillOpacity="0.35"
            fontFamily="sans-serif"
          >
            BAGESHWAR
          </text>
          <text
            x="470"
            y="158"
            textAnchor="end"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="1.6"
            fill="#e4b763"
            fillOpacity="0.8"
            fontFamily="sans-serif"
          >
            THE DECK
          </text>
        </svg>
      </div>

      <figcaption className="relative flex flex-wrap items-center justify-between gap-3 px-2 pb-1 pt-4">
        <p className="text-[0.56rem] font-bold uppercase tracking-[0.18em] text-ivory-100/50">
          Bageshwar → Shama Leeti → the deck
        </p>
        <p className="flex items-center gap-2 text-[0.56rem] font-bold uppercase tracking-[0.18em] text-saffron-300">
          <Compass className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          Shama · 1,000 m
        </p>
      </figcaption>
    </figure>
  );
}
