"use client";

import Image from "next/image";

import { Reveal } from "@/components/home/Reveal";
import { galleryPhotos } from "@/lib/eatery-media";
import { cn } from "@/lib/utils";

/** Editorial spans for the grid: index 1 and 4 go tall, the rest regular. */
const spanClasses = [
  "sm:col-span-4 aspect-[3/4]",
  "sm:col-span-3 aspect-[3/4] sm:aspect-auto sm:min-h-[420px]",
  "sm:col-span-5 aspect-[4/3]",
  "sm:col-span-5 aspect-[4/3]",
  "sm:col-span-3 aspect-[3/4] sm:aspect-auto sm:min-h-[420px]",
];

/**
 * Ambience grid. Captions live under each frame on touch devices (hover is
 * not a given) and slide up over the image on pointer devices.
 */
export function AmbienceGallery() {
  return (
    <section
      aria-label="Around the eatery"
      className="bg-ivory-100 py-24 text-forest-950 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-terracotta-700">
            <span className="h-px w-9 bg-terracotta-500/60" />
            Around the eatery
          </p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.02] tracking-[-0.04em] sm:text-5xl">
            Wood, tin roofs, and hill light.
          </h2>
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-5">
          {galleryPhotos.map((photo, index) => (
            <li
              key={photo.src}
              className={cn("group relative", spanClasses[index % spanClasses.length])}
            >
              <Reveal delay={(index % 3) * 0.06} className="h-full">
                <figure className="relative h-full w-full overflow-hidden rounded-3xl border border-forest-900/10 bg-ivory-200">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 92vw"
                    quality={72}
                    className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:opacity-100 sm:group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-5 opacity-100 transition-[opacity,transform] duration-300 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                    <span className="inline-block rounded-full border border-ivory-50/30 bg-forest-950/55 px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ivory-100 backdrop-blur-sm">
                      {photo.alt}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
