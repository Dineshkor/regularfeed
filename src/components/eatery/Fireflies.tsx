"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const COUNT = 72;
const COLOR = new THREE.Color("#f0c878");

/** Soft round sprite — raw points render as hard squares without it. */
function createGlowTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    gradient.addColorStop(0, "rgba(255, 244, 210, 1)");
    gradient.addColorStop(0.3, "rgba(240, 200, 120, 0.55)");
    gradient.addColorStop(1, "rgba(240, 200, 120, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Deterministic PRNG so the mote field is stable across renders (pure). */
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

/** Drifting ember-like motes; one shared geometry, per-frame group motion. */
function Motes() {
  const groupRef = useRef<THREE.Points>(null);
  const glow = useMemo(() => createGlowTexture(), []);

  const { positions, sizes } = useMemo(() => {
    const rand = mulberry32(1349); // fixed seed keeps the mote field stable
    const positions = new Float32Array(COUNT * 3);
    const sizes = new Float32Array(COUNT);

    for (let i = 0; i < COUNT; i += 1) {
      positions[i * 3] = (rand() - 0.5) * 10;
      positions[i * 3 + 1] = (rand() - 0.5) * 7;
      positions[i * 3 + 2] = (rand() - 0.5) * 4;
      sizes[i] = 0.06 + rand() * 0.09;
    }

    return { positions, sizes };
  }, []);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;

    const t = state.clock.elapsedTime;
    group.rotation.y = t * 0.02;
    group.position.y = Math.sin(t * 0.18) * 0.22;
  });

  return (
    <points ref={groupRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        map={glow}
        color={COLOR}
        size={0.14}
        sizeAttenuation
        transparent
        opacity={0.62}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Lazy decorative canvas over the eatery intro photo. Mounted only on capable
 * devices after the page has settled, so it can never block first paint.
 */
export default function Fireflies() {
  return (
    <Canvas
      className="pointer-events-none"
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      dpr={[1, 1.5]}
      frameloop="always"
      camera={{ position: [0, 0, 6], fov: 60 }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Motes />
    </Canvas>
  );
}
