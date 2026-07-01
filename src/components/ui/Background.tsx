"use client";

import { m } from "framer-motion";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * Fixed, behind-everything depth layer: a slow-drifting aurora mesh +
 * a static noise grain. Pure CSS/SVG — no canvas, no WebGL. Cheap on GPU.
 */
export function Background() {
  const reduced = useReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg"
    >
      {/* Aurora glow — top */}
      <m.div
        className="absolute -top-1/3 left-1/2 h-[70vh] w-[90vw] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(45,212,191,0.10), rgba(129,140,248,0.06) 40%, transparent 70%)",
        }}
        animate={
          reduced
            ? undefined
            : { scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Aurora glow — lower right, subtler */}
      <m.div
        className="absolute bottom-0 right-0 h-[50vh] w-[50vw] translate-x-1/4 translate-y-1/4 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(129,140,248,0.07), transparent 70%)",
        }}
        animate={reduced ? undefined : { scale: [1, 1.12, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Vignette to ground the edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, transparent 50%, rgba(0,0,0,0.4) 100%)",
        }}
      />
      {/* Noise grain */}
      <div className="noise-overlay absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  );
}
