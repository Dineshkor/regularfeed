"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Reveal } from "@/components/home/Reveal";
import { buttonStyles } from "@/components/ui/Button";
import { formatInr } from "@/lib/catalog";
import { menuPhotos } from "@/lib/eatery-media";
import { eateryMenu } from "@/lib/eatery-menu";
import { cn } from "@/lib/utils";

/**
 * Menu preview with category tabs. Cards lift and zoom their photo on hover
 * (transform only); tab switches crossfade with a short rise. The full
 * text-first menu lives at /restaurant/menu.
 */
export function MenuPreview() {
  const [activeSlug, setActiveSlug] = useState(eateryMenu[0].slug);
  const reducedMotion = useReducedMotion();

  const active = eateryMenu.find(
    (category) => category.slug === activeSlug,
  );

  return (
    <section
      aria-label="Menu preview"
      className="relative bg-ivory-100 py-24 text-forest-950 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-terracotta-700">
            <span className="h-px w-9 bg-terracotta-500/60" />
            From the kitchen
          </p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.02] tracking-[-0.04em] sm:text-5xl">
            A short menu, cooked slow.
          </h2>
          <p className="mt-5 max-w-xl text-[0.95rem] leading-8 text-stone-600">
            Everything is made to order in our small kitchen. If the garden
            gave something good, ask for the special.
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <div
            role="tablist"
            aria-label="Menu categories"
            className="mt-10 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            {eateryMenu.map((category) => {
              const isActive = category.slug === activeSlug;

              return (
                <button
                  key={category.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSlug(category.slug)}
                  className={cn(
                    "shrink-0 rounded-full border px-5 py-2.5 text-[0.72rem] font-bold uppercase tracking-[0.16em] transition-colors duration-200",
                    isActive
                      ? "border-forest-900 bg-forest-900 text-ivory-50"
                      : "border-forest-900/20 text-forest-950/70 hover:border-forest-900/50 hover:text-forest-950",
                  )}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8 min-h-[340px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={active?.slug}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {active?.items.map((item) => {
                const photo = menuPhotos[item.slug];

                return (
                  <li key={item.slug}>
                    <article className="group relative h-full overflow-hidden rounded-3xl border border-forest-900/10 bg-ivory-50 transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                      {photo ? (
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                            quality={70}
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                          />
                          <div
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/25 to-transparent"
                            aria-hidden="true"
                          />
                        </div>
                      ) : (
                        <div
                          className="relative aspect-[16/10] bg-forest-900"
                          aria-hidden="true"
                        >
                          <div className="grain absolute inset-0 opacity-20" />
                          <span className="absolute inset-0 flex items-center justify-center font-serif text-5xl italic text-saffron-300/80">
                            {active.name}
                          </span>
                        </div>
                      )}

                      <div className="p-5">
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <h3 className="font-serif text-xl leading-tight tracking-[-0.02em]">
                              {item.name}
                            </h3>
                            <p className="mt-1.5 text-[0.82rem] leading-6 text-stone-600">
                              {item.description}
                            </p>
                          </div>
                          <span
                            role="img"
                            aria-label={item.isVeg ? "Vegetarian" : "Non-vegetarian"}
                            className={cn(
                              "mt-1 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[4px] border p-0.5",
                              item.isVeg
                                ? "border-forest-600"
                                : "border-terracotta-700",
                            )}
                          >
                            <span
                              className={cn(
                                "h-1.5 w-1.5 rounded-full",
                                item.isVeg
                                  ? "bg-forest-600"
                                  : "bg-terracotta-700",
                              )}
                            />
                          </span>
                        </div>
                        <p className="mt-4 font-serif text-lg text-terracotta-700">
                          {formatInr(item.priceInr)}
                        </p>
                      </div>
                    </article>
                  </li>
                );
              })}
            </motion.ul>
          </AnimatePresence>
        </div>

        <Reveal>
          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.78rem] leading-6 text-stone-500">
              Prices are indicative. The menu changes with the season and the
              day&apos;s supply.
            </p>
            <Link
              href="/restaurant/menu"
              className={buttonStyles({ variant: "primary", size: "lg" })}
            >
              Full menu
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
