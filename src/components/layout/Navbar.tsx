"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems } from "@/data/nav";
import { profile } from "@/data/profile";
import { useActiveSection } from "@/lib/hooks/useActiveSection";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(navItems.map((n) => n.id));
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    // hide on scroll down (past hero), reveal on scroll up
    setHidden(latest > prev && latest > 400 && !menuOpen);
  });

  // Lock body scroll, move focus into the menu, and wire Escape-to-close.
  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <m.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: hidden ? -100 : 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
      className="fixed inset-x-0 top-0 z-40"
    >
      <div
        className={cn(
          "mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4 transition-all duration-500 md:px-12",
          scrolled &&
            "mt-2 rounded-full border border-border bg-bg/60 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl md:max-w-[calc(1200px-3rem)]"
        )}
      >
        {/* Name mark */}
        <a
          href="#main"
          className="group flex items-center gap-2 text-sm font-medium tracking-tight"
          aria-label={`${profile.name} — home`}
        >
          <span className="inline-block h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)]" />
          <span className="text-fg">{profile.firstName}</span>
          <span className="text-fg-faint">Manthri</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm transition-colors duration-300",
                active === item.id
                  ? "text-fg"
                  : "text-fg-muted hover:text-fg"
              )}
            >
              {active === item.id && (
                <m.span
                  layoutId="nav-active"
                  className="absolute inset-0 -z-10 rounded-full bg-bg-subtle"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href={`mailto:${profile.email}`}
          className="hidden items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-white md:inline-flex"
        >
          Get in touch
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        {/* Mobile toggle */}
        <button
          ref={toggleRef}
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-fg md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <m.nav
            key="mobile-menu"
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-0 -z-10 flex flex-col justify-center gap-2 bg-bg/95 px-8 backdrop-blur-xl md:hidden"
            aria-label="Mobile navigation"
            role="dialog"
            aria-modal="true"
          >
            {navItems.map((item, i) => (
              <m.a
                key={item.id}
                ref={i === 0 ? firstLinkRef : undefined}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i + 0.1, ease: EASE_OUT_EXPO }}
                className="border-b border-border py-4 text-2xl font-medium text-fg"
              >
                <span className="label-mono mr-3 text-accent">
                  0{i + 1}
                </span>
                {item.label}
              </m.a>
            ))}
            <m.a
              href={`mailto:${profile.email}`}
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * navItems.length + 0.1 }}
              className="mt-6 inline-flex items-center gap-1.5 self-start rounded-full bg-fg px-6 py-3 text-base font-medium text-bg"
            >
              Get in touch <ArrowUpRight className="h-4 w-4" />
            </m.a>
          </m.nav>
        )}
      </AnimatePresence>
    </m.header>
  );
}
