"use client";

import { useEffect, useState } from "react";

/**
 * Device capability tiers used to keep the immersive restaurant page smooth
 * on mid/low-end Android phones. Everything expensive (parallax, particles,
 * autoplay video) is gated behind "high"; the page is fully usable without.
 *
 * Detection runs in a post-paint frame so SSR output never flashes the wrong
 * tier and no state is set synchronously during the effect pass.
 */
export type CapabilityTier = "high" | "low";

function detect(): { tier: CapabilityTier; reducedMotion: boolean } {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };

  const saveData = nav.connection?.saveData === true;
  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 4;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  // Only genuinely weak hardware or save-data demotes — phones are the
  // primary audience and stay "high" when they have the headroom.
  const capable = !saveData && cores >= 4 && memory >= 3 && !reducedMotion;

  return { tier: capable ? "high" : "low", reducedMotion };
}

export function useCapability(): {
  tier: CapabilityTier;
  reducedMotion: boolean;
  ready: boolean;
} {
  const [tier, setTier] = useState<CapabilityTier>("low");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const result = detect();
      setTier(result.tier);
      setReducedMotion(result.reducedMotion);
      setReady(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return { tier, reducedMotion, ready };
}
