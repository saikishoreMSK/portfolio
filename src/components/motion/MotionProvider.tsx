"use client";

import { MotionConfig, LazyMotion, domMax } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Global motion governor + lazy feature loading.
 *
 * - `LazyMotion` with `domMax` ships only the tiny `m` renderer on first
 *   load and streams the animation/gesture/layout features in a separate
 *   chunk after hydration — cutting first-load JS. `strict` guarantees no
 *   component accidentally imports the full `motion` engine.
 * - `MotionConfig reducedMotion="user"` makes every animation honor the OS
 *   prefers-reduced-motion setting without per-component checks.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
