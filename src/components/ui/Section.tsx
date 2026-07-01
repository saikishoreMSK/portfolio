import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  index: string; // e.g. "01"
  label: string; // e.g. "Selected Work"
  title?: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * Editorial section shell: mono eyebrow (index — label), optional heading
 * and intro, then content. Keeps rhythm and typography consistent site-wide.
 */
export function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24 py-20 sm:py-28 md:py-40", className)}
      aria-labelledby={`${id}-heading`}
    >
      <div className="container-page">
        {/* Sections without a visible title still get a heading for the
            screen-reader document outline. */}
        {!title && (
          <h2 id={`${id}-heading`} className="sr-only">
            {label}
          </h2>
        )}

        <Reveal>
          <div className="flex items-center gap-3">
            <span className="label-mono text-accent">{index}</span>
            <span className="h-px w-8 bg-border-strong" />
            <span className="label-mono">{label}</span>
          </div>
        </Reveal>

        {title && (
          <Reveal delay={0.05}>
            <h2 id={`${id}-heading`} className="text-heading mt-6 max-w-3xl text-balance">
              {title}
            </h2>
          </Reveal>
        )}

        {intro && (
          <Reveal delay={0.1}>
            <p className="text-lede mt-6 max-w-2xl text-fg-muted">{intro}</p>
          </Reveal>
        )}

        <div className={cn(title || intro ? "mt-14 md:mt-20" : "mt-10")}>
          {children}
        </div>
      </div>
    </section>
  );
}
