"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * Cycles through phrases with a clip-masked vertical swap.
 * Pauses under reduced motion by simply not advancing the transform
 * (Framer collapses the y-transform; text still swaps legibly).
 */
export function RotatingText({
  phrases,
  interval = 2600,
  className,
}: {
  phrases: readonly string[];
  interval?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    // Respect WCAG 2.2.2 — don't auto-advance moving text for users who
    // asked to reduce motion; show a single, stable role instead.
    if (reduced) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % phrases.length),
      interval
    );
    return () => clearInterval(id);
  }, [phrases.length, interval, reduced]);

  return (
    <span className={`relative inline-flex overflow-hidden align-bottom ${className ?? ""}`}>
      {/* Reserve width against the longest phrase to avoid layout shift */}
      <span className="invisible" aria-hidden>
        {phrases.reduce((a, b) => (a.length >= b.length ? a : b))}
      </span>
      <AnimatePresence mode="wait">
        <m.span
          key={index}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="absolute inset-0 text-accent-gradient"
        >
          {phrases[index]}
        </m.span>
      </AnimatePresence>
    </span>
  );
}
