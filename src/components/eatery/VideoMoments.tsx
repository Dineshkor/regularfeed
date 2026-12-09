"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/home/Reveal";
import {
  beautyClips,
  dayPhotos,
  featureClip,
  type EateryClip,
} from "@/lib/eatery-media";
import { useScrollScene, type SceneSetup } from "@/lib/gsap-client";
import { cn } from "@/lib/utils";
import { useCapability } from "@/lib/use-capability";

import { TiltCard } from "./TiltCard";

/**
 * A lazy <video>: nothing loads until the poster scrolls near the viewport,
 * playback pauses off-screen, and save-data/low-end visitors get a
 * tap-to-play poster instead of autoplay.
 */
function LazyClip({
  clip,
  className,
  autoPlayWhenVisible = true,
}: {
  clip: EateryClip;
  className?: string;
  autoPlayWhenVisible?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const { tier, reducedMotion } = useCapability();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (autoPlayWhenVisible && tier === "high" && !reducedMotion) {
              video.play().catch(() => {
                // Autoplay refused (battery saver, old WebView) — the poster
                // stays and the visitor can tap play.
              });
            }
          } else {
            video.pause();
          }
        }
      },
      { rootMargin: "220px" },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [autoPlayWhenVisible, tier, reducedMotion]);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-ivory-50/10 bg-forest-900 shadow-lift",
        className,
      )}
    >
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        poster={clip.poster}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-full w-full object-cover"
      >
        <source src={clip.src} type="video/mp4" />
      </video>

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause clip: ${clip.alt}` : `Play clip: ${clip.alt}`}
        className={cn(
          "absolute bottom-4 right-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-ivory-50/30 bg-forest-950/70 text-ivory-50 backdrop-blur-md transition-opacity duration-300",
          playing ? "opacity-0 group-hover:opacity-100 focus-visible:opacity-100" : "opacity-100",
        )}
      >
        {playing ? (
          <Pause className="h-4.5 w-4.5" strokeWidth={1.8} aria-hidden="true" />
        ) : (
          <Play className="h-4.5 w-4.5 translate-x-px" strokeWidth={1.8} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

/** Video interlude: a tall clip beside copy, then a wide cinematic band. */
export function VideoMoments() {
  return (
    <section
      aria-label="The eatery in motion"
      className="relative overflow-hidden bg-forest-950 py-24 text-ivory-50 sm:py-32"
    >
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.08]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-saffron-300">
              <span className="h-px w-9 bg-saffron-400/60" />
              Moving pictures
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.04em] sm:text-5xl">
              The valley,
              <br />
              <span className="italic text-saffron-300">live from the table.</span>
            </h2>
            <p className="mt-5 max-w-md text-[0.95rem] leading-8 text-ivory-100/70">
              Clouds do not wait for anyone here. They drift through the
              valley, wrap the pines, and move on — usually before the chai
              gets cold.
            </p>
            <p className="mt-4 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-ivory-100/40">
              Clips load only when you reach them — and never on data-saving
              connections
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <LazyClip
              clip={featureClip}
              className="mx-auto aspect-[9/14] max-h-[76vh] w-auto max-w-full sm:aspect-[9/13]"
            />
          </Reveal>
        </div>

        {/* moving postcards — the beauty of the place */}
        <Reveal>
          <div className="mt-20 sm:mt-24">
            <p className="flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.26em] text-ivory-100/50">
              <span className="h-px w-8 bg-saffron-400/50" aria-hidden="true" />
              Moving postcards
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5">
              {beautyClips.map((clip) => (
                <TiltCard key={clip.src} className="rounded-3xl">
                  <LazyClip clip={clip} className="aspect-[3/4]" />
                </TiltCard>
              ))}
            </div>
            <p className="mt-4 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-ivory-100/40">
              Scenes from the deck and the table
            </p>
          </div>
        </Reveal>

        <ScrubQuote />
      </div>
    </section>
  );
}

const setupScrubQuote: SceneSetup = ({ gsap, SplitText }, root) => {
  const quote = root.querySelector<HTMLElement>("[data-quote]");
  const media = root.querySelector<HTMLElement>("[data-quote-media]");
  if (!quote || !media) return;

  const split = SplitText.create(quote, { type: "words" });

  // Words light up one by one as the band crosses the screen.
  gsap.fromTo(
    split.words,
    { opacity: 0.16 },
    {
      opacity: 1,
      ease: "none",
      stagger: 0.12,
      scrollTrigger: { trigger: root, start: "top 78%", end: "bottom 62%", scrub: true },
    },
  );

  gsap.fromTo(
    media,
    { scale: 1.22, yPercent: -6 },
    {
      scale: 1,
      yPercent: 6,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
    },
  );
};

/** Evening band whose quote fills in word by word with scroll. */
function ScrubQuote() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollScene(ref, setupScrubQuote);

  return (
    <figure
      ref={ref}
      className="relative mt-20 overflow-hidden rounded-3xl border border-ivory-50/10 sm:mt-28"
    >
      <div className="relative aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]">
        <div data-quote-media className="absolute inset-0">
          <Image
            src={dayPhotos.evening.src}
            alt={dayPhotos.evening.alt}
            fill
            sizes="(min-width: 1152px) 1088px, 92vw"
            quality={82}
            className="object-cover object-center"
          />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(14,29,22,0.25)_0%,rgba(14,29,22,0.55)_50%,rgba(14,29,22,0.92)_100%)]" aria-hidden="true" />
      <blockquote className="absolute inset-0 flex items-end p-6 sm:p-10 lg:items-center lg:justify-center lg:p-16">
        <p
          data-quote
          className="max-w-4xl font-serif text-[clamp(2rem,5.2vw,4.4rem)] leading-[1.02] tracking-[-0.04em] text-ivory-50 lg:text-center"
        >
          “Sit long. Talk much. <span className="italic text-saffron-300">The mountains are not going anywhere.</span>”
        </p>
      </blockquote>
    </figure>
  );
}
