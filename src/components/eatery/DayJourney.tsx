"use client";

import { useEffect, useRef } from "react";

import { Reveal } from "@/components/home/Reveal";
import { dayPhotos } from "@/lib/eatery-media";
import { cn } from "@/lib/utils";
import { useCapability } from "@/lib/use-capability";

import { ParallaxPhoto } from "./ParallaxPhoto";

const chapters = [
  {
    key: "morning",
    time: "Morning · 7 AM",
    photo: dayPhotos.morning,
    title: "Momos before the mist lifts.",
    copy: "The valley wakes up slowly. So do we. Momos on the steamer, parathas on the tawa, and the first chai of the day as the ridge clears.",
    caption: "Morning momos",
  },
  {
    key: "afternoon",
    time: "Afternoon · 1 PM",
    photo: dayPhotos.afternoon,
    title: "Lunch with the long view.",
    copy: "Rajma, rice, and whatever the garden gave this week. Pull a chair by the window — the frame does the decorating.",
    caption: "The window table",
  },
  {
    key: "evening",
    time: "Evening · 5 PM",
    photo: dayPhotos.evening,
    title: "When the valley lights up.",
    copy: "Maggi plates, momos steaming, and the last light spilling across the ridge. Maghrib comes early in the hills — stay for it.",
    caption: "Evening inside",
  },
] as const;

/**
 * A day at the eatery, told in three parallax chapters with a thin rail whose
 * saffron fill grows with scroll on capable devices.
 */
export function DayJourney() {
  const railRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const { tier, reducedMotion, ready } = useCapability();

  useEffect(() => {
    if (!ready || tier !== "high" || reducedMotion) return;

    const rail = railRef.current;
    const fill = fillRef.current;
    if (!rail || !fill) return;

    let cleanup = () => {};
    let cancelled = false;

    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const tween = gsap.fromTo(
        fill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rail,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.5,
          },
        },
      );

      cleanup = () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [ready, tier, reducedMotion]);

  return (
    <section
      aria-label="A day at the eatery"
      className="relative bg-forest-950 py-24 text-ivory-50 sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-16 px-5 sm:px-8 lg:grid-cols-[auto_1fr] lg:gap-20">
        {/* day rail */}
        <div
          ref={railRef}
          className="relative hidden w-8 justify-center lg:flex"
          aria-hidden="true"
        >
          <div className="sticky top-40 flex h-[70vh] flex-col items-center">
            <span className="text-[0.58rem] font-bold uppercase tracking-[0.3em] text-ivory-100/40 [writing-mode:vertical-rl]">
              A day here
            </span>
            <div className="relative mt-6 w-px flex-1 bg-ivory-50/15">
              <div
                ref={fillRef}
                className="absolute inset-0 origin-top bg-saffron-400"
              />
            </div>
            <span className="mt-6 h-2 w-2 rounded-full bg-saffron-400" />
          </div>
        </div>

        <div className="space-y-28 sm:space-y-36">
          {chapters.map((chapter, index) => (
            <div
              key={chapter.key}
              className={cn(
                "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
                index % 2 === 1 && "lg:[&>*:first-child]:order-2",
              )}
            >
              <Reveal>
                <ParallaxPhoto
                  photo={chapter.photo}
                  caption={chapter.caption}
                />
              </Reveal>

              <Reveal delay={0.08}>
                <div className="relative">
                  <span
                    className="pointer-events-none absolute -top-14 right-0 font-serif text-[7rem] leading-none text-ivory-50/[0.06] sm:text-[9rem]"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                  <p className="flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.26em] text-saffron-300">
                    <span className="h-px w-8 bg-saffron-400/60" />
                    {chapter.time}
                  </p>
                  <h2 className="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-ivory-50 sm:text-5xl">
                    {chapter.title}
                  </h2>
                  <p className="mt-5 max-w-md text-[0.95rem] leading-8 text-ivory-100/70">
                    {chapter.copy}
                  </p>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
