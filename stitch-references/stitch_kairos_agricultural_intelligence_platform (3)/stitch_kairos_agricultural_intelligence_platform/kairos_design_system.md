---
name: "KAIROS — Agricultural Intelligence Platform"
description: "A crisp, trustworthy SaaS and marketplace design system blending editorial clarity with modern agricultural warmth."
---

## Overview

KAIROS is an intelligent agricultural marketplace connecting farmers with verified buyers, wholesalers, and retailers through market insights, crop price forecasting, and transparent transactions. The visual language pairs the structural discipline of modern SaaS platforms with the freshness of growing crops, warm sunlight, and harvest prosperity.

- **Brand Personality:** Fresh, Trustworthy, Energetic, Natural, Accessible, Intelligent, Reliable.
- **Target Audience:** Farmers (including first-time digital users), agricultural buyers, wholesalers, retailers, and platform administrators.
- **Design Style:** Bright Botanical SaaS — warm cream canvas (`#FFFDF5`), clean white data surfaces (`#FFFFFF`), deep botanical green (`#285C35`) and fresh leaf green (`#4F9D45`) for brand identity, paired with sunflower yellow (`#F5C542`), harvest orange (`#E99A35`), and fresh sky blue (`#76BCE5`) accents.
- **Do's and Don'ts:**
  - **Do** use warm cream (`#FFFDF5`) for page backgrounds and clean white (`#FFFFFF`) for cards, tables, and dashboard surfaces.
  - **Do** use deep botanical green (`#285C35`) and fresh leaf green (`#4F9D45`) for primary brand anchors and navigation highlights.
  - **Do** use sunflower yellow (`#F5C542`) and harvest orange (`#E99A35`) for key highlights, selling windows, and primary harvest CTAs.
  - **Do** use soft natural green (`#F0F7E9`) and pale harvest yellow (`#FFF7DD`) strategically to distinguish sections.
  - **Do** honor `prefers-reduced-motion: reduce` on all animations.
  - **Don't** turn the entire website green or yellow; preserve generous white space and neutral breathing room.
  - **Don't** use glassmorphism (`backdrop-blur`), neon glows, or generic purple-blue gradients.
  - **Don't** use emoji icons; use minimal outline Lucide icons (`stroke-width="1.8"`).

## Colors

A bright, agriculture-inspired palette balancing fresh leaf and botanical greens with warm cream surfaces, sunflower yellow, harvest orange, sky blue, and earth terracotta accents.

```yaml
colors:
  primary: "#285C35"
  on-primary: "#FFFFFF"
  primary-deep: "#1E4628"
  on-primary-deep: "#FFFFFF"
  leaf-green: "#4F9D45"
  on-leaf-green: "#0F2612"
  harvest-green: "#78B947"
  on-harvest-green: "#13260B"
  secondary: "#F5C542"
  on-secondary: "#243B2A"
  harvest-orange: "#E99A35"
  on-harvest-orange: "#243B2A"
  sky-blue: "#76BCE5"
  on-sky-blue: "#142B3B"
  earth-brown: "#C9794B"
  on-earth-brown: "#1F120A"
  soft-gold: "#FFF7DD"
  on-soft-gold: "#243B2A"
  background: "#FFFDF5"
  on-background: "#243B2A"
  surface: "#FFFFFF"
  on-surface: "#243B2A"
  soft-green: "#F0F7E9"
  on-soft-green: "#243B2A"
  muted-surface: "#F4F6EE"
  on-muted-surface: "#243B2A"
  text-secondary: "#536153"
  text-muted: "#849084"
  border-subtle: "#E2EAE0"
  success: "#285C35"
  on-success: "#FFFFFF"
  warning: "#E99A35"
  on-warning: "#243B2A"
  danger: "#C9794B"
  on-danger: "#1F120A"
  info: "#76BCE5"
  on-info: "#142B3B"
```

## Typography

KAIROS pairs **Bricolage Grotesque** for expressive, memorable headings and prominent market figures with **DM Sans** for clean, highly legible body copy, navigation, buttons, and tabular statistics.

Icons: Lucide Icons (`stroke-width="1.8"`).

```yaml
typography:
  headline-hero:
    fontFamily: "Bricolage Grotesque"
    fontSize: 56px
    fontWeight: 800
    lineHeight: 62px
    letterSpacing: -1.4px
  headline-hero-mobile:
    fontFamily: "Bricolage Grotesque"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.7px
  headline-page:
    fontFamily: "Bricolage Grotesque"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.6px
  headline-page-mobile:
    fontFamily: "Bricolage Grotesque"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-section:
    fontFamily: "Bricolage Grotesque"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-card:
    fontFamily: "Bricolage Grotesque"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 25px
    letterSpacing: -0.2px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "DM Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

A strict **8-point spacing scale** governs all padding, gaps, and section rhythm. Public pages use a centered `1280px` max-width container with `64px` horizontal padding on desktop, `32px` on tablet, and `18px` on mobile, with `88px` vertical section spacing (`56px` on mobile). Role-based dashboards use a fixed `250px` left sidebar paired with a fluid main workspace (`#FFFDF5`) and `24px` card padding.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  card: 24px
  lg: 32px
  xl: 48px
  section-mobile: 56px
  page-desktop: 64px
  section-desktop: 88px
```

## Elevation & Depth

Hierarchy is established primarily through **surface contrast** (`#FFFFFF` cards on `#FFFDF5` canvas) and **crisp 1px neutral borders** (`#E2EAE0`). Shadows are subtle and reserved for sticky navigation, hover elevation, and focal overlay panels. Glassmorphism is prohibited.

## Shapes

Corners are clean and restrained: `6px` for form controls, `10px` to `14px` for cards and panels, and `999px` for status/filter pills.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  lg: 14px
  pill: 999px
```

## Motion & Micro-interaction

Motion communicates life, clarity, and responsiveness without distraction. Hero elements enter smoothly on load, sections reveal cleanly on scroll, market tickers glide continuously (pausing on hover), SVG price charts draw their lines on appearance, dashboard metrics count up subtly, and buttons provide crisp hover and press (`scale(0.98)`) feedback. All animations honor `prefers-reduced-motion: reduce`.

```yaml
motion:
  interactive:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  panel-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  scroll-reveal:
    duration: 550ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  chart-draw:
    duration: 900ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Clear, grounded, respectful, and practical. Speaks plainly to both rural farmers and commercial buyers without tech jargon or hype.
- **Capitalisation:** Sentence case for headings, form labels, and table headers (`Active crop listings`, `Market price overview`).
- **Terminology:** Use `Quintal (qtl)` and `₹` (INR) for Indian agricultural pricing; use `Mandi` for local wholesale markets; use `Verified Buyer` and `FPO` consistently.
- **Action Labels:** Verb-first, outcome-oriented labels (`Explore Marketplace`, `List Your Crop`, `Review Request`, `Compare Mandis`).
- **Demo Data Disclosure:** Any illustrative crop prices or market forecasts must be clearly labeled `Illustrative demo data`.
- **Numbers & Dates:** Format currency as `₹2,450 / qtl`, percentages with explicit sign (`+4.2%`, `-1.8%`), and dates as `09 Dec 2026`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
