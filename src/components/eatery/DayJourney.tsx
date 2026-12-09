"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { dayPhotos, type EateryPhoto } from "@/lib/eatery-media";
import { useScrollScene, type SceneSetup } from "@/lib/gsap-client";
import { cn } from "@/lib/utils";

type Tone = "light" | "dark";

type Chapter = {
  key: string;
  period: string;
  time: string;
  hour: number;
  photo: EateryPhoto;
  title: string;
  copy: string;
  caption: string;
  tone: Tone;
  surface: string;
};

const chapters: Chapter[] = [
  {
    key: "morning",
    period: "Morning",
    time: "7 AM",
    hour: 7,
    photo: dayPhotos.morning,
    title: "Momos before the mist lifts.",
    copy: "The valley wakes up slowly. So do we. Momos on the steamer, parathas on the tawa, and the first chai of the day as the ridge clears.",
    caption: "Morning momos",
    tone: "dark",
    surface:
      "bg-[radial-gradient(ellipse_at_80%_10%,rgba(255,255,255,0.9),transparent_55%),linear-gradient(180deg,#e4ebe3_0%,#f3efe4_100%)] text-forest-950",
  },
  {
    key: "afternoon",
    period: "Afternoon",
    time: "1 PM",
    hour: 13,
    photo: dayPhotos.afternoon,
    title: "Lunch with the long view.",
    copy: "Rajma, rice, and whatever the garden gave this week. Pull a chair by the window — the frame does the decorating.",
    caption: "The window table",
    tone: "dark",
    surface:
      "bg-[radial-gradient(ellipse_at_50%_0%,rgba(239,206,139,0.85),transparent_60%),linear-gradient(180deg,#f6e1b3_0%,#f7f1e5_100%)] text-forest-950",
  },
  {
    key: "evening",
    period: "Evening",
    time: "5 PM",
    hour: 17.5,
    photo: dayPhotos.evening,
    title: "When the valley lights up.",
    copy: "Maggi plates, momos steaming, and the last light spilling across the ridge. Maghrib comes early in the hills — stay for it.",
    caption: "Evening inside",
    tone: "light",
    surface:
      "bg-[radial-gradient(ellipse_at_20%_90%,rgba(193,101,67,0.45),transparent_55%),radial-gradient(ellipse_at_85%_15%,rgba(240,200,120,0.18),transparent_50%),#0e1d16] text-ivory-50",
  },
];

/** Panel hours in track order: the intro panel reads "before dawn". */
const hours = [5.5, ...chapters.map((chapter) => chapter.hour)];
const periods = ["Before dawn", ...chapters.map((chapter) => chapter.period)];
const tones: Tone[] = ["light", ...chapters.map((chapter) => chapter.tone)];

function formatClock(hour: number): string {
  const h = Math.floor(hour);
  const m = Math.floor((hour - h) * 60);
  const suffix = h >= 12 ? "PM" : "AM";
  const display = h % 12 === 0 ? 12 : h % 12;
  return `${display}:${String(m).padStart(2, "0")} ${suffix}`;
}

