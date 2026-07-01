"use client";

import { useEffect, useState } from "react";

/**
 * Single governor for motion. Components disable parallax / magnetic /
 * heavy transforms when this is true. (Framer Motion also respects the
 * OS setting, but this lets us branch logic too.)
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reduced;
}
