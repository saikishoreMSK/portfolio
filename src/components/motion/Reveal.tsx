"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { revealVariants, viewportOnce } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "span";
};

/** Standard scroll-triggered entrance (fade + slide + de-blur). */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const MotionTag = m[as];
  return (
    <MotionTag
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
