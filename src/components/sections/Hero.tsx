"use client";

import Image from "next/image";
import { m } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { EASE_OUT_EXPO, staggerContainer, staggerItem } from "@/lib/motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RotatingText } from "@/components/ui/RotatingText";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-24 text-center"
    >
      <m.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center"
      >
        {/* Profile — small, masked, framed. Never the focus. */}
        <m.div variants={staggerItem} className="mb-8">
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-accent/40 to-accent-bright/20 blur-md" />
            <div className="relative h-20 w-20 overflow-hidden rounded-full border border-border-strong">
              <Image
                src="/profile.png"
                alt={`Portrait of ${profile.name}`}
                fill
                sizes="80px"
                priority
                className="object-cover"
              />
            </div>
          </div>
        </m.div>

        {/* Availability pill */}
        <m.div variants={staggerItem}>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated/60 px-4 py-1.5 text-sm text-fg-muted backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.availability}
          </span>
        </m.div>

        {/* Name — the anchor h1 */}
        <m.h1
          variants={staggerItem}
          className="text-display mt-7 max-w-4xl text-balance"
        >
          {profile.name}
        </m.h1>

        {/* Rotating role line */}
        <m.p
          variants={staggerItem}
          className="mt-4 flex flex-wrap items-center justify-center gap-x-2 text-xl font-medium tracking-tight text-fg-muted sm:text-2xl md:text-3xl"
        >
          <span className="text-fg-faint">I&apos;m a</span>
          <RotatingText phrases={profile.roles} />
        </m.p>

        {/* Tagline */}
        <m.p
          variants={staggerItem}
          className="text-lede mt-8 max-w-xl text-fg-muted"
        >
          {profile.tagline}
        </m.p>

        {/* CTAs */}
        <m.div
          variants={staggerItem}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <MagneticButton href="#work" variant="primary">
            View selected work
          </MagneticButton>
          <MagneticButton
            href={`mailto:${profile.email}`}
            variant="ghost"
            aria-label="Email Saikishore"
          >
            Get in touch
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </m.div>
      </m.div>

      {/* Scroll cue */}
      <m.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8, ease: EASE_OUT_EXPO }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-fg-faint transition-colors hover:text-fg"
      >
        <m.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="label-mono text-[0.7rem]">Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </m.span>
      </m.a>
    </section>
  );
}