const setupDayJourney: SceneSetup = ({ gsap, SplitText }, root) => {
  const track = root.querySelector<HTMLElement>("[data-track]");
  const hud = root.querySelector<HTMLElement>("[data-hud]");
  const clock = root.querySelector<HTMLElement>("[data-clock]");
  const period = root.querySelector<HTMLElement>("[data-period]");
  const sun = root.querySelector<SVGCircleElement>("[data-sun]");
  const bar = root.querySelector<HTMLElement>("[data-bar]");
  const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", root);
  if (!track || !hud || !clock || !period || !sun || !bar || !panels.length) return;

  const distance = () => track.scrollWidth - root.clientWidth;
  // Progress at which each panel sits centred, recomputed on every refresh.
  let stops: number[] = [];
  const measure = () => {
    const travel = Math.max(distance(), 1);
    stops = panels.map((panel) =>
      gsap.utils.clamp(
        0,
        1,
        (panel.offsetLeft + panel.offsetWidth / 2 - root.clientWidth / 2) / travel,
      ),
    );
  };
  measure();

  let lastPanel = -1;
  const updateHud = (progress: number) => {
    // Piecewise-linear clock between the panel stops.
    let hour = hours[0];
    for (let i = 0; i < stops.length - 1; i += 1) {
      if (progress >= stops[i]) {
        const span = stops[i + 1] - stops[i] || 1;
        const local = gsap.utils.clamp(0, 1, (progress - stops[i]) / span);
        hour = hours[i] + (hours[i + 1] - hours[i]) * local;
      }
    }
    clock.textContent = formatClock(hour);

    // Sun rides a half-circle from 6 AM (left horizon) to 6 PM (right).
    const t = gsap.utils.clamp(0, 1, (hour - 6) / 12);
    sun.setAttribute("cx", String(60 - 48 * Math.cos(Math.PI * t)));
    sun.setAttribute("cy", String(46 - 40 * Math.sin(Math.PI * t)));
    bar.style.transform = `scaleX(${progress})`;

    let nearest = 0;
    stops.forEach((stop, i) => {
      if (Math.abs(progress - stop) < Math.abs(progress - stops[nearest])) nearest = i;
    });
    if (nearest !== lastPanel) {
      lastPanel = nearest;
      period.textContent = periods[nearest];
      hud.dataset.tone = tones[nearest];
    }
  };

  const scroll = gsap.to(track, {
    x: () => -distance(),
    ease: "none",
    scrollTrigger: {
      trigger: root,
      start: "top top",
      // Phones are narrow, so stretch the scroll so each chapter can breathe.
      end: () => `+=${Math.max(distance(), window.innerHeight * 3)}`,
      pin: true,
      scrub: 0.7,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onRefresh: (self) => {
        measure();
        updateHud(self.progress);
      },
      onUpdate: (self) => updateHud(self.progress),
    },
  });
  updateHud(0);

  for (const panel of panels) {
    const photo = panel.querySelector("[data-photo]");
    if (photo) {
      gsap.fromTo(
        photo,
        { xPercent: -9 },
        {
          xPercent: 9,
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            containerAnimation: scroll,
            start: "left right",
            end: "right left",
            scrub: true,
          },
        },
      );
    }

    const numeral = panel.querySelector("[data-numeral]");
    if (numeral) {
      gsap.fromTo(
        numeral,
        { xPercent: 40 },
        {
          xPercent: -40,
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            containerAnimation: scroll,
            start: "left right",
            end: "right left",
            scrub: true,
          },
        },
      );
    }

    // The intro panel is on screen when the pin starts, so it reveals on
    // vertical entry; chapters reveal as they slide in from the right.
    const isIntro = panel === panels[0];
    const entrance = gsap.timeline({
      scrollTrigger: isIntro
        ? { trigger: root, start: "top 65%", toggleActions: "play none none reverse" }
        : {
            trigger: panel,
            containerAnimation: scroll,
            start: "left 62%",
            toggleActions: "play none none reverse",
          },
    });

    const heading = panel.querySelector<HTMLElement>("[data-split]");
    if (heading) {
      const split = SplitText.create(heading, {
        type: "words",
        mask: "words",
        wordsClass: "split-word",
      });
      entrance.from(
        split.words,
        { yPercent: 150, rotate: 4, duration: 1, ease: "expo.out", stagger: 0.05 },
        0,
      );
    }

    const copy = panel.querySelectorAll("[data-rise]");
    if (copy.length) {
      entrance.from(
        copy,
        { y: 46, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.08 },
        0.15,
      );
    }
  }
};

