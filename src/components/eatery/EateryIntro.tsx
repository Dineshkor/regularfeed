"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { buttonStyles } from "@/components/ui/Button";
import { heroPhoto } from "@/lib/eatery-media";
import { siteConfig } from "@/lib/site-config";
import { useCapability } from "@/lib/use-capability";

// One canvas on the whole site: the eatery intro. Never server-rendered and
// only mounted on capable devices, after first paint.
const Fireflies = dynamic(() => import("./Fireflies"), { ssr: false });

/**
 * Full-screen intro over the valley photo. SSR text first, effects second:
 * the headline and CTAs are plain markup, so they paint before any canvas.
 */
export function EateryIntro() {
  const { tier, reducedMotion } = useCapability();
  const [showMotes, setShowMotes] = useState(false);

  useEffect(() => {
    if (tier !== "high" || reducedMotion) return;

    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(() => setShowMotes(true), {
        timeout: 2000,
      });
    } else {
      timeoutId = setTimeout(() => setShowMotes(true), 1400);
    }

    return () => {
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, [tier, reducedMotion]);

  return (
    <section
      aria-label="The Click Eatery introduction"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-forest-950 text-ivory-50"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover slow-zoom"
          quality={80}
        />
      </div>

      {/* legibility scrims — kept light so the photo and accent text can shine;
          the hero-text-shadow class carries readability instead */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-forest-950/55 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-forest-950/88 via-forest-950/45 to-transparent"
        aria-hidden="true"
      />
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.15] mix-blend-overlay"
        aria-hidden="true"
      />

      {showMotes ? (
        <div className="absolute inset-0" aria-hidden="true">
          <Fireflies />
        </div>
      ) : null}

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-24 pt-40 sm:px-8 sm:pb-28">
        <p className="hero-reveal flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.26em] text-saffron-300">
          <span className="h-px w-10 bg-saffron-400/70" />
          {siteConfig.locationLine}
        </p>

        <h1
          className="hero-reveal hero-text-shadow mt-5 font-serif text-[clamp(3rem,9vw,6.5rem)] leading-[0.92] tracking-[-0.05em] text-ivory-50"
          style={{ animationDelay: "90ms" }}
        >
          The Click Eatery.
          <br />
          <span className="italic text-saffron-300">A table with a view.</span>
        </h1>

        <p
          className="hero-reveal hero-text-shadow mt-6 max-w-xl text-[0.95rem] leading-8 text-ivory-100/85 sm:text-base"
          style={{ animationDelay: "180ms" }}
        >
          A small kitchen on the ridge above the valley. Short menu, honest
          portions, and the kind of quiet you can only get at {siteConfig.location}.
        </p>

        <div
          className="hero-reveal mt-9 flex flex-col gap-3 sm:flex-row"
          style={{ animationDelay: "260ms" }}
        >
          <Link
            href="/restaurant/menu"
            className={buttonStyles({ variant: "saffron", size: "lg" })}
          >
            See the menu
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className={buttonStyles({
              variant: "outline",
              size: "lg",
              className:
                "border-ivory-50/35 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950",
            })}
          >
            Plan a visit
          </Link>
        </div>
      </div>

      {/* scroll cue */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center"
        aria-hidden="true"
      >
        <span className="flex flex-col items-center gap-2 text-ivory-100/60">
          <span className="text-[0.58rem] font-bold uppercase tracking-[0.3em]">
            Scroll
          </span>
          <ArrowDown className="float-cue h-4 w-4" strokeWidth={1.8} />
        </span>
      </div>
    </section>
  );
}
