---
name: "KAIROS — Agricultural Intelligence Platform"
description: "A premium agricultural platform combining editorial photography, a botanical palette, and a floating glass navigation system."
---

## Overview

KAIROS is an intelligent agricultural marketplace connecting farmers with verified buyers, wholesalers, and retailers through market insights, crop price forecasting, and transparent transactions. The visual language pairs the structural discipline of modern SaaS platforms with the freshness of growing crops, warm sunlight, and harvest prosperity.

- **Brand Personality:** Fresh, Trustworthy, Energetic, Natural, Accessible, Intelligent, Reliable.
- **Target Audience:** Farmers (including first-time digital users), agricultural buyers, wholesalers, retailers, and platform administrators.
- **Design Style:** Premium Bright Botanical — warm cream canvas (`#FFFDF5`), clean white data surfaces (`#FFFFFF`), deep botanical green (`#285C35`) and fresh leaf green (`#4F9D45`) for brand identity, paired with sunflower yellow (`#F5C542`), harvest orange (`#E99A35`), fresh sky blue (`#76BCE5`), and page-appropriate agricultural photography.
- **Do's and Don'ts:**
  - **Do** use warm cream (`#FFFDF5`) for page backgrounds and clean white (`#FFFFFF`) for cards, tables, and dashboard surfaces.
  - **Do** use deep botanical green (`#285C35`) and fresh leaf green (`#4F9D45`) for primary brand anchors and navigation highlights.
  - **Do** use sunflower yellow (`#F5C542`) and harvest orange (`#E99A35`) for key highlights, selling windows, and primary harvest CTAs.
  - **Do** use soft natural green (`#F0F7E9`) and pale harvest yellow (`#FFF7DD`) strategically to distinguish sections.
  - **Do** honor `prefers-reduced-motion: reduce` on all animations.
  - **Don't** turn the entire website green or yellow; preserve generous white space and neutral breathing room.
  - **Do** use the shared translucent, blurred, rounded horizontal top navigation; keep all role navigation out of permanent left-side rails.
  - **Don't** use neon glows, generic purple-blue gradients, or decorative motion that competes with data.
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

KAIROS uses **Cormorant Garamond Italic** for public hero headlines, **Bricolage Grotesque** for section and card headings, and **DM Sans** for body text, navigation, forms, and tabular data. **Playfair Display Italic** is reserved for selective editorial emphasis; **Caveat** is limited to occasional decorative annotations and never used for functional data.

Icons: Lucide Icons (`stroke-width="1.8"`).

```yaml
typography:
  headline-hero:
    fontFamily: "Cormorant Garamond"
    fontStyle: italic
    fontSize: 64px
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: -1.6px
  headline-hero-mobile:
    fontFamily: "Cormorant Garamond"
    fontStyle: italic
    fontSize: 40px
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: -0.8px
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

A strict **8-point spacing scale** governs all padding, gaps, and section rhythm. Public pages use a centered `1280px` max-width container with `64px` horizontal padding on desktop, `32px` on tablet, and `18px` on mobile, with `88px` vertical section spacing (`56px` on mobile). Role-based workspaces use the full content width beneath the floating horizontal glass navigation; do not retain a permanent left sidebar. Keep dashboard data areas readable and use `24px` card padding where appropriate.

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

Hierarchy is established primarily through **surface contrast** (`#FFFFFF` cards on `#FFFDF5` canvas) and **crisp 1px neutral borders** (`#E2EAE0`). Use restrained shadows for the floating navigation, hover elevation, and focal overlay panels. Glass treatment is reserved for the required horizontal navigation and selected overlays.

## Shapes

Corners are clean and restrained: `6px` for form controls, `10px` to `14px` for cards and panels, and `999px` for status/filter pills.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  lg: 14px
  pill: 999px
```

## Navigation

- Every screen uses horizontal navigation at the top; never leave a permanent vertical sidebar.
- Use a floating rounded capsule with translucent warm-cream fill, visible backdrop blur, fine light border, and restrained shadow.
- Keep the KAIROS mark, screen-appropriate links, active state, and existing account/context actions in a clear horizontal hierarchy.
- Farmer, buyer, and admin links remain role-specific and preserve their existing destinations.
- At tablet and mobile widths, allow horizontal link scrolling or a compact menu without hiding essential destinations or causing page overflow.
- Preserve existing navigation labels and destinations in each source screen.

## Photography

- Use the verified Unsplash photography added to the isolated redesign copy for fields, grain, spices, and market produce.
- Use large background photography for public heroes and selected farmer/buyer context sections.
- Apply controlled warm/green overlays to maintain text contrast.
- Crop and marketplace cards use controlled crop/cover ratios and meaningful alt text.
- Avoid decorative photography behind dense administrative tables and charts.

## Motion & Micro-interaction

Motion communicates life, clarity, and responsiveness without distraction. Use subtle hero entrances, staggered scroll reveals, gentle image masks, chart and statistic entrances where present, and crisp hover/press feedback (`scale(0.98)`). Do not imply live updates or animate values as if they were connected data. All animations honor `prefers-reduced-motion: reduce`.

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

## Shared Redesign Assets

- `kairos-redesign.css` provides the copied screens' shared palette, typography, navigation, responsive rules, and reduced-motion styles.
- `kairos-redesign.js` applies the shared top-navigation treatment and scroll reveals without replacing screen-specific content or workflows.
- Each screen keeps its original page-specific sections, labels, fields, tables, and content.
