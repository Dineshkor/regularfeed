"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { buttonStyles } from "@/components/ui/Button";
import { HeroDateline } from "@/components/ui/HeroDateline";
import { heroPhoto, wideClip } from "@/lib/eatery-media";
import { siteConfig } from "@/lib/site-config";
import { useCapability } from "@/lib/use-capability";

import { TiltCard } from "./TiltCard";

const Fireflies = dynamic(() => import("./Fireflies"), { ssr: false });

/**
 * Letters rise one by one from behind their word's mask. Pure CSS, so the
 * title animates from the very first paint and needs no JavaScript.
 */
function RisingWords({ text, startMs }: { text: string; startMs: number }) {
  const words = text.split(" ");
  const offsets = words.map((_, i) =>
    words.slice(0, i).reduce((total, word) => total + word.length, 0),
  );

  return words.map((word, wordIndex) => (
    <span key={`${word}-${wordIndex}`}>
      {wordIndex > 0 ? " " : null}
      <span className="split-word-mask inline-block overflow-hidden align-bottom">
        {[...word].map((letter, i) => (
          <span
            key={`${letter}-${i}`}
            className="char-rise"
            style={{ animationDelay: `${startMs + (offsets[wordIndex] + i) * 45}ms` }}
          >
            {letter}
          </span>
        ))}
      </span>
    </span>
  ));
}

const reveal = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.22 } },
};
const revealLine = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] as const },
  },
};

