"use client";

import Image from "next/image";
import { m } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/projects";
import { Parallax } from "@/components/motion/Parallax";
import { revealVariants, viewportOnce, staggerContainer, staggerItem } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Editorial case-study row. Alternates media/content sides on desktop.
 * The "media" is an elegant abstract plate tinted with the project's accent
 * (no screenshots supplied) — a tasteful product-shot stand-in.
 */
export function ProjectRow({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;

  return (
    <m.article
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
      style={{ ["--proj-accent" as string]: project.accent }}
      className="grid items-center gap-8 md:grid-cols-2 md:gap-14"
    >
      {/* Media plate */}
      <m.div
        variants={revealVariants}
        className={cn("order-1", flip ? "md:order-2" : "md:order-1")}
      >
        <Parallax offset={40}>
          <div className="card-lift group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-bg-elevated">
            {project.image ? (
              <>
                {/* Screenshot */}
                <Image
                  src={project.image}
                  alt={`${project.title} — screenshot`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {/* subtle accent tint + inner hairline to tie into the theme */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(120% 120% at 20% 0%, ${project.accent}22, transparent 55%)`,
                  }}
                />
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
              </>
            ) : (
              <>
                {/* Abstract plate fallback (no screenshot supplied) */}
                <div
                  className="absolute inset-0 opacity-40 transition-opacity duration-500 group-hover:opacity-60"
                  style={{
                    background: `radial-gradient(120% 120% at 20% 0%, ${project.accent}33, transparent 55%)`,
                  }}
                />
                <div
                  className="absolute inset-0 opacity-[0.15]"
                  style={{
                    backgroundImage:
                      "linear-gradient(var(--color-border-strong) 1px, transparent 1px), linear-gradient(90deg, var(--color-border-strong) 1px, transparent 1px)",
                    backgroundSize: "44px 44px",
                  }}
                />
                <div className="relative flex h-full flex-col p-6">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                  </div>
                  <div className="mt-auto">
                    <span
                      className="block font-mono text-[5rem] font-bold leading-none tracking-tighter opacity-90"
                      style={{ color: project.accent }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-2 block text-lg font-medium text-fg">
                      {project.title}
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </Parallax>
      </m.div>

      {/* Content */}
      <div className={cn("order-2 flex flex-col", flip ? "md:order-1" : "md:order-2")}>
        <m.div variants={staggerItem} className="flex items-center gap-3">
          <span className="label-mono" style={{ color: project.accent }}>
            {project.role}
          </span>
          <span className="text-fg-faint">·</span>
          <span className="label-mono">{project.year}</span>
        </m.div>

        <m.h3
          variants={staggerItem}
          className="mt-4 text-3xl font-semibold tracking-tight text-fg sm:text-4xl"
        >
          {project.title}
        </m.h3>

        <m.p variants={staggerItem} className="mt-3 text-lede text-fg-muted">
          {project.tagline}
        </m.p>

        <m.p
          variants={staggerItem}
          className="mt-5 text-[0.975rem] leading-relaxed text-fg-muted [text-wrap:pretty]"
        >
          {project.solution}
        </m.p>

        {/* Results */}
        <m.ul variants={staggerItem} className="mt-6 grid gap-2 sm:grid-cols-2">
          {project.results.map((r) => (
            <li key={r} className="flex items-start gap-2 text-sm text-fg-muted">
              <span
                className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full"
                style={{ background: project.accent }}
              />
              {r}
            </li>
          ))}
        </m.ul>

        {/* Stack */}
        <m.ul variants={staggerItem} className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-bg-elevated/50 px-3 py-1 text-xs text-fg-muted"
            >
              {tech}
            </li>
          ))}
        </m.ul>

        {/* Links */}
        {(project.links.live || project.links.github) && (
          <m.div variants={staggerItem} className="mt-7 flex flex-wrap gap-4">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline group inline-flex items-center gap-1.5 text-sm font-medium text-fg"
              >
                Visit live
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline group inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
              >
                <Github className="h-4 w-4" />
                Source
              </a>
            )}
          </m.div>
        )}
      </div>
    </m.article>
  );
}
