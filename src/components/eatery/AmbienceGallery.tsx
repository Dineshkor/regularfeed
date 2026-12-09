"use client";

import Image from "next/image";
import { useRef } from "react";

import { galleryPhotos } from "@/lib/eatery-media";
import {
  revealSplitHeadings,
  useScrollScene,
  type SceneSetup,
} from "@/lib/gsap-client";
import { cn } from "@/lib/utils";

/** Editorial spans for the grid: index 1 and 4 go tall, the rest regular. */
const spanClasses = [
  "sm:col-span-4 aspect-[3/4]",
  "sm:col-span-3 aspect-[3/4] sm:aspect-auto sm:min-h-[420px]",
  "sm:col-span-5 aspect-[4/3]",
  "sm:col-span-5 aspect-[4/3]",
  "sm:col-span-3 aspect-[3/4] sm:aspect-auto sm:min-h-[420px]",
];

/** Vertical drift per tile (px) so neighbours move at different speeds. */
const drift = [-36, 48, -22, 30, -44];

const setupGallery: SceneSetup = (kit, root) => {
  const { gsap } = kit;
  revealSplitHeadings(kit, root);

  gsap.from("[data-gallery-eyebrow]", {
    autoAlpha: 0,
    x: -24,
    duration: 0.8,
    ease: "expo.out",
    scrollTrigger: { trigger: root, start: "top 80%", once: true },
  });

  const tiles = gsap.utils.toArray<HTMLElement>("[data-gallery-tile]", root);
  const wide = window.matchMedia("(min-width: 640px)").matches;

  tiles.forEach((tile, index) => {
    const frame = tile.querySelector("[data-gallery-frame]");
    const media = tile.querySelector("[data-gallery-media]");
    if (!frame || !media) return;

    // Unmask upward like a blind rolling up, while the photo settles.
    gsap
      .timeline({
        scrollTrigger: { trigger: tile, start: "top 90%", once: true },
        delay: wide ? (index % 3) * 0.1 : 0,
      })
      .fromTo(
        frame,
        { clipPath: "inset(100% 0% 0% 0% round 1.5rem)" },
        { clipPath: "inset(0% 0% 0% 0% round 1.5rem)", duration: 1.25, ease: "expo.out" },
      )
      .fromTo(media, { scale: 1.4 }, { scale: 1, duration: 1.6, ease: "expo.out" }, 0);

    if (wide) {
      gsap.fromTo(
        tile,
        { y: drift[index % drift.length] },
        {
          y: -drift[index % drift.length],
          ease: "none",
          scrollTrigger: { trigger: tile, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    }
  });
};

/**
 * Ambience grid. Tiles unmask as they arrive and drift at different speeds;
 * captions sit on the photo on touch devices and slide up on hover elsewhere.
 */
export function AmbienceGallery() {
  const ref = useRef<HTMLElement>(null);
  useScrollScene(ref, setupGallery);

  return (
    <section
      ref={ref}
      aria-label="Around the eatery"
      className="overflow-hidden bg-ivory-100 py-24 text-forest-950 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p data-gallery-eyebrow className="eyebrow flex items-center gap-3 text-terracotta-700">
          <span className="h-px w-9 bg-terracotta-500/60" />
          Around the eatery
        </p>
        <h2 data-split className="mt-4 max-w-2xl font-serif text-4xl leading-[1.02] tracking-[-0.04em] sm:text-6xl">
          Wood, tin roofs, <span className="italic text-terracotta-600">and hill light.</span>
        </h2>

        <ul className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-5">
          {galleryPhotos.map((photo, index) => (
            <li
              key={photo.src}
              data-gallery-tile
              className={cn("group relative", spanClasses[index % spanClasses.length])}
            >
              <figure
                data-gallery-frame
                className="relative h-full w-full overflow-hidden rounded-3xl border border-forest-900/10 bg-ivory-200"
              >
                <div data-gallery-media className="absolute inset-0">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 92vw"
                    quality={72}
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100"
                  aria-hidden="true"
                />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-5 transition-[opacity,transform] duration-300 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                  <span className="inline-block rounded-full border border-ivory-50/30 bg-forest-950/55 px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ivory-100 backdrop-blur-sm">
                    {photo.alt}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
