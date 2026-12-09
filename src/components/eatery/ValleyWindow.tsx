"use client";

import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

import { galleryPhotos } from "@/lib/eatery-media";
import { useScrollScene, type SceneSetup } from "@/lib/gsap-client";

/** The eatery perched above the clouds. */
const view = galleryPhotos[3];

/**
 * Smallest scale at which the arch window covers the whole section: the
 * rectangle must reach every edge, the bottom corners must clear their
 * radius, and the top corners must sit inside the arch's half circle.
 */
function coverScale(win: HTMLElement, root: HTMLElement): number {
  const w = win.offsetWidth;
  const h = win.offsetHeight;
  const W = root.offsetWidth;
  const H = root.offsetHeight;
  const corner = parseFloat(getComputedStyle(win).borderBottomLeftRadius) || 0;
  const r = w / 2;

  let scale = Math.max(W / (w - 2 * corner), H / (h - 2 * corner));
  for (let i = 0; i < 240; i += 1) {
    // Centre of the arch's half circle, measured from the section's top edge.
    const arcCentreY = H / 2 - (h * scale) / 2 + r * scale;
    if (arcCentreY <= 0 || Math.hypot(W / 2, arcCentreY) <= r * scale) break;
    scale *= 1.02;
  }
  return scale * 1.03;
}

const setupValleyWindow: SceneSetup = ({ gsap, SplitText }, root) => {
  const win = root.querySelector<HTMLElement>("[data-window]");
  const media = root.querySelector<HTMLElement>("[data-window-media]");
  const caption = root.querySelector<HTMLElement>("[data-window-caption]");
  if (!win || !media || !caption) return;

  const setWin = (value: number) => {
    win.style.transform = `scale(${value})`;
  };
  const setMedia = (value: number) => {
    media.style.transform = `scale(${value})`;
  };
  let target = coverScale(win, root);
  const state = { progress: 0 };

  // Scale the window open while counter-scaling the photo inside it, so the
  // view holds still and only the opening grows: 1.18x → 1x on screen.
  const apply = () => {
    const eased = gsap.parseEase("power2.inOut")(state.progress);
    const winScale = 1 + (target - 1) * eased;
    const onScreen = 1.18 + (1 - 1.18) * eased;
    setWin(winScale);
    setMedia(onScreen / winScale);
  };
  apply();

  const split = SplitText.create(caption.querySelector("h2"), {
    type: "words",
    mask: "words",
    wordsClass: "split-word",
  });

  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: root,
      start: "top top",
      end: "+=170%",
      pin: true,
      scrub: 0.8,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onRefresh: () => {
        target = coverScale(win, root);
        apply();
      },
    },
  });

  timeline
    .to(state, { progress: 1, duration: 1, onUpdate: apply }, 0)
    .to("[data-word-left]", { xPercent: -45, autoAlpha: 0, duration: 0.55, ease: "power1.in" }, 0)
    .to("[data-word-right]", { xPercent: 45, autoAlpha: 0, duration: 0.55, ease: "power1.in" }, 0)
    .to("[data-window-cue]", { autoAlpha: 0, y: 20, duration: 0.2 }, 0)
    .to("[data-window-ring]", { scale: 2.4, autoAlpha: 0, duration: 0.6, ease: "power1.in" }, 0)
    .fromTo("[data-window-shade]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.72)
    .fromTo(caption, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.8)
    .from(split.words, { yPercent: 150, rotate: 5, stagger: 0.035, duration: 0.3, ease: "power3.out" }, 0.8)
    .from("[data-window-eyebrow]", { autoAlpha: 0, y: 16, duration: 0.2 }, 0.95)
    .to({}, { duration: 0.3 });

  return () => {
    win.style.transform = "";
    media.style.transform = "";
  };
};

/**
 * Pinned scene: a small arch window in the dark, "Pull up a chair." on either
 * side. Scrolling opens the window until the view above the clouds fills the
 * screen. Without motion it stays a framed arch with the words around it.
 */
export function ValleyWindow() {
  const ref = useRef<HTMLElement>(null);
  const enhanced = useScrollScene(ref, setupValleyWindow);

  return (
    <section
      ref={ref}
      aria-labelledby="valley-window-title"
      className="relative isolate h-[100svh] min-h-[34rem] overflow-hidden bg-forest-950 text-ivory-50"
    >
      <h2 id="valley-window-title" className="sr-only">
        Pull up a chair. The valley does the rest.
      </h2>

      <div className="grain pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay" aria-hidden="true" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between px-5 pb-[13svh] pt-[15svh] font-serif text-[clamp(3.4rem,15vw,6rem)] leading-[0.85] tracking-[-0.05em] lg:flex-row lg:px-[5vw] lg:py-0 lg:text-[clamp(4rem,8vw,8.5rem)]"
      >
        <span data-word-left className="block">Pull up</span>
        <span data-word-right className="block italic text-saffron-300">a chair.</span>
      </div>

      <div
        data-window-ring
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 m-auto h-[calc(44svh+2.5rem)] w-[calc(58vw+2.5rem)] rounded-t-full rounded-b-[1.6rem] border border-saffron-300/25 lg:h-[calc(min(62svh,560px)+3rem)] lg:w-[calc(min(26vw,360px)+3rem)]"
      />

      <div
        data-window
        className="absolute inset-0 m-auto h-[44svh] w-[58vw] overflow-hidden rounded-t-full rounded-b-[0.9rem] border border-ivory-50/20 bg-forest-900 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9)] lg:h-[min(62svh,560px)] lg:w-[min(26vw,360px)]"
      >
        <div
          data-window-media
          className="absolute left-[calc(50%-50vw)] top-[calc(50%-50svh)] h-[100svh] w-screen"
        >
          <Image
            src={view.src}
            alt={view.alt}
            fill
            sizes="100vw"
            quality={82}
            className="object-cover object-[50%_58%]"
          />
          <div
            data-window-shade
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,29,22,0.15)_0%,rgba(14,29,22,0.1)_45%,rgba(14,29,22,0.82)_100%)] opacity-0"
          />
        </div>
      </div>

      {enhanced ? (
        <div
          data-window-caption
          aria-hidden="true"
          className="invisible absolute inset-x-0 bottom-0 px-5 pb-[12svh] text-center sm:px-8"
        >
          <p data-window-eyebrow className="eyebrow text-saffron-300">
            Shama · 1,000 m · open to the sky
          </p>
          <h2 className="mx-auto mt-4 max-w-4xl font-serif text-[clamp(2.6rem,7vw,6rem)] leading-[0.92] tracking-[-0.045em] text-ivory-50 hero-text-shadow">
            The valley does <span className="italic text-saffron-300">the rest.</span>
          </h2>
        </div>
      ) : null}

      <p
        data-window-cue
        className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.24em] text-ivory-100/55"
      >
        {enhanced ? "Scroll to open the window" : "The deck above the clouds"}
        {enhanced ? <ArrowDown className="float-cue h-3.5 w-3.5" aria-hidden="true" /> : null}
      </p>
    </section>
  );
}
