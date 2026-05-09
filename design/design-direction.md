# Trishool Labs — Design Direction (v3, locked)

## What this is

Brief for the /impeccable skill (and any future build agents). Captures the locked design intent for trishoollabs.com. Reference images live at:
- `/Users/abhishek/trishool-labs/superlocal-hero.png` — primary aesthetic reference
- `/Users/abhishek/trishool-labs/superlocal-fullpage.png` — full-page rhythm reference
- `/Users/abhishek/trishool-labs/logos/brand-sheet.html` — current brand identity (palette will be replaced per below)
- `/Users/abhishek/trishool-labs/logos/mark.svg` — the trishool mark (preserve geometry)

## The brand (preserved)

**Name:** Trishool Labs
**What they do:** AI consulting + engineering — three pillars: AI Research · AI Engineering · Enterprise Integration
**Trishool symbolism:** Lord Shiva's three-pronged trident. The "three" runs through everything: pillars, trident geometry, mark.
**Voice:** calm, technically deep, subtly philosophical. Avoids "AI transformation," "unleash," "cutting-edge." Embraces "ship," "real," "load-bearing."

## The aesthetic — superlocaldesign.com but rooted in Hindu material culture

**The principle:** Bold material colors carry the heritage; typography and layout stay restrained. The form is editorial-poster confidence; the substance is technical authority. The cultural DNA gets to *come alive* through material choices instead of being whispered through metaphor.

### Section-level color blocking (the biggest shift)

Each section is its own material world — like flipping pages in a printed magazine. Page rhythm comes from dramatic background changes between sections, not from spacing alone.

| Section | Background | Foreground | Accent |
|---|---|---|---|
| Hero | Deep cosmic indigo `#1a1f5c` | Cream `#f1ebdc` | Saffron `#e07523` |
| Pillars | Warm cream `#f1ebdc` | Deep ink `#1a1815` | Saffron |
| Capabilities | Dark clay/terracotta `#3d2418` | Cream | Saffron |
| Approach | Warm cream | Deep ink | Saffron |
| Contact | Deep cosmic indigo | Cream | Saffron |
| Footer | Near-black `#0e0c0a` | Cream | Saffron |

Saffron is the persistent accent across ALL sections — the unifying thread.

### Hero — iconic illustration as the entire message

**Model:** like superlocal's flower-sun-eye, but Trishool-coded.

