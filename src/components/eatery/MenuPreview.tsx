"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Reveal } from "@/components/home/Reveal";
import { buttonStyles } from "@/components/ui/Button";
import { categoryPhotos } from "@/lib/eatery-media";
import { eateryMenu, menuItemPrice } from "@/lib/eatery-menu";
import { cn } from "@/lib/utils";

const previewSlugs = [
  "momos",
  "noodles-fried-rice",
  "protein-gravy",
  "hot-beverages",
  "cold-beverages",
];
const previewMenu = previewSlugs.flatMap((slug) => {
  const category = eateryMenu.find((entry) => entry.slug === slug);
  return category ? [category] : [];
});

/**
 * Menu preview styled like a printed menu card on the dark canvas: category
 * tabs, serif dish names with dotted price leaders, and a tall photo frame
 * that crossfades with the selected category. The full text-first menu lives
 * at /restaurant/menu.
 */
export function MenuPreview() {
  const [activeSlug, setActiveSlug] = useState(previewMenu[0].slug);
  const reducedMotion = useReducedMotion();

  const active =
    previewMenu.find((category) => category.slug === activeSlug) ??
    previewMenu[0];
  const photo = categoryPhotos[active.slug];

  return (
    <section
      aria-label="Menu preview"
      className="relative overflow-hidden bg-ivory-100 py-24 text-forest-950 sm:py-32"
    >
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.18]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-saffron-300/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-terracotta-700">
            <span className="h-px w-9 bg-terracotta-500/60" />
            From the kitchen
          </p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.02] tracking-[-0.04em] sm:text-5xl">
            A full menu,{" "}
            <span className="italic text-terracotta-600">made for the hills.</span>
          </h2>
          <p className="mt-5 max-w-xl text-[0.95rem] leading-8 text-stone-600">
            From roadside snacks to slow gravies, tandoori momos, desserts, and
            something warm for the view. Explore a few favourites here or open
            the complete menu.
          </p>
        </Reveal>

        {/* mobile category pills */}
        <Reveal delay={0.06}>
          <div
            role="tablist"
            aria-label="Menu categories"
            className="mt-10 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
          >
            {previewMenu.map((category) => {
              const isActive = category.slug === activeSlug;

              return (
                <button
                  key={category.slug}
                  type="button"
                  role="tab"
                  id={`menu-tab-${category.slug}`}
                  aria-controls="menu-panel"
                  aria-selected={isActive}
                  onClick={() => setActiveSlug(category.slug)}
                  className={cn(
                    "shrink-0 rounded-full border px-5 py-2.5 text-[0.72rem] font-bold uppercase tracking-[0.16em] transition-colors duration-200",
                    isActive
                      ? "border-forest-900 bg-forest-900 text-ivory-50"
                      : "border-forest-900/25 text-forest-950/70 hover:border-forest-900/60 hover:text-forest-950",
                  )}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[1.05fr_0.85fr] lg:items-start lg:gap-16">
          {/* items list */}
          <div className="order-last lg:order-first">
            {/* desktop underline tabs */}
            <div
              role="tablist"
              aria-label="Menu categories"
              className="hidden border-b border-forest-900/10 lg:flex lg:gap-7"
            >
              {previewMenu.map((category) => {
                const isActive = category.slug === activeSlug;

                return (
                  <button
                    key={category.slug}
                    type="button"
                    role="tab"
                    id={`menu-tab-${category.slug}`}
                    aria-controls="menu-panel"
                    aria-selected={isActive}
                    onClick={() => setActiveSlug(category.slug)}
                    className={cn(
                      "-mb-px border-b-2 pb-3 text-[0.72rem] font-bold uppercase tracking-[0.16em] transition-colors duration-200",
                      isActive
                        ? "border-terracotta-500 text-terracotta-700"
                        : "border-transparent text-stone-500 hover:text-forest-950",
                    )}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.ul
                key={active.slug}
                role="tabpanel"
                id="menu-panel"
                aria-labelledby={`menu-tab-${active.slug}`}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
                className="divide-y divide-forest-900/10 lg:mt-2"
              >
                {active.items.map((item) => (
                  <li key={item.slug} className="py-5 sm:py-6">
                    <div className="flex items-baseline gap-3">
                      <span
                        role="img"
                        aria-label={item.isVeg ? "Vegetarian" : "Non-vegetarian"}
                        className={cn(
                          "inline-flex h-4 w-4 shrink-0 translate-y-0.5 items-center justify-center rounded-[4px] border p-[2px]",
                          item.isVeg
                            ? "border-forest-600"
                            : "border-terracotta-700",
                        )}
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            item.isVeg ? "bg-forest-600" : "bg-terracotta-700",
                          )}
                        />
                      </span>

                      <h3 className="font-serif text-xl leading-tight tracking-[-0.02em] text-forest-950 sm:text-2xl">
                        {item.name}
                      </h3>

                      <span
                        className="mx-1 flex-1 -translate-y-1 border-b border-dotted border-forest-900/30"
                        aria-hidden="true"
                      />

                      <span className="max-w-[9rem] shrink-0 text-right font-serif text-base leading-6 text-terracotta-700 sm:max-w-none sm:text-xl">
                        {menuItemPrice(item)}
                      </span>
                    </div>

                    <p className="mt-1.5 pl-7 text-[0.85rem] leading-6 text-stone-600">
                      {item.description}
                    </p>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>

            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xs text-[0.75rem] leading-6 text-stone-500">
                Prices indicative. The menu changes with the season and the
                day&apos;s supply.
              </p>
              <Link
                href="/restaurant/menu"
                className={buttonStyles({ variant: "primary", size: "lg" })}
              >
                Full menu
                <ArrowUpRight
                  className="h-4 w-4"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* category photo frame */}
          <Reveal className="order-first lg:order-last">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-forest-900/10 shadow-lift sm:aspect-[3/4] lg:aspect-[3/4]">
              <AnimatePresence mode="wait" initial={false}>
                {photo ? (
                  <motion.div
                    key={active.slug}
                    initial={reducedMotion ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1024px) 36vw, 92vw"
                      quality={75}
                      className="object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/45 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key={`${active.slug}-fallback`}
                    initial={reducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 bg-forest-900"
                  >
                    <div
                      className="grain absolute inset-0 opacity-20"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
                      <span className="font-serif text-4xl italic text-saffron-300/90 sm:text-5xl">
                        {active.name}
                      </span>
                      <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-ivory-100/45">
                        Ask what&apos;s fresh today
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <span className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-ivory-50/25 bg-forest-950/60 px-3.5 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-ivory-100 backdrop-blur-sm">
                {active.name}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
