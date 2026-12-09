"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin saffron line under the eatery header showing how far down the page you are. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-16 z-50 h-[2px] origin-left bg-gradient-to-r from-saffron-400 via-saffron-300 to-terracotta-400 md:top-[4.75rem]"
    />
  );
}
