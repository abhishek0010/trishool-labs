# Trishool Labs — trishoollabs.com

Single-page marketing site for **Trishool Labs** — a focused practice of applied AI research, production engineering, and enterprise integration.

## Stack

- **Astro 5** (single-page, near-zero JS)
- **Tailwind v4** (via `@tailwindcss/vite`)
- **Motion v12** (motion.dev)
- **Spectral** + **Schibsted Grotesk** + **JetBrains Mono** (Google Fonts)
- **Tally** for the contact form

## Develop

```bash
npm install
npm run dev    # → http://localhost:4321/
```

## Build

```bash
npm run build  # → ./dist/
npm run preview
```

## Project structure

```
src/
├── styles/global.css            tokens (OKLCH), fonts, hero entrance keyframes, reveal CSS
├── scripts/motion.ts            scroll-reveal IntersectionObserver, numeral count-up, hover glow
├── layouts/Layout.astro         <head>, fonts, motion script
├── components/
│   ├── Nav.astro                transparent over indigo hero, sticky
│   ├── TrishoolMark.astro       reusable circuit-trishool mark (full + favicon variants)
│   ├── HeroIllustration.astro   inline SVG mandala (lotus + yantra burst + mark)
│   └── sections/
│       ├── Hero.astro           indigo + mandala centerpiece
│       ├── Pillars.astro        cream + 01/02/03 editorial numerals
│       ├── Capabilities.astro   clay + 6-item editorial grid
│       ├── Approach.astro       cream + emphasized "three forces" paragraph
│       ├── Contact.astro        indigo + Tally form embed
│       └── Footer.astro         coal + saffron-dotted Research·Engineering·Integration strip
└── pages/index.astro            composes the page
```

## Brand tokens

Defined in `src/styles/global.css` via Tailwind v4 `@theme`. All colors in OKLCH (perceptually uniform), with neutrals tinted toward the saffron hue (50°) for subconscious cohesion.

| Token | OKLCH | Use |
|---|---|---|
| `--color-indigo` | `oklch(28% 0.105 264)` | Hero + contact section background |
| `--color-cream` | `oklch(93% 0.02 80)` | Pillars + approach background |
| `--color-clay` | `oklch(30% 0.065 35)` | Capabilities background |
| `--color-saffron` | `oklch(67% 0.16 50)` | Primary accent, CTAs, highlights |
| `--color-ink` | `oklch(20% 0.008 60)` | Text on cream |

## Deployment

Auto-deploys to **Cloudflare Pages** on every push to `main` via the GitHub integration. No workflow file needed — Cloudflare's build runner detects Astro and runs `npm run build` against `dist/`.

- Production: `trishoollabs.com` (custom domain managed in the Cloudflare Pages project)
- Preview: `https://trishool-labs.abhishekism0010.workers.dev` (Cloudflare-assigned subdomain)

## License

© 2026 Trishool Labs · All rights reserved.
