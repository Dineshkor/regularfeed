"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { ProductArt } from "@/components/home/ProductArt";
import { QuickAddButton } from "@/components/shop/QuickAddButton";
import { buttonStyles } from "@/components/ui/Button";
import {
  catalogProducts,
  defaultVariant,
  formatInr,
} from "@/lib/catalog";
import { marigoldPhoto } from "@/lib/eatery-media";

const heroSlugs = ["gahat-dal", "galgal-pickle", "pahadi-ghee"];
const heroProducts = heroSlugs
  .map((slug) => catalogProducts.find((product) => product.slug === slug))
  .filter((product) => product !== undefined);
const shelfFavourite = catalogProducts.find(
  (product) => product.slug === "wild-forest-honey",
);

const positions = [
  "left-[8%] top-[3%] w-[58%] rotate-[-6deg] z-20",
  "right-[2%] top-[21%] w-[47%] rotate-[5deg] z-10",
  "bottom-[1%] left-[27%] w-[49%] rotate-[2deg] z-30",
];

export function ShopHero() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const shelfY = useTransform(scrollYProgress, [0, 1], [0, -46]);
  const shelfVariant = shelfFavourite
    ? defaultVariant(shelfFavourite)
    : null;

  return (
    <section
      ref={sectionRef}
      aria-label="Himalaya Products — hill provisions"
      className="relative isolate min-h-[100svh] overflow-hidden bg-forest-950 text-ivory-50"
    >
      <motion.div
        className="absolute inset-0"
        style={reducedMotion ? undefined : { y: sceneY, scale: 1.08 }}
        aria-hidden="true"
      >
        <Image
          src={marigoldPhoto.src}
          alt=""
          fill
          priority
          sizes="100vw"
          quality={82}
          className="object-cover object-[62%_42%] opacity-60 saturate-[0.78]"
        />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,29,22,0.94)_0%,rgba(14,29,22,0.72)_42%,rgba(14,29,22,0.1)_78%)]" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-forest-950 via-forest-950/55 to-transparent" aria-hidden="true" />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.15] mix-blend-overlay" aria-hidden="true" />
      <div className="pointer-events-none absolute left-[38%] top-[22%] h-[30rem] w-[30rem] rounded-full border border-saffron-300/15" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-6 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-2 lg:pb-20 lg:pt-24">
        <div className="relative z-10 max-w-2xl lg:pb-10">
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex items-center gap-3 text-[0.62rem] font-bold uppercase tracking-[0.25em] text-saffron-300"
          >
            <span className="h-px w-10 bg-saffron-400/70" />
            The hill pantry · Shama, Bageshwar
          </motion.p>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.2, 0.7, 0.2, 1] }}
            className="mt-6 font-serif text-[clamp(4.25rem,9vw,8rem)] leading-[0.76] tracking-[-0.07em] text-ivory-50"
          >
            From these{" "}
            <span className="block pl-[0.37em] italic text-saffron-300">hills.</span>{" "}
            <span className="mt-4 block text-[0.43em] leading-none tracking-[-0.045em] text-ivory-100/90">To your home.</span>
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32 }}
            className="mt-7 max-w-md text-[0.95rem] leading-8 text-ivory-100/72"
          >
            Small-batch honey and hill ghee, gahat dal and rajma, pickles and chutneys put up the Kumaoni way—chosen in Bageshwar, packed close to home, and sent to your kitchen.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.44 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link href="/shop" className={buttonStyles({ variant: "saffron", size: "lg" })}>
              Shop the collection
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/restaurant" className={buttonStyles({ variant: "outline", size: "lg", className: "border-ivory-50/30 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950" })}>
              Visit The Click Eatery
            </Link>
          </motion.div>

          {shelfFavourite && shelfVariant ? (
            <motion.div
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.58 }}
              className="mt-8 flex items-center gap-4 border-t border-ivory-50/15 pt-5"
            >
              <span className="hidden text-[0.6rem] font-bold uppercase tracking-[0.17em] text-ivory-100/45 sm:inline">Shelf favourite</span>
              <span className="text-sm font-semibold text-ivory-50">{shelfFavourite.name}</span>
              <span className="font-serif text-base text-saffron-300">{formatInr(shelfVariant.priceInr)}</span>
              <QuickAddButton variantId={shelfVariant.id} productName={shelfFavourite.name} stockStatus={shelfVariant.stockStatus} className="ml-auto bg-ivory-50 text-forest-950 hover:bg-saffron-300" />
            </motion.div>
          ) : null}
        </div>

        <motion.div
          style={reducedMotion ? undefined : { y: shelfY }}
          className="relative mx-auto h-[23rem] w-full max-w-[29rem] sm:h-[29rem] lg:mr-[-2rem] lg:h-[37rem] lg:max-w-[32rem]"
          aria-label="Three pantry favourites"
        >
          <div className="absolute inset-x-[3%] bottom-[2%] h-[66%] rounded-[45%_55%_48%_52%/52%_44%_56%_48%] bg-ivory-100/95 shadow-[0_50px_100px_-28px_rgba(0,0,0,0.65)]" aria-hidden="true" />
          <div className="absolute left-[10%] top-[4%] h-24 w-24 rounded-full border border-saffron-300/30" aria-hidden="true" />
          <div className="absolute bottom-[8%] right-[7%] h-16 w-16 rounded-full bg-terracotta-500/35 blur-2xl" aria-hidden="true" />
          <span className="absolute right-[5%] top-[9%] z-0 font-serif text-[6rem] italic leading-none text-ivory-50/10">03</span>

          {heroProducts.map((product, index) => {
            const variant = defaultVariant(product);
            return (
              <motion.div
                key={product.id}
                initial={reducedMotion ? false : { opacity: 0, y: 35, rotate: index === 1 ? 10 : -9 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 0.7, delay: 0.32 + index * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
                className={`absolute ${positions[index]}`}
              >
                <div className="group relative overflow-hidden rounded-[1.4rem] border border-forest-900/10 bg-ivory-50 p-3.5 text-forest-950 shadow-[0_35px_60px_-28px_rgba(0,0,0,0.58)] transition-transform duration-500 hover:rotate-0 hover:scale-[1.03] sm:p-4">
                  <div className="flex h-28 items-center justify-center rounded-[0.9rem] bg-forest-100/60 sm:h-36">
                    <ProductArt slug={product.slug} name={product.name} image={product.image} className="h-full w-auto py-2 drop-shadow-[0_16px_15px_rgba(14,29,22,0.18)]" />
                  </div>
                  <div className="mt-3 flex items-end justify-between gap-3">
                    <div>
                      <p className="font-serif text-[1.05rem] leading-none tracking-[-0.03em] sm:text-lg">{product.name}</p>
                      <p className="mt-1 text-[0.52rem] font-bold uppercase tracking-[0.15em] text-stone-500">{variant.label} · {product.origin.split(",")[0]}</p>
                    </div>
                    <span className="shrink-0 font-serif text-sm font-semibold text-terracotta-700 sm:text-base">{formatInr(variant.priceInr)}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <Link href="#pantry" aria-label="Scroll to the pantry" className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-ivory-100/50 transition-colors hover:text-saffron-300 sm:flex">
        <span className="text-[0.55rem] font-bold uppercase tracking-[0.28em]">Down to the pantry</span>
        <ArrowDown className="float-cue h-4 w-4" aria-hidden="true" />
      </Link>
    </section>
  );
}
