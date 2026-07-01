"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/motion";

type StaggerGroupProps = {
  children: ReactNode;
  className?: string;
};

/** Wraps a list whose children should reveal in sequence. */
export function StaggerGroup({ children, className }: StaggerGroupProps) {
  return (
    <m.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </m.div>
  );
}

/** A single staggered child. Use inside <StaggerGroup>. */
export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <m.div className={className} variants={staggerItem}>
      {children}
    </m.div>
  );
}