function ChapterPanel({
  chapter,
  index,
  enhanced,
}: {
  chapter: Chapter;
  index: number;
  enhanced: boolean;
}) {
  const onDark = chapter.tone === "light";

  return (
    <article
      data-panel
      aria-labelledby={`day-${chapter.key}`}
      className={cn(
        "relative flex shrink-0 items-center overflow-hidden",
        chapter.surface,
        enhanced ? "h-full w-screen" : "w-full py-20 sm:py-28",
      )}
    >
      <span
        data-numeral
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -bottom-[0.18em] right-[-0.05em] font-serif text-[52vw] italic leading-none tracking-[-0.06em] lg:text-[30vw]",
          onDark ? "text-ivory-50/[0.05]" : "text-forest-950/[0.06]",
        )}
      >
        0{index + 1}
      </span>

      <div
        className={cn(
          "relative mx-auto grid w-full max-w-6xl items-center gap-6 px-5 sm:gap-8 sm:px-8 lg:grid-cols-2 lg:gap-16",
          enhanced && "pb-6 pt-[7.5rem] lg:pb-10 lg:pt-28",
        )}
      >
        <figure
          className={cn(
            "group relative overflow-hidden rounded-[1.75rem] shadow-lift",
            onDark ? "border border-ivory-50/10" : "border border-forest-900/10",
            enhanced
              ? "h-[34svh] [@media(max-height:700px)]:h-[28svh] sm:h-[40svh] lg:h-[64svh]"
              : "aspect-[4/5] sm:aspect-[4/3] lg:aspect-[3/4]",
            index % 2 === 1 && "lg:order-2",
          )}
        >
          <div data-photo className="absolute inset-y-0 -inset-x-[12%]">
            <Image
              src={chapter.photo.src}
              alt={chapter.photo.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              quality={78}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
          </div>
          <figcaption className="absolute bottom-3 left-3 rounded-full border border-ivory-50/25 bg-forest-950/60 px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ivory-100 backdrop-blur-sm">
            {chapter.caption}
          </figcaption>
        </figure>

        <div className="relative">
          <p
            data-rise
            className={cn(
              "flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.26em]",
              onDark ? "text-saffron-300" : "text-terracotta-700",
            )}
          >
            <span className={cn("h-px w-8", onDark ? "bg-saffron-400/60" : "bg-terracotta-500/60")} />
            {chapter.period} · {chapter.time}
          </p>
          <h3
            id={`day-${chapter.key}`}
            data-split
            className="mt-3 font-serif text-[clamp(2rem,6.4vw,4.25rem)] leading-[1] tracking-[-0.045em] sm:mt-4"
          >
            {chapter.title}
          </h3>
          <p
            data-rise
            className={cn(
              "mt-3 max-w-md text-[0.92rem] leading-6 sm:mt-5 sm:text-[0.98rem] sm:leading-8",
              enhanced && "line-clamp-4 sm:line-clamp-none",
              onDark ? "text-ivory-100/75" : "text-stone-600",
            )}
          >
            {chapter.copy}
          </p>
          {index === chapters.length - 1 ? (
            <Link
              data-rise
              href="/restaurant/menu"
              className="group mt-6 inline-flex cursor-pointer items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-saffron-300 transition-colors duration-200 hover:text-ivory-50 sm:mt-8"
            >
              See what&apos;s cooking tonight
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/**
 * A day at the eatery as a pinned horizontal journey: vertical scroll slides
 * the day sideways from dawn to dusk while a clock ticks and a sun crosses
 * the sky. Without motion the chapters stack vertically.
 */
export function DayJourney() {
  const ref = useRef<HTMLElement>(null);
  const enhanced = useScrollScene(ref, setupDayJourney);

  return (
    <section
      ref={ref}
      aria-label="A day at the eatery"
      className={cn("relative overflow-hidden bg-forest-950", enhanced && "h-[100svh]")}
    >
      {enhanced ? (
        <div
          data-hud
          data-tone="light"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-16 z-20 text-ivory-50 transition-colors duration-500 data-[tone=dark]:text-forest-950 md:top-[4.75rem]"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 pt-3 sm:px-8 sm:pt-5">
            <div className="flex items-baseline gap-3">
              <span data-clock className="font-serif text-2xl tabular-nums tracking-[-0.03em] sm:text-3xl">
                5:30 AM
              </span>
              <span data-period className="text-[0.62rem] font-bold uppercase tracking-[0.22em] opacity-70">
                Before dawn
              </span>
            </div>
            <svg viewBox="0 0 120 52" className="h-9 w-20 sm:h-11 sm:w-24" fill="none">
              <path d="M12 46a48 40 0 0 1 96 0" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="2 4" strokeLinecap="round" />
              <path d="M2 46h116" stroke="currentColor" strokeOpacity="0.5" strokeLinecap="round" />
              <circle data-sun cx="12" cy="46" r="5.5" className="fill-saffron-400" />
            </svg>
          </div>
          <div className="mx-auto mt-2 max-w-6xl px-5 sm:px-8">
            <div className="h-px bg-current opacity-20" />
            <div data-bar className="-mt-px h-px origin-left scale-x-0 bg-saffron-500" />
          </div>
        </div>
      ) : null}

      <div data-track className={cn("flex", enhanced ? "h-full w-max" : "flex-col")}>
        <div
          data-panel
          className={cn(
            "relative flex shrink-0 items-center overflow-hidden bg-forest-950 text-ivory-50",
            enhanced ? "h-full w-screen lg:w-[64vw]" : "w-full pb-4 pt-24 sm:pt-32",
          )}
        >
          <div className="grain pointer-events-none absolute inset-0 opacity-[0.1]" aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 lg:mr-0 lg:max-w-none lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:pr-16">
            <p data-rise className="eyebrow flex items-center gap-3 text-saffron-300">
              <span className="h-px w-9 bg-saffron-400/60" />
              A day here
            </p>
            <h2 data-split className="mt-5 font-serif text-[clamp(3rem,9vw,6.5rem)] leading-[0.9] tracking-[-0.05em]">
              From first chai <span className="italic text-saffron-300">to last light.</span>
            </h2>
            <p data-rise className="mt-6 max-w-md text-[0.95rem] leading-8 text-ivory-100/70">
              One table, one day, and the valley changing colour around it.
            </p>
            {enhanced ? (
              <p data-rise className="mt-8 flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.22em] text-ivory-100/55">
                Keep scrolling
                <ArrowRight className="h-4 w-4 text-saffron-300" aria-hidden="true" />
              </p>
            ) : null}
          </div>
        </div>

        {chapters.map((chapter, index) => (
          <ChapterPanel key={chapter.key} chapter={chapter} index={index} enhanced={enhanced} />
        ))}
      </div>
    </section>
  );
}
