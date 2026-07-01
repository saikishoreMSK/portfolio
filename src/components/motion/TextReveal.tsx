"use client";

import { m } from "framer-motion";
import { staggerContainer, textRevealItem } from "@/lib/motion";
import { cn } from "@/lib/utils";

type TextRevealProps = {
  text: string;
  className?: string;
  /** Stagger delay before the first word. */
  delay?: number;
  once?: boolean;
};

/**
 * Word-by-word reveal for headings. Each word rides up behind a clip mask.
 * Reduced-motion users get an instant, accessible render (Framer respects
 * the OS setting, collapsing the transform).
 */
export function TextReveal({ text, className, delay = 0, once = true }: TextRevealProps) {
  const words = text.split(" ");

  return (
    <m.span
      className={cn("inline-flex flex-wrap", className)}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.5 }}
      transition={{ delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.05em]">
          <m.span
            className="inline-block"
            variants={textRevealItem}
            style={{ marginRight: "0.25em" }}
            aria-hidden
          >
            {word}
          </m.span>
        </span>
      ))}
    </m.span>
  );
}
