"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  EateryDuskScene,
  HoneyFieldScene,
  PantryDawnScene,
} from "@/components/home/hero-scenes";
import { QuickAddButton } from "@/components/shop/QuickAddButton";
import { buttonStyles } from "@/components/ui/Button";
import { formatInr } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 7000;

type Slide = {
  id: string;
  eyebrow: string;
  titleTop: string;
  titleAccent: string;
  copy: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
  quickAdd?: { variantId: string; productName: string; priceInr: number };
  scene: (props: { id: string }) => React.JSX.Element;
  /** Announced by the live region when the slide becomes active. */
  label: string;
};

const slides: Slide[] = [
  {
    id: "pantry-dawn",
    eyebrow: "The Shop",
    titleTop: "The mountain pantry,",
    titleAccent: "delivered.",
    copy: "Honey, mandua, rajma and timur from the hills around Shama — packed by hand and shipped across India.",
    primary: { href: "/shop", label: "Shop the pantry" },
    secondary: { href: "/about", label: "Our story" },
    scene: PantryDawnScene,
    label: "The mountain pantry, delivered",
  },
  {
    id: "eatery-dusk",
    eyebrow: "The Click Eatery",
    titleTop: "A short menu.",
    titleAccent: "A long view.",
    copy: "Parathas in the morning, momos when the road is busy, chai whenever you stop. Our table sits on the ridge above the valley.",
    primary: { href: "/restaurant", label: "Visit The Click Eatery" },
    secondary: { href: "/restaurant/menu", label: "See the menu" },
    scene: EateryDuskScene,
    label: "The Click Eatery — a table with a view",
  },
  {
    id: "honey-field",
    eyebrow: "From the shelves",
    titleTop: "Wild forest",
    titleAccent: "honey.",
    copy: "Small-batch hill honey with a deep floral aroma, collected in the Bageshwar hills and bottled without blending.",
    primary: { href: "/shop", label: "Shop honey" },
    quickAdd: {
      variantId: "11000000-0000-4000-8000-000000000001",
      productName: "Wild Forest Honey (250 g)",
      priceInr: 399,
    },
    scene: HoneyFieldScene,
    label: "Wild forest honey",
  },
];

const textVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
};

const lineVariants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as const },
  },
};

/**
 * Full-bleed home hero carousel. Slide two carries the Click Eatery link.
 * Autoplay pauses on hover/focus and is disabled entirely for reduced motion;
 * the scenes then crossfade instantly and all content stays visible.
 */
