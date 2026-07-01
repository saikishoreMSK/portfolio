import type { Variants, Transition, SpringOptions } from "framer-motion";

/**
 * The motion contract (Phase 2). Every animation in the site references
 * these tokens so timing, easing, and feel stay consistent.
 */

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export const spring: Transition = {
  type: "spring",
  stiffness: 120,
  damping: 20,
  mass: 0.8,
};

/** Same physics as `spring`, typed for useSpring/useTransform consumers. */
export const springOptions: SpringOptions = {
  stiffness: 120,
  damping: 20,
  mass: 0.8,
};

export const springSoft: Transition = {
  type: "spring",
  stiffness: 90,
  damping: 18,
  mass: 1,
};

/** Standard reveal: fade + slide up + de-blur. */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASE_OUT_EXPO },
  },
};

/** Container that staggers its children on reveal. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

/** Child item for staggered groups. */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: EASE_OUT_EXPO },
  },
};

/** Per-word/line text reveal. */
export const textRevealItem: Variants = {
  hidden: { opacity: 0, y: "0.5em" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT_EXPO },
  },
};

/** Shared viewport config — fire once, a third into view. */
export const viewportOnce = { once: true, amount: 0.3 } as const;
