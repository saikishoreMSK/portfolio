"use client";

import { m, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { springOptions } from "@/lib/motion";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  className?: string;
  "aria-label"?: string;
  external?: boolean;
};

/**
 * Button/link with magnetic hover and a subtle press-scale.
 * Magnetism is disabled under reduced motion; the element stays fully
 * interactive and focusable either way.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  external,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, springOptions);
  const sy = useSpring(y, springOptions);

  function handleMove(e: MouseEvent) {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.35);
    y.set(relY * 0.35);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  const styles = cn(
    "group relative inline-flex items-center justify-center gap-2 overflow-visible rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 will-change-transform focus-visible:outline-offset-4",
    variant === "primary"
      ? "bg-fg text-bg hover:bg-white"
      : "border border-border-strong text-fg hover:border-fg-faint hover:bg-bg-subtle",
    className
  );

  const inner = (
    <m.span
      className="relative z-10 inline-flex items-center gap-2"
      whileTap={reduced ? undefined : { scale: 0.96 }}
    >
      {/* Soft accent glow — primary only, revealed on hover */}
      {variant === "primary" && (
        <span
          aria-hidden
          className="pointer-events-none absolute -inset-3 -z-10 rounded-full bg-accent/25 opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      {children}
    </m.span>
  );

  const motionProps = {
    ref,
    className: styles,
    style: { x: sx, y: sy },
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    ...rest,
  };

  if (href) {
    return (
      <m.a
        {...motionProps}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {inner}
      </m.a>
    );
  }

  return (
    <m.button {...motionProps} type="button" onClick={onClick}>
      {inner}
    </m.button>
  );
}
