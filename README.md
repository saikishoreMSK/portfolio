# Saikishore Manthri — Portfolio

An editorial, motion-driven personal portfolio. Dark, typography-led, and
built to feel handcrafted — not templated.

Live narrative: **Hero → About → Philosophy → Selected Work → Experience →
Skills → Beyond Code → Education → Contact.**

## Stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (design tokens in `src/styles/globals.css`)
- **Framer Motion** (`LazyMotion` + `m` for a lean first-load bundle)
- **Geist** font · **Lucide** icons

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the build
npm run lint
```

> If a corporate proxy blocks the registry: `npm config set strict-ssl false`.

## Editing content

All copy is data-driven — no content is hardcoded in components:

| File | Contents |
|------|----------|
| `src/data/profile.ts` | Name, roles, bio, philosophy, stats, socials, closing CTA, **`SITE_URL`** |
| `src/data/projects.ts` | Projects (typed). Add one = append an object + set `order` |
| `src/data/experience.ts` | Work history |
| `src/data/skills.ts` | Skill clusters + education |
| `src/data/nav.ts` | Nav anchors |

**Adding a project:** append a `Project` object to `projects.ts`. Set
`featured: true` and an `order` to place it among the case-study rows, or
`featured: false` for the "Also built" list. The layout reads the array —
nothing else to touch.

## Before deploying to Vercel

1. Set your real domain in `SITE_URL` (`src/data/profile.ts`). Canonical URL,
   Open Graph tags, `sitemap.xml`, and JSON-LD all derive from it.
2. `public/profile.png` is the source portrait (served optimized via
   `next/image`) and the OG card source.

## Architecture

```
src/
├── app/            layout, page, sitemap, robots, manifest, opengraph-image
├── components/
│   ├── layout/     Navbar, Footer, ScrollProgress
│   ├── sections/   one component per narrative section
│   ├── motion/     Reveal · StaggerGroup · TextReveal · Parallax · MotionProvider
│   └── ui/         Section · MagneticButton · RotatingText · Background
├── data/           typed single source of truth
├── lib/            utils, motion contract, hooks
└── styles/         globals.css (design tokens)
```

## Accessibility & performance

- WCAG-AA contrast, semantic landmarks, single `h1`, full keyboard nav,
  visible focus rings, `role="dialog"` mobile menu with Escape + focus mgmt.
- `prefers-reduced-motion` honored globally (`MotionConfig reducedMotion`).
- Static prerender · lazy-loaded motion features · `content-visibility` on
  deep sections · GPU-only animations.