export function EateryIntro() {
  const { tier, reducedMotion } = useCapability();
  const prefersReducedMotion = useReducedMotion();
  const noMotion = reducedMotion || prefersReducedMotion;
  const [showExtras, setShowExtras] = useState(false);
  const [showFilm, setShowFilm] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const panelY = useTransform(scrollYProgress, [0, 1], ["-2%", "5%"]);
  // The copy lifts away and fades as the next scene takes over.
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    if (tier !== "high" || noMotion) return;

    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const revealExtras = () => {
      setShowFilm(true);
      setShowExtras(true);
    };

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(revealExtras, { timeout: 2000 });
    } else {
      timeoutId = setTimeout(revealExtras, 1200);
    }

    return () => {
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, [noMotion, tier]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showFilm) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => setShowFilm(false));
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [showFilm]);

  return (
    <section
      ref={sectionRef}
      aria-label="The Click Eatery introduction"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-forest-950 text-ivory-50 lg:items-center"
    >
      {/* Mobile / tablet: full-bleed portrait crop. */}
      <motion.div
        className="absolute inset-0 lg:hidden"
        style={noMotion ? undefined : { y: mediaY, scale: mediaScale }}
        aria-hidden="true"
      >
        <Image
          src={heroPhoto.src}
          alt=""
          fill
          loading="eager"
          sizes="(min-width: 1024px) 1px, 100vw"
          quality={82}
          className="object-cover object-[50%_38%] saturate-[0.9]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,29,22,0.72)_0%,rgba(14,29,22,0.2)_26%,rgba(14,29,22,0.34)_52%,rgba(14,29,22,0.94)_86%,rgb(14,29,22)_100%)]" />
      </motion.div>

      <div
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_at_18%_18%,rgba(240,200,120,0.09),transparent_52%),radial-gradient(ellipse_at_70%_88%,rgba(122,65,47,0.2),transparent_58%)] lg:block"
        aria-hidden="true"
      />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-overlay" aria-hidden="true" />
      <div className="pointer-events-none absolute left-[46%] top-[10%] hidden h-[30rem] w-[30rem] rounded-full border border-saffron-300/15 lg:block" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-[14%] left-[8%] hidden h-px w-24 bg-saffron-400/40 lg:block" aria-hidden="true" />

      {showExtras ? (
        <div className="absolute inset-0" aria-hidden="true"><Fireflies /></div>
      ) : null}

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:pb-20 lg:pt-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.82fr]">
          <motion.div
            variants={reveal}
            initial={noMotion ? false : "hidden"}
            animate="show"
            style={noMotion ? undefined : { y: contentY, opacity: contentOpacity }}
          >
            <motion.p variants={revealLine}>
              <HeroDateline>A table with a view · {siteConfig.locationLine}</HeroDateline>
            </motion.p>

            <h1 className="hero-display mt-7 font-serif text-[clamp(4.2rem,11vw,7.5rem)] leading-[0.8] tracking-[-0.045em]">
              <span className="sr-only">The Click Eatery.</span>
              <span aria-hidden="true" className="block">
                <RisingWords text="The Click" startMs={260} />
              </span>
              <span aria-hidden="true" className="mt-3 block pl-[0.42em] italic text-saffron-300">
                <RisingWords text="Eatery." startMs={520} />
              </span>
            </h1>

            <motion.div variants={revealLine} className="mt-8 max-w-xl border-l border-saffron-400/60 pl-5">
              <p className="font-serif text-2xl italic leading-tight tracking-[-0.025em] text-ivory-50 sm:text-3xl">
                Good food. Great views. Better vibes.
              </p>
              <p className="mt-3 text-sm leading-7 text-ivory-100/70 sm:text-[0.95rem] sm:leading-8">
                A small kitchen on the hill road, serving food worth stopping for. Pull up a chair while the valley does the rest.
              </p>
            </motion.div>

            <motion.div variants={revealLine} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/restaurant/menu" className={buttonStyles({ variant: "saffron", size: "lg" })}>
                Explore the menu
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/contact" className={buttonStyles({ variant: "outline", size: "lg", className: "border-ivory-50/35 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950" })}>
                Plan your visit
              </Link>
            </motion.div>
          </motion.div>

          {/* Desktop: a sharp portrait window into the valley, with a moving postcard pinned to it. */}
          <motion.div
            initial={noMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
            className="relative hidden lg:block"
          >
            <TiltCard className="rounded-[1.75rem]" maxTilt={6}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-ivory-50/15 shadow-[0_50px_100px_-35px_rgba(0,0,0,0.8)]">
              <motion.div
                className="absolute -inset-y-[6%] inset-x-0"
                style={noMotion ? undefined : { y: panelY, scale: 1.05 }}
              >
                <Image
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  fill
                  loading="eager"
                  sizes="(min-width: 1024px) 34rem, 1px"
                  quality={82}
                  className="object-cover object-[50%_42%] saturate-[0.92]"
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(14,29,22,0.35)_0%,transparent_30%,transparent_62%,rgba(14,29,22,0.55)_100%)]" aria-hidden="true" />
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-ivory-50/20 bg-forest-950/45 px-3 py-1.5 backdrop-blur-sm">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-saffron-300 opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-saffron-300" />
                </span>
                <span className="text-[0.5rem] font-bold uppercase tracking-[0.22em] text-ivory-50/85">The deck, today</span>
              </div>
              <p className="absolute bottom-0 right-0 max-w-[62%] p-5 text-right font-serif text-lg italic leading-tight text-ivory-50/95">
                Order the momos. Keep the view.
              </p>
            </div>
            </TiltCard>

            <div className="absolute -left-16 bottom-10 w-40 -rotate-[4deg] transition-transform duration-500 hover:rotate-0">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-ivory-50/25 bg-forest-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.75)]">
                {showFilm ? (
                  <video
                    ref={videoRef}
                    muted
                    loop
                    playsInline
                    preload="none"
                    poster={wideClip.poster}
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover"
                  >
                    <source src={wideClip.src} type="video/mp4" />
                  </video>
                ) : (
                  <Image src={wideClip.poster} alt="" fill sizes="160px" quality={82} className="object-cover" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-transparent to-transparent" aria-hidden="true" />
                <p className="absolute inset-x-0 bottom-0 px-3 pb-3 text-[0.46rem] font-bold uppercase leading-relaxed tracking-[0.18em] text-saffron-300">
                  Outside the kitchen
                </p>
              </div>
            </div>

            <p className="mt-5 flex items-center justify-between gap-4 border-t border-ivory-50/15 pt-3 text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-ivory-100/50">
              <span>Momos, held up against the valley</span>
              <span className="shrink-0 text-saffron-300/80">Shama · 1,000 m</span>
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={noMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-12 flex items-center justify-between gap-5 border-t border-ivory-50/20 pt-5"
        >
          <p className="flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.17em] text-ivory-100/55">
            <MapPin className="h-4 w-4 text-saffron-300" strokeWidth={1.6} aria-hidden="true" />
            Shama Leeti Road · Bageshwar
          </p>
          <div className="hidden items-center gap-6 text-[0.56rem] font-bold uppercase tracking-[0.18em] text-ivory-100/45 sm:flex">
            <span>Good food</span><span className="h-1 w-1 rounded-full bg-saffron-400" aria-hidden="true" />
            <span>Great views</span><span className="h-1 w-1 rounded-full bg-saffron-400" aria-hidden="true" />
            <span>Better vibes</span>
          </div>
          <span className="flex items-center gap-2 text-[0.56rem] font-bold uppercase tracking-[0.2em] text-ivory-100/45">
            Scroll <ArrowDown className="float-cue h-4 w-4" aria-hidden="true" />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
