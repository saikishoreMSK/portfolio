"use client";

import { m, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { useIsMobile } from "@/lib/hooks/useMediaQuery";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Total travel in px across the element's scroll range. */
  offset?: number;
};

/**
 * Soft parallax on transform only (GPU-composited). Disabled entirely
 * under prefers-reduced-motion.
 */
export function Parallax({ children, className, offset = 60 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  // Parallax on mobile scroll reads as jank and can misalign layout — skip it.
  const disabled = reduced || isMobile;

  return (
    <div ref={ref} className={className}>
      <m.div style={disabled ? undefined : { y }}>{children}</m.div>
    </div>
  );
}
