"use client";

import { useEffect, useRef } from "react";

type Mote = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  sway: number;
  phase: number;
  pushX: number;
  pushY: number;
};

/** Deterministic PRNG so the mote field is the same on every visit. */
function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** One pre-rendered glow, stamped with drawImage — far cheaper than gradients per frame. */
function createSprite(): HTMLCanvasElement {
  const size = 64;
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const ctx = sprite.getContext("2d");
  if (ctx) {
    const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    glow.addColorStop(0, "rgba(255, 244, 210, 1)");
    glow.addColorStop(0.28, "rgba(240, 200, 120, 0.55)");
    glow.addColorStop(1, "rgba(240, 200, 120, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);
  }
  return sprite;
}

/**
 * Warm motes drifting up through the eatery hero, scattering away from the
 * cursor on pointer devices. Plain 2D canvas: no WebGL, pauses whenever the
 * hero is off-screen or the tab is hidden.
 */
export default function Fireflies() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const sprite = createSprite();
    const rand = mulberry32(1349);
    const pointer = { x: -9999, y: -9999 };
    let motes: Mote[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let last = performance.now();

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 34 : 64;
      if (motes.length !== count) {
        motes = Array.from({ length: count }, () => ({
          x: rand() * width,
          y: rand() * height,
          radius: 3 + rand() * 7,
          speed: 6 + rand() * 16,
          sway: 8 + rand() * 22,
          phase: rand() * Math.PI * 2,
          pushX: 0,
          pushY: 0,
        }));
      }
    }

    function tick(now: number) {
      if (!ctx) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = now / 1000;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      for (const mote of motes) {
        mote.y -= mote.speed * dt;
        if (mote.y < -20) {
          mote.y = height + 20;
          mote.x = rand() * width;
        }

        const dx = mote.x - pointer.x;
        const dy = mote.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 140 && distance > 0.1) {
          const force = (1 - distance / 140) * 260 * dt;
          mote.pushX += (dx / distance) * force;
          mote.pushY += (dy / distance) * force;
        }
        mote.pushX *= 0.94;
        mote.pushY *= 0.94;

        const x = mote.x + Math.sin(t * 0.6 + mote.phase) * mote.sway + mote.pushX;
        const y = mote.y + mote.pushY;
        const flicker = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.3 + mote.phase * 3));
        const size = mote.radius * 2 * (0.75 + flicker * 0.35);

        ctx.globalAlpha = 0.62 * flicker;
        ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);
      }

      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(tick);
    }

    function start() {
      if (frame || !visible || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    }

    function onVisibility() {
      if (document.hidden) stop();
      else start();
    }

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    intersection.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
