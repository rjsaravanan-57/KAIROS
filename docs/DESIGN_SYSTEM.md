# KAIROS Design System

## 1. Source

This document is derived from `kairos_design_system.md` and the 72 Stitch HTML exports. It preserves the established KAIROS visual direction; it does not introduce a replacement theme.

## 2. Brand Palette

| Token | Hex | Usage |
|---|---|---|
| `primary` | `#285C35` | Primary brand anchor, headings, navigation emphasis |
| `primary-deep` | `#1E4628` | Primary hover/deep hierarchy |
| `leaf-green` | `#4F9D45` | Leaf green, success-adjacent emphasis |
| `harvest-green` | `#78B947` | Positive harvest accent |
| `secondary` | `#F5C542` | Sunflower yellow, highlights |
| `harvest-orange` | `#E99A35` | Warning and CTA accent |
| `sky-blue` | `#76BCE5` | Information and market data accent |
| `earth-brown` | `#C9794B` | Terracotta, danger-adjacent semantics |
| `background` | `#FFFDF5` | Warm cream page canvas |
| `surface` | `#FFFFFF` | Cards, tables, inputs |
| `soft-green` | `#F0F7E9` | Soft agricultural sections |
| `soft-gold` | `#FFF7DD` | Pale harvest sections |
| `muted-surface` | `#F4F6EE` | Muted surfaces |
| `text-primary` | `#243B2A` | Primary text |
| `text-secondary` | `#536153` | Body copy |
| `text-muted` | `#849084` | Supporting text |
| `border-subtle` | `#E2EAE0` | Cards and controls |

Additional semantic mappings:

- Success: primary/deep botanical green.
- Warning: harvest orange.
- Danger: earth terracotta.
- Information: fresh sky blue.

Do not turn entire surfaces green or yellow. Preserve neutral white and cream breathing room.

## 3. Typography

### Font families

- **Headings and prominent figures:** Bricolage Grotesque.
- **Body, labels, navigation, and data:** DM Sans.
- **Editorial emphasis:** Cormorant Garamond Italic, used sparingly in public hero copy.
- **Icons:** Lucide outline, `stroke-width="1.8"`.

### Type scale

| Style | Desktop | Mobile |
|---|---:|---:|
| Hero | 56px/62px, 800 | 32px/38px, 800 |
| Page headline | 34px/42px, 700 | 28px/34px, 700 |
| Section heading | 26px/34px, 700 | same responsive scale |
| Card heading | 18px/25px, 600 | — |
| Body medium | 15px/24px, 400 | — |
| Body small | 13px/20px, 400 | — |
| Label large | 14px/20px, 600 | — |
| Label small | 12px/16px, 600 | — |

Use sentence case for headings, labels, table headers, and action text.

Use expressive emphasis with italics and yellow underline where present in Stitch, but do not add unrelated display scripts.

## 4. Spacing

Use an 8-point scale:

- 4px: xs
- 8px: sm
- 16px: md
- 24px: card
- 32px: lg
- 48px: xl
- 56px: mobile section
- 64px: desktop page gutters
- 88px: desktop section

Public desktop container: 1280px with 64px page padding.

Dashboard content: 24px card padding beneath the shared horizontal role navigation.

## 5. Border Radii

- 6px: inputs and compact controls.
- 10px: default cards and panels.
- 14px: large cards and large panels.
- 999px: pills, badges, status labels, floating navbar.

## 6. Shadows and Elevation

Prefer surface contrast and 1px neutral borders over heavy shadows.

- Cards: usually no shadow or very subtle.
- Sticky navigation: restrained directional shadow.
- Hover: subtle lift or border/color emphasis.
- Modals and drawers: stronger but restrained shadow.
- Public floating navbar: subtle liquid-glass island effect.

Do not introduce neon glow or general-purpose glassmorphism. Glass treatment is limited to the public dynamic island and should remain restrained in role dashboards.

## 7. Buttons

### Primary

- Deep botanical green background.
- White text.
- 10px or pill radius depending on context.
- Deep botanical hover.
- `scale(0.98)` press feedback.
- 150ms interactive transition.

### Secondary

- White or cream surface.
- Subtle border.
- Primary or secondary text.
- Soft-gold or soft-green hover.

### Tertiary

- Text or surface-transparent style.
- Visible hover feedback.
- Use for low-priority public and toolbar actions.

### Icon buttons

- 40px square/circle or restrained 10px radius.
- Lucide icon.
- Accessible name required.

## 8. Cards

