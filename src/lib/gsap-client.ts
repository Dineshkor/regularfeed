"use client";

import { useEffect, type RefObject } from "react";

import { useCapability } from "@/lib/use-capability";

type GsapModule = typeof import("gsap");
type ScrollTriggerModule = typeof import("gsap/ScrollTrigger");
type SplitTextModule = typeof import("gsap/SplitText");

export type GsapKit = {
  gsap: GsapModule["gsap"];
  ScrollTrigger: ScrollTriggerModule["ScrollTrigger"];
  SplitText: SplitTextModule["SplitText"];
};

let kitPromise: Promise<GsapKit> | null = null;
let refreshTimer: ReturnType<typeof setTimeout> | undefined;

/**
 * Loads GSAP and its scroll plugins once, on demand. Nothing animation-related
 * reaches the bundle of a visitor who never qualifies for the scroll scenes.
 */
export function loadGsap(): Promise<GsapKit> {
  kitPromise ??= Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
    import("gsap/SplitText"),
  ]).then(([{ gsap }, { ScrollTrigger }, { SplitText }]) => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    // Mobile address bars resize the viewport while scrolling; recalculating
    // pins on every show/hide makes pinned scenes jump.
    ScrollTrigger.config({ ignoreMobileResize: true });
    return { gsap, ScrollTrigger, SplitText };
  });
  return kitPromise;
}

/**
 * Scenes mount independently, so pins are re-sorted into page order and
 * measured together once the burst of mounts settles.
 */
function scheduleRefresh(ScrollTrigger: GsapKit["ScrollTrigger"]) {
  if (refreshTimer) clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => {
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }, 120);
}

/** A returned function runs when the scene is reverted (gsap.context cleanup). */
export type SceneSetup = (
  kit: GsapKit,
  root: HTMLElement,
) => void | (() => void);

/**
 * Word-by-word rise for every `[data-split]` heading inside `root`. Each word
 * sits in its own clipping mask (styled by `.split-word-mask` in globals.css)
 * so it slides up from behind an invisible edge. SplitText keeps the original
 * text as the heading's accessible name.
 */
export function revealSplitHeadings(
  { gsap, SplitText }: GsapKit,
  root: HTMLElement,
): void {
  for (const heading of gsap.utils.toArray<HTMLElement>("[data-split]", root)) {
    const split = SplitText.create(heading, {
      type: "words",
      mask: "words",
      wordsClass: "split-word",
    });

    gsap.from(split.words, {
      yPercent: 150,
      rotate: 4,
      duration: 1,
      ease: "expo.out",
      stagger: 0.06,
      scrollTrigger: { trigger: heading, start: "top 86%", once: true },
    });
  }
}

/**
 * Runs a GSAP scene scoped to `root` on capable devices that allow motion.
 * Everything the setup creates is reverted on unmount, including inline
 * styles, pins, and split text. Pass a module-level `setup` so the effect
 * does not re-run every render.
 *
 * Returns whether the scene is enabled, so markup can switch from its static
 * fallback to the layout the scene animates.
 */
export function useScrollScene(
  root: RefObject<HTMLElement | null>,
  setup: SceneSetup,
): boolean {
  const { tier, reducedMotion, ready } = useCapability();
  const enabled = ready && tier === "high" && !reducedMotion;

  useEffect(() => {
    if (!enabled) return;
    const element = root.current;
    if (!element) return;

    let cancelled = false;
    let revert = () => {};

    void loadGsap().then((kit) => {
      if (cancelled) return;
      const context = kit.gsap.context(() => setup(kit, element), element);
      revert = () => context.revert();
      scheduleRefresh(kit.ScrollTrigger);
    });

    return () => {
      cancelled = true;
      revert();
    };
  }, [enabled, root, setup]);

  return enabled;
}
