# JG University — Landing Page (Redesign)

A reimagined landing experience inspired by [jguni.in](https://jguni.in), rebuilt with a modern editorial aesthetic, asymmetric layouts, and motion design.

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** (custom theme, keyframe animations)
- **framer-motion** (used sparingly via custom IntersectionObserver hook)
- **lucide-react** for icons

## Design language

- Editorial typography pairing — Instrument Serif display + Inter body + JetBrains Mono for labels
- Custom palette: ink navy, bone cream, saffron, coral, moss
- Animated marquees, on-scroll reveals, bento grids, glass nav
- All imagery is generated programmatically (SVG illustrations & gradients) — no external image assets required

## Sections

1. Sticky animated navbar with mobile drawer
2. Hero — display headline, kinetic stat band, brand marquee
3. About — sticky-column philosophy + leadership cards
4. Programs — tabbed bento (UG / PG / Doctoral / Certificates)
5. Strengths — four-pillar grid + campus features + partners marquee
6. Testimonials — featured card carousel with alumni list
7. CTA — application form with admissions info
8. Footer — massive wordmark, four-column sitemap

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm run start
```

## Notes

- The grid layouts collapse cleanly down to 360 px wide.
- Animations respect `prefers-reduced-motion` via CSS transitions (no JS-driven motion runs without user scroll).
- Type checked with `strict: true`.