- White or warm cream surface.
- 10px-14px radius.
- 1px `border-subtle`.
- 24px internal padding in dashboards.
- Optional top/side accent for KPI cards.
- Preserve 12-16px internal gaps.
- Use light green or pale gold highlights rather than gradients for large decorative surfaces.

Avoid excessive nested cards.

## 9. Form Controls

- 6px radius.
- White or warm-cream background.
- 1px neutral border.
- Primary border and subtle ring on focus.
- Muted placeholder text.
- 40px compact height or 48px prominent authentication height.
- Inline Lucide leading icon where useful.
- Field-level text below the control.
- Red/terracotta semantics only for genuine errors.

Forms should support labels, help text, validation, disabled state, loading submission, and keyboard focus.

## 10. Badges and Status

- Pill shape.
- 12px label text.
- Soft natural-green success, pale yellow pending, terracotta danger, sky-blue information.
- Numeric badges remain compact and legible.
- Status copy should use complete words rather than color alone.

## 11. Tables

- White surfaces.
- Subtle horizontal rules or border-separated rows.
- 13-15px body text.
- Sentence-case headers.
- Compact action menus.
- Hover row highlight.
- Empty, loading, and no-results states.
- Selectable and interactive variants only where appropriate.

## 12. Navigation

### Public navigation

- Floating, horizontal glassmorphism navbar.
- Warm white translucent surface with restrained backdrop blur and shadow.
- Rounded pill, approximately 68px high on desktop.
- Brand on the left, horizontally scrollable links, and account action on the right.
- Keep the same horizontal navigation on narrow screens; do not introduce a permanent left sidebar.

### Role navigation

- Floating horizontal glass navbar shared by farmer, buyer, and admin workspaces.
- Soft-green active state and text-secondary inactive state.
- Horizontal overflow on narrow screens; no fixed or permanent left sidebar.
- Page title and account actions appear in a separate, compact workspace header beneath navigation.

## 13. Dashboard Layout

- Canvas: warm cream.
- Navigation: floating horizontal glass treatment.
- Page header: surface with restrained translucent treatment.
- Main content: fluid within 1280px.
- 24px/32px gutters.
- KPI grid: 1 column mobile, 2 tablet, 4 desktop where appropriate.
- Table/card sections divide with 24-32px gaps.
- Agricultural photography may frame public and authentication pages; keep workspace data primary.
- Keep disconnected routes clearly identified as foundations; never invent live data or backend behavior.

## 14. Responsive Breakpoints

Use Tailwind-compatible breakpoints:

- Mobile: below 640px.
- Small: 640px.
- Tablet: 768px.
- Desktop: 1024px.
- Large: 1280px.
- Public container: 1280px max, then 64px horizontal section padding at large desktop.

Dashboard mobile behavior:

- Keep the horizontal navigation visible and horizontally scrollable.
- Collapse optional account labels in the page header.
- Stack metrics and tables.
- Replace wide tables with horizontal overflow or list cards only when usability improves.

## 15. Photography

- Premium Indian agricultural and mandi photography.
- Large background image for public hero where appropriate.
- Soft wash gradients over photography.
- Crop and marketplace cards use controlled crop/cover ratios.
- Low-opacity fixed dashboard backgrounds only; never harm text contrast.
- Lazy-load below-fold images.
- Use meaningful alt text.

Original Stitch exports used Googleusercontent image references that returned authorization errors. The isolated redesign copy replaces those with verified Unsplash photography for fields, grain, spices, and produce.

Keep image alternatives accurate to the visible photo and preserve lazy loading below the fold.

## 16. Motion

- Interactive: 150ms, cubic-bezier(0.2, 0, 0, 1).
- Panel enter: 280ms.
- Scroll reveal: 550ms.
- Chart draw: 900ms.
- Button press: scale(0.98).
- Hero: restrained fade/slide and optional subtle depth.
- Ticker: continuous and pauses on hover.
- Charts: reveal/line-draw.

Always implement `prefers-reduced-motion: reduce`.

Do not animate layout continuously, add gratuitous parallax, or use motion that obscures state or data.

## 17. Content and Localization

- Tone: clear, grounded, practical, respectful.
- Use sentence case.
- Indian agricultural conventions:
  - Quintal: `qtl`
  - Currency: `₹`
  - Example: `₹2,450 / qtl`
  - Example: `+4.2%`
  - Date: `09 Dec 2026`
- Use `Mandi`, `Verified Buyer`, and `FPO` consistently.
- Action labels are verb-first: `Explore Marketplace`, `List Your Crop`, `Review Request`, `Compare Mandis`.
- Mark demonstration data with `Illustrative demo data`.
