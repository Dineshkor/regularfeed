"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import type { EateryPhoto } from "@/lib/eatery-media";
import { cn } from "@/lib/utils";
import { useCapability } from "@/lib/use-capability";

/**
 * Photo with a gentle scroll parallax. On capable devices the image drifts
 * inside its frame (transform only, GSAP scrubbed); everywhere else it is a
 * plain responsive image. The inner image is scaled up slightly so the drift
 * never reveals a gap.
 */
export function ParallaxPhoto({
  photo,
  className,
  sizes = "(min-width: 1024px) 45vw, 92vw",
  priority = false,
  caption,
}: {
  photo: EateryPhoto;
  className?: string;
  sizes?: string;
  priority?: boolean;
  caption?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const { tier, reducedMotion, ready } = useCapability();

  useEffect(() => {
    if (!ready || tier !== "high" || reducedMotion) return;

    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img) return;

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
        img,
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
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

  const parallax = ready && tier === "high" && !reducedMotion;

  return (
    <figure
      ref={frameRef}
      className={cn(
        "relative aspect-[3/4] overflow-hidden rounded-3xl border border-ivory-50/10 shadow-lift",
        className,
      )}
    >
      <div
        ref={imgRef}
        className={cn(
          "absolute inset-0",
          parallax ? "-inset-y-[10%] scale-[1.16]" : "transition-transform duration-700",
        )}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority={priority}
          sizes={sizes}
          quality={78}
          className="object-cover"
        />
      </div>
      {caption ? (
        <figcaption className="absolute bottom-3 left-3 rounded-full border border-ivory-50/25 bg-forest-950/60 px-3.5 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-ivory-100 backdrop-blur-sm">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