A massive (600–800px) custom hero illustration centered. Composed of:
- **Outer ring:** stylized lotus petals (8–12 petals in cream)
- **Mid layer:** radial yantra-burst (saffron spikes radiating from center) — channels superlocal's sunburst, ours is a *yantra*
- **Center:** the trishool circuit mark sits at the bindu point, scaled and integrated as the central axis (3 prongs reaching upward from the burst's center)
- **Optional inner ring:** dark clay-colored ring framing the burst
- **Signature stem:** thin cream line dropping from below center — a vertical anchor

The headline ("Research-grade AI for industry that has to ship.") and CTAs sit BELOW the illustration, smaller, restrained. The illustration carries the weight.

Background may include subtle blurred light streaks (atmospheric, not loud) but the dominant gesture is the illustration on the indigo field.

### Typography

- **Logo wordmark:** humanist serif, lowercase "trishool labs" (echoes superlocal's "superlocal"). Suggested: Playfair Display, Newsreader, or IBM Plex Serif at modest size.
- **Section headlines:** restrained Sora/Geist 48–64px. NOT decorative-massive (we're not superlocal — we're heritage-tech).
- **Body:** Inter 16–18px, generous line-height
- **Eyebrows / metadata:** Geist Mono 11–12px, uppercase, letter-spacing 0.2em — saffron accent

The contrast: serif logo (heritage) + geometric body (engineering). The two halves of Trishool Labs.

### One editorial-massive moment

Per section, give one typographic moment that's intentional and confident — e.g., the pillars section opens with "01 / 02 / 03" set as huge cream numerals on cream/clay backgrounds, restrained enough to be elegant but big enough to be the visual hook of that section.

### Decorative recurrence

The yantra-burst from the hero recurs as a smaller motif throughout — section dividers, footer, mobile nav corner. Like superlocal's flower icon being both hero AND wayfinding pattern.

## Page structure (5 sections + nav + footer)

1. **Nav** — sticky top, transparent over hero, solid over cream sections. Logo (serif) left · 3 anchor links (mono) center-right · "Talk to us" CTA right
2. **Hero** (indigo) — mark-as-illustration, headline, two CTAs
3. **Pillars** (cream) — three-pillar layout. Each pillar gets its own column with: massive cream-on-cream numeral, geometric icon, name, description
4. **Capabilities** (clay/terracotta) — 6 items. Editorial list or 2x3 grid. Cream type on clay background. Should feel like a printed catalog
5. **Approach** (cream) — single-column flowing text, max-width 720px. The "three forces converge" line gets visual emphasis
6. **Contact** (indigo) — mock heading + Tally form embed (form ID `68A2b5`)
7. **Footer** (near-black) — small logo, contact, copyright + saffron RESEARCH · ENGINEERING · INTEGRATION strip

## Motion / animation language (when Motion AI Kit is set up)

- Hero illustration: subtle continuous slow rotation on the yantra-burst layer (15s cycle, almost imperceptible)
- On scroll: lotus petals fade-up + scale-up sequentially as hero enters
- Section transitions: as the user scrolls into a new section, accent saffron ribbon animates in from edge (very brief, very subtle)
- Pillars numerals: count up from 0 → 01, 0 → 02, 0 → 03 when section enters viewport
- Hover on CTA: gentle saffron glow, no movement
- Default: NO loud motion. Restrained, premium. Animation supports the calm voice, never competes with it.

## Tech stack

- **Astro** (single-page, near-zero JS)
- **Tailwind v4** for styling, with brand tokens in CSS custom properties
- **Motion** (motion.dev) for animation primitives
- **Sora** + **Inter** + **Newsreader** (or Playfair Display) + **JetBrains Mono** via Google Fonts
- **Tally** embed for the contact form

## Tokens (CSS custom properties, root)

```css
:root {
  --indigo: #1a1f5c;
  --indigo-deep: #131739;
  --cream: #f1ebdc;
  --cream-warm: #ebe5d6;
  --clay: #3d2418;
  --clay-rich: #4a2d1e;
  --saffron: #e07523;
  --saffron-soft: #f59651;
  --ink: #1a1815;
  --bone: #fafafa;
  --black: #0e0c0a;

  --font-serif: 'Newsreader', 'Playfair Display', Georgia, serif;
  --font-display: 'Sora', 'Geist', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', 'Geist Mono', ui-monospace, monospace;

  --space-1: 8px;
  --space-2: 16px;
  --space-3: 24px;
  --space-4: 32px;
  --space-5: 48px;
  --space-6: 64px;
  --space-7: 96px;
  --space-8: 128px;
  --space-9: 160px;

  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
}
```

## What to preserve from prior work

- **The trishool mark geometry** (mark.svg) — the circuit-trident with three input nodes converging into a bindu. Use it as the *center* of the new hero illustration. Don't redesign it.
- **The copy** (sections.md) — voice and content are locked. Refine in place.
- **The narrative architecture** (5 sections) — locked.

## What to discard

- The "Refined Dark" palette (cocoa + brass). Replaced.
- The continuous-dark-surface approach. Replaced with section blocking.
- The multi-card pillar layout. Replaced with editorial column treatment.
- The Pencil mockup as source of truth. Use it for reference but build fresh.

## Tally form

Form ID: `68A2b5`
Embed code shape (replace with actual snippet from user's Tally dashboard):
```html
<iframe data-tally-src="https://tally.so/embed/68A2b5?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1" loading="lazy" width="100%" height="500" frameborder="0" title="Trishool Labs Contact"></iframe>
<script async src="https://tally.so/widgets/embed.js"></script>
```

Style the iframe parent so the form sits inside a cream card on the indigo contact section. Saffron submit button styling override via `?...&themeColor=e07523` if Tally supports.

## Build target

`/Users/abhishek/trishool-labs/website/` — full Astro + Tailwind project, runnable locally with `npm run dev`.