export function HeroSlider() {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (next: number) => setIndex((next + slides.length) % slides.length),
    [],
  );

  useEffect(() => {
    if (paused || reducedMotion) return;

    const timer = setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [index, paused, reducedMotion, go]);

  function handleKeydown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") go(index - 1);
    if (event.key === "ArrowRight") go(index + 1);
  }

  const active = slides[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Himalaya Products highlights"
      className="relative isolate h-[92svh] max-h-[1100px] min-h-[580px] w-full overflow-hidden bg-forest-950 text-ivory-50"
    >
      <div
        ref={containerRef}
        onKeyDown={handleKeydown}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        className="h-full w-full outline-none"
      >
        <motion.div
          className="h-full w-full"
          drag={reducedMotion ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.16}
          onDragEnd={(_, info) => {
            if (info.offset.x < -70) go(index + 1);
            else if (info.offset.x > 70) go(index - 1);
          }}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={active.id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 1.1,
                ease: "easeInOut",
              }}
            >
              <div
                className={cn(
                  "h-full w-full",
                  !reducedMotion && "kenburns",
                )}
                aria-hidden="true"
              >
                <active.scene id={active.id} />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* scrims for header and text legibility across all scenes */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-forest-950/70 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-forest-950/85 via-forest-950/35 to-transparent"
            aria-hidden="true"
          />
          <div
            className="grain pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
            aria-hidden="true"
          />

          {/* slide content */}
          <div className="absolute inset-0 flex items-end">
            <div className="mx-auto w-full max-w-6xl px-5 pb-28 sm:px-8 sm:pb-24 lg:pb-28">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  variants={textVariants}
                  initial="hidden"
                  animate="show"
                  exit={{ opacity: 0, y: -14, transition: { duration: 0.3 } }}
                  className="max-w-2xl"
                >
                  <motion.p
                    variants={lineVariants}
                    className="flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.26em] text-saffron-300"
                  >
                    <span className="h-px w-10 bg-saffron-400/70" />
                    {String(index + 1).padStart(2, "0")} · {active.eyebrow}
                  </motion.p>

                  <motion.h1
                    variants={lineVariants}
                    className="hero-text-shadow mt-5 font-serif text-[clamp(2.6rem,7vw,5rem)] leading-[0.95] tracking-[-0.045em] text-ivory-50"
                  >
                    {active.titleTop}
                    <br />
                    <span className="italic text-saffron-300">
                      {active.titleAccent}
                    </span>
                  </motion.h1>

                  <motion.p
                    variants={lineVariants}
                    className="mt-5 max-w-xl text-[0.95rem] leading-8 text-ivory-100/80 sm:text-base"
                  >
                    {active.copy}
                  </motion.p>

                  <motion.div
                    variants={lineVariants}
                    className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
                  >
                    <Link
                      href={active.primary.href}
                      className={buttonStyles({ variant: "saffron", size: "lg" })}
                    >
                      {active.primary.label}
                      <ArrowUpRight
                        className="h-4 w-4"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </Link>
                    {active.secondary ? (
                      <Link
                        href={active.secondary.href}
                        className={buttonStyles({
                          variant: "outline",
                          size: "lg",
                          className:
                            "border-ivory-50/35 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950",
                        })}
                      >
                        {active.secondary.label}
                      </Link>
                    ) : null}
                    {active.quickAdd ? (
                      <div className="flex items-center gap-3 sm:ml-2">
                        <QuickAddButton
                          variantId={active.quickAdd.variantId}
                          productName={active.quickAdd.productName}
                          className="bg-ivory-50 text-forest-950 hover:bg-saffron-300"
                        />
                        <span className="text-sm font-semibold text-ivory-100/85">
                          {formatInr(active.quickAdd.priceInr)}
                        </span>
                      </div>
                    ) : null}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* controls */}
          <div className="absolute inset-x-0 bottom-0 z-10">
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-5 pb-6 sm:px-8">
              {/* progress segments */}
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Choose slide"
              >
                {slides.map((slide, i) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Slide ${i + 1}: ${slide.label}`}
                    onClick={() => go(i)}
                    className="group h-8 py-3.5"
                  >
                    <span
                      className={cn(
                        "block h-[3px] overflow-hidden rounded-full transition-colors",
                        i === index
                          ? "w-14 bg-ivory-50/25"
                          : "w-7 bg-ivory-50/25 group-hover:bg-ivory-50/50",
                      )}
                    >
                      {i === index ? (
                        <span
                          key={`${slide.id}-${index}-${paused}`}
                          className={cn(
                            "block h-full rounded-full bg-saffron-400",
                            !reducedMotion &&
                              !paused &&
                              "animate-progress-fill",
                          )}
                          style={
                            !reducedMotion && !paused
                              ? { animationDuration: `${AUTOPLAY_MS}ms` }
                              : { width: "100%" }
                          }
                        />
                      ) : i < index ? (
                        <span className="block h-full w-full rounded-full bg-ivory-50/60" />
                      ) : null}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <p
                  className="font-serif text-sm tracking-[0.08em] text-ivory-100/80"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                  <span className="mx-1.5 text-ivory-100/40">/</span>
                  <span className="text-ivory-100/50">
                    {String(slides.length).padStart(2, "0")}
                  </span>
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => go(index - 1)}
                    aria-label="Previous slide"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory-50/25 text-ivory-50 transition-colors hover:bg-ivory-50/15"
                  >
                    <ArrowLeft
                      className="h-4 w-4"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(index + 1)}
                    aria-label="Next slide"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory-50/25 text-ivory-50 transition-colors hover:bg-ivory-50/15"
                  >
                    <ArrowRight
                      className="h-4 w-4"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        Slide {index + 1} of {slides.length}: {active.label}
      </p>
    </section>
  );
}
