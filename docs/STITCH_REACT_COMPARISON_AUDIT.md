# Stitch-to-React Comparison Audit

**Audit date:** 2026-12-10

**Scope:** Source-based comparison of the original Stitch HTML exports and the current React application.

**Browser verification status:** Not performed. No browser pages were shared with the assistant. This report does not claim that source structure was visually verified in a running browser.

## 1. Audit Counts

| Item | Count |
|---|---:|
| Original Stitch screen directories | 72 |
| Original Stitch `code.html` exports inspected | 72 |
| React explicit `path` route entries | 88 |
| React index route entries | 1 |
| Total React route entries inspected, including index and wildcard routes | 89 |
| Matching screens (`MATCHES`) | 0 |
| Partial implementations (`PARTIALLY IMPLEMENTED`) | 2 |
| Placeholder implementations (`PLACEHOLDER`) | 69 |
| Missing implementations (`MISSING`) | 0 |
| Route mismatches (`ROUTE MISMATCH`) | 1 |

The 72 original screens are therefore accounted for, but only two are partially represented and none accurately reproduces the Stitch source.

## 2. Implementation Status Definitions

- **MATCHES** - A dedicated React screen reproduces the Stitch structure, content, spacing, assets, navigation and major interactions closely enough to be considered faithful.
- **PARTIALLY IMPLEMENTED** - A route exists and some recognizable Stitch elements are present, but major sections or structures are missing.
- **PLACEHOLDER** - The route exists but uses a generic foundation/card/empty state instead of the corresponding Stitch design.
- **MISSING** - No corresponding React route or implementation exists.
- **ROUTE MISMATCH** - A Stitch screen exists, but the mapped React route or role context does not correspond to the intended screen.

## 3. Original Asset Findings

- 72 original HTML exports contain Tailwind CDN configuration embedded in each file.
- Bricolage Grotesque and DM Sans are loaded externally in the original HTML.
- Lucide is loaded by CDN and icons are declared with `data-lucide`.
- Original HTML uses remote Googleusercontent image URLs.
- Original HTML contains inline SVG brand marks and inline chart graphics.
- No local component sticker-sheet directory or local photography/font asset library is present.
- The original React assets directory currently contains `vite.svg`, `react.svg`, and `hero.png`; none is from a Stitch KAIROS design.

No Stitch HTML file or ZIP archive was modified during this audit.

## 4. Screen-by-Screen Comparison

### 4.1 Public Website

| Original Stitch screen | Corresponding React route | Existing React component | Status | Stitch source evidence | Required correction |
|---|---|---|---|---|---|
| Landing page | `/` | `LandingPage.jsx` | PARTIALLY IMPLEMENTED | 8 sections, public navbar, 5 images, 4 inline SVGs, market, feature and process content | Recreate the full 8-section layout, original hero photography, market-at-a-glance ticker, feature cards, journey/process, buyer/market intelligence sections, CTA and exact public footer/navbar. |
| Features | `/features` | `FoundationPage.jsx` | PLACEHOLDER | 1 section plus live mandi, forecasting and verified-buyer feature content | Replace generic card with the original feature hierarchy, feature cards and page-specific CTA. |
| How it works | `/how-it-works` | `FoundationPage.jsx` | PLACEHOLDER | Three original process stages plus supporting layout | Build the harvest-to-settlement process journey from Stitch. |
| About | `/about` | `FoundationPage.jsx` | PLACEHOLDER | 2 sections; editorial hero, farmer-first and verification principles | Reproduce editorial hero, trust principles and original imagery. |
| Market insights | `/market-insights` | `FoundationPage.jsx` | PLACEHOLDER | 1 substantial section, table, forecast chart and confidence information | Build the live insights view, forecast chart, mandi comparison and confidence surfaces. |
| Contact us | `/contact` | `FoundationPage.jsx` | PLACEHOLDER | 1 split contact section and contact form | Recreate the original split layout and contact form controls/states. |

### 4.2 Authentication

| Original Stitch screen | Corresponding React route | Existing React component | Status | Stitch source evidence | Required correction |
|---|---|---|---|---|---|
| Role selection | `/auth/role-select` | `AuthFoundationPage.jsx` | PLACEHOLDER | Role cards for Farmer/FPO, Agricultural Buyer and Mandi Administrator | Implement the original role-selection cards and navigation behavior. |
| Registration | `/auth/register` | `AuthFoundationPage.jsx` | PLACEHOLDER | 1 section and registration form | Rebuild the original split editorial/form layout and all registration fields. |
| Login | `/auth/login` | `LoginPage.jsx` | PARTIALLY IMPLEMENTED | 1 section, split editorial context, live market cards and login form | Replace development role buttons with the original mobile/email login form, password field, forgot-password link and authentication states. |
| Forgot password | `/auth/forgot-password` | `AuthFoundationPage.jsx` | PLACEHOLDER | 1 section and 1 form; no public nav | Rebuild the original reset layout and form states. |
| OTP verification | `/auth/verify-otp` | `AuthFoundationPage.jsx` | PLACEHOLDER | 1 section, 1 form, resend and submit controls | Rebuild OTP entry, resend countdown and verification states. |

### 4.3 Farmer Workspace

| Original Stitch screen | Corresponding React route | Existing React component | Status | Stitch source evidence | Required correction |
|---|---|---|---|---|---|
| Farmer dashboard | `/farmer/dashboard` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 4 sections, 1 table, 4 images, 4 buttons, chart and advisory content | Implement the dashboard banner, KPI cards, forecast chart, sell-window advisory, crop table and activity structure exactly. |
| My crops | `/farmer/crops` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 2 sections, 3 images and three named crop groups | Implement crop cards, crop inventory metrics and action controls. |
| Add new crop | `/farmer/crops/new` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 form and submit button | Implement the complete crop form and upload/validation states. |
| Edit crop | `/farmer/crops/:cropId/edit` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 form and existing-crop layout | Implement prefilled edit form and save/cancel behavior. |
| Crop details | `/farmer/crops/:cropId` | `WorkspaceFoundationPage.jsx` | ROUTE MISMATCH | Stitch export is titled `Crop Details - KAIROS Buyer Workspace`, showing lot KRS-4082 and a crop image | Add a buyer-oriented crop detail route/component, or separate buyer/farmer entity variants and preserve role-specific copy. |
| Market prices | `/farmer/market/prices` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 2 sections and mandi price table | Implement market board, filters and exact price table. |
| Market price comparison | `/farmer/market/compare` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Mandi net-realization comparison and named markets | Implement comparison cards/table and mandi selector. |
| Price forecasting | `/farmer/market/forecast` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 section and 2 inline SVGs, 14-day trajectory and hold recommendation | Implement chart, forecast metadata and hold-window advisory. |
| Best time to sell | `/farmer/market/sell-advisor` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Crop advisory cards for Paddy and Turmeric | Implement score/recommendation cards and sell-window detail. |
| Advanced crop search | `/farmer/market/search` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 form, filter controls | Implement advanced filters and result behavior. |
| Farmer marketplace | `/farmer/marketplace` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Buyer-demand cards for named wholesale buyers | Implement buyer demand cards and actions. |
| Create listing | `/farmer/listings/new` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 listing form | Implement crop/listing form and publication flow. |
| My listings | `/farmer/listings` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 listing table | Implement listing table, statuses, filters and row actions. |
| Edit listing | `/farmer/listings/:listingId/edit` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 listing form | Implement prefilled listing edit form. |
| Listing details | `/farmer/listings/:listingId` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | No Stitch export exists; route is an audit-proposed target | Keep pending until an approved reference is supplied. |
| Farmer orders | `/farmer/orders` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 table of confirmed sales | Implement order table and status filters. |
| Farmer order details | `/farmer/orders/:orderId` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 2 sections and settlement milestone timeline | Implement role-specific order summary and milestones. |
| Negotiations | `/farmer/negotiations` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 negotiation thread and 1 submit control | Implement listing context, offer thread and response controls. |
| Logistics tracking | `/farmer/logistics/:orderId` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 2 sections and route checkpoints | Implement route timeline and pickup/delivery detail. |
| Buyer discovery | `/farmer/buyers` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Buyer cards for three named buyers | Implement filters, verification badges and buyer cards. |
| Buyer details | `/farmer/buyers/:buyerId` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 2 sections and buyer procurement specifications | Implement buyer profile and procurement detail. |
| Voice assistant | `/farmer/voice-assistant` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 voice-assistant section | Implement the original conversational interface and voice states. |
| Notifications | `/farmer/notifications` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Notification list with buyer offer and forecast alerts | Implement notification list, unread states and actions. |
| Profile | `/farmer/profile` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Farmer identity and KYC profile | Implement profile details and verification summary. |
| Settings | `/farmer/settings` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Settings sections and one submit control | Implement language, notification and alert preferences. |
| Help and support | `/farmer/support` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Regional desk and escrow/weighbridge FAQ | Implement FAQ and support contact sections. |
| Grievances and complaints | `/farmer/complaints` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 grievance form plus complaint UI | Implement dispute form and complaint history. |
| Transaction history | `/farmer/transactions` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | No Stitch export exists; route is an audit-proposed target | Keep pending until a Stitch reference is supplied. |

### 4.4 Buyer Workspace

| Original Stitch screen | Corresponding React route | Existing React component | Status | Stitch source evidence | Required correction |
|---|---|---|---|---|---|
| Buyer dashboard | `/buyer/dashboard` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 4 sections, 1 table, 4 images and 5 buttons | Implement procurement banner, KPI cards, crop/listing cards, order activity and exact sidebar/topbar. |
| Discover crops | `/buyer/discover` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 3 crop images/cards for Paddy, Turmeric and Wheat | Implement crop discovery cards and search/filter behavior. |
| Advanced crop search | `/buyer/search/advanced` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 form for moisture, grade and region | Implement the complete filter form and result behavior. |
| Search results | `/buyer/search` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Supplier lot listing and search context | Implement result list, sort/filter and lot-card layout. |
| Buyer marketplace | `/buyer/marketplace` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 wholesale table | Implement original table/listing marketplace structure. |
| Create purchase request | `/buyer/requests/new` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 purchase-request form | Implement quantity, grade, region and broadcast controls. |
| Purchase requests | `/buyer/requests` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 RFQ table | Implement request table, status chips and row actions. |
| Purchase request details | `/buyer/requests/:requestId` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | No Stitch export exists; route is an audit-proposed target | Keep pending until a reference is supplied. |
| Negotiations | `/buyer/negotiations` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 procurement negotiation thread | Implement offer context and negotiation conversation. |
| Buyer orders | `/buyer/orders` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 purchase-order table | Implement order table and status filters. |
| Buyer order details | `/buyer/orders/:orderId` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 order detail section | Implement purchase order summary and action sections. |
| Delivery tracking | `/buyer/orders/:orderId/tracking` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 route and delivery-tracking section | Implement origin/destination route and checkpoint timeline. |
| Supplier discovery | `/buyer/suppliers` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 3 supplier cards | Implement verification, location and supplier cards. |
| Supplier profile | `/buyer/suppliers/:supplierId` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 supplier profile section | Implement supplier identity, harvest and verification details. |
| Buyer analytics | `/buyer/analytics` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Procurement analytics page | Implement procurement charts and analytics summary. |
| Buyer transactions | `/buyer/transactions` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 escrow/payment table | Implement transaction table and payment status details. |
| Buyer transaction details | `/buyer/transactions/:transactionId` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | No Stitch export exists; route is an audit-proposed target | Keep pending until a reference is supplied. |
| Notifications | `/buyer/notifications` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Supply-match and RFQ alert list | Implement notification cards, unread state and actions. |
| Profile | `/buyer/profile` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Buyer company profile | Implement company and procurement profile sections. |
| Settings | `/buyer/settings` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Procurement and escrow preference sections | Implement preferences and settings controls. |
| Help and support | `/buyer/support` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Wholesale desk and quality-assurance support | Implement support and quality-assurance sections. |

### 4.5 Admin Workspace

| Original Stitch screen | Corresponding React route | Existing React component | Status | Stitch source evidence | Required correction |
|---|---|---|---|---|---|
| Admin overview | `/admin/dashboard` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 4 sections, transaction chart/table, complaints and verification requests | Implement governance banner, KPI cards, chart, complaint/activity table and verification queue. |
| User management | `/admin/users` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 user-directory table | Implement searchable table and role/status controls. |
| User details | `/admin/users/:userId` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | No Stitch export exists; route is an audit-proposed target | Keep pending until a reference is supplied. |
| Farmer management | `/admin/farmers` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 registered-farmer/FPO table | Implement management table and verification actions. |
| Buyer management | `/admin/buyers` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 verified-buyer table | Implement buyer directory and approval controls. |
| User verification/KYC | `/admin/verification` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 verification queue and 2 action controls | Implement document review, approval and rejection actions. |
| Crop management | `/admin/crops` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 commodity/grade standards table | Implement commodity and grade management. |
| Listing management | `/admin/listings` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 marketplace-listing table | Implement moderation table and action controls. |
| Marketplace monitoring | `/admin/marketplace` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Marketplace anomaly and price-monitoring view | Implement monitoring cards/alerts and approved anomaly controls. |
| Transaction management | `/admin/transactions` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 escrow/settlement table | Implement settlement ledger and detail actions. |
| Order management | `/admin/orders` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 platform-order table | Implement order oversight table and status controls. |
| Grievance management | `/admin/complaints` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Grievance queue | Implement grievance queue, status filters and detail navigation. |
| Complaint details | `/admin/complaints/:complaintId` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | 1 complaint/case detail with an action control | Implement parties, evidence, timeline and resolution actions. |
| Reports and analytics | `/admin/reports` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Reports/analytics page | Implement report cards, filters and export controls. |
| Platform statistics | `/admin/statistics` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Regional statistics page | Implement volume, commodity and mandi charts. |
| Audit log | `/admin/audit-log` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | No Stitch export exists; route is an audit-proposed target | Keep pending until a reference is supplied. |
| Admin notifications | `/admin/notifications` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Notification/alert list | Implement KYC and system notification states. |
| Admin profile | `/admin/profile` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Administrator profile | Implement profile details and role identity. |
| Admin settings | `/admin/settings` | `WorkspaceFoundationPage.jsx` | PLACEHOLDER | Governance and escrow settings | Implement threshold and platform governance controls. |

## 5. React Route Coverage

The React router contains 88 explicit paths plus one index route:

- 7 public paths including `/privacy` and `/terms`.
- 8 authentication paths.
- 28 farmer paths.
- 21 buyer paths.
- 19 admin paths.
- 4 supporting/error/maintenance paths.
- 1 wildcard catch-all.
- 1 root index route.

The only confirmed Stitch mapping problem is the buyer crop detail screen, which is currently mapped through a farmer `/farmer/crops/:cropId` route instead of an explicit `/buyer/crops/:cropId` route.

The following existing React routes have no original Stitch screen and are new audit targets:

- `/farmer/listings/:listingId`
- `/farmer/transactions`
- `/buyer/requests/:requestId`
- `/buyer/transactions/:transactionId`
- `/admin/users/:userId`
- `/admin/audit-log`
- Authentication reset/session/verification status routes
- Error and maintenance routes

These must not be represented as Stitch implementations until approved references are supplied.

## 6. Current React Components

### Shared layouts

- `src/layouts/PublicLayout.jsx`
- `src/layouts/AuthLayout.jsx`
- `src/layouts/DashboardLayout.jsx`
- `src/layouts/FarmerLayout.jsx`
- `src/layouts/BuyerLayout.jsx`
- `src/layouts/AdminLayout.jsx`

### Shared navigation

- `src/components/navigation/Sidebar.jsx`
- `src/components/navigation/Topbar.jsx`
- `src/components/navigation/ToastRegion.jsx`

### Shared UI

- `src/components/ui/BrandMark.jsx`
- `src/components/ui/Button.jsx`
- `src/components/ui/Card.jsx`
- `src/components/ui/LoadingState.jsx`
- `src/components/ui/ErrorState.jsx`
- `src/components/ui/EmptyState.jsx`

### Implemented feature components

- `src/features/public/LandingPage.jsx`
- `src/features/public/FoundationPage.jsx`
- `src/features/auth/LoginPage.jsx`
- `src/features/auth/AuthFoundationPage.jsx`
- `src/features/shared/WorkspaceFoundationPage.jsx`
- `src/features/shared/NotFoundPage.jsx`

All role-specific screens reuse `WorkspaceFoundationPage`; no dedicated page component exists for 69 of the Stitch exports.

## 7. CSS and Visual-Token Findings

The current React application has local font imports and the documented KAIROS palette, but token availability alone does not reproduce the Stitch pages.

Confirmed mismatches:

- Repeated Tailwind theme blocks in Stitch have not been translated into page-specific JSX.
- No original remote photography is bundled or reproduced.
- No Stitch component sticker-sheet asset directory exists.
- Public landing React output is a two-column generic hero plus two cards instead of the original 8-section layout.
- Public secondary pages use one generic card.
- Authentication login uses development role buttons instead of the original sign-in form.
- All role workspaces use the same generic title/card/empty-state page.
- Role sidebars include only a subset of each Stitch navigation structure.
- Farmer logistics sidebar currently links to `/farmer/logistics/demo`, while the router defines `/farmer/logistics/:orderId`. This is a navigation/route mismatch.
- No Stitch-specific image treatment or crop/listing photography is in React.
- No dedicated chart components have been added to page implementations.
- No dedicated table, form, crop card, listing card, negotiation, timeline or detail components exist.
- Topbar and sidebar dimensions approximately follow the design direction, but this foundation does not prove page-level fidelity.

## 8. Root Causes

1. **A generic foundation was treated as implementation.** Role workspace routes point to `WorkspaceFoundationPage`, so route existence is not screen implementation.

2. **Individual Stitch designs were not extracted into React components.** The original HTML contains its own section hierarchy and content that was never recreated.

3. **Public pages were replaced with reusable placeholder cards.** This changes page structure, navigation and visual hierarchy.

4. **No asset conversion layer was created.** Stitch photography URLs were not localized or mapped to React, and leftover Vite/React assets remain.

5. **Login was replaced with a development adapter.** This was useful for route testing but does not represent the Stitch authentication design.

6. **Navigation is incomplete.** Role sidebars are shorter than the Stitch sidebars and omit several modules. The farmer logistics link also uses a mismatched demo segment.

7. **Route coverage is not visual coverage.** 89 route entries exist, but the route bodies are generic.

8. **No dedicated domain components were built.** Tables, forms, cards, charts and timelines from Stitch do not have React source counterparts.

9. **Responsive behavior was foundation-level only.** No page-by-page verification or reproduction of Stitch mobile layouts exists.

10. **Stitch demo content was not converted into typed page data.** Names, quantities, mandi names, INR values, statuses and chart labels are absent from React screens.

11. **Implementation tracker was updated without page-level verification.** Foundation status in the tracker must not be interpreted as Stitch match status.

## 9. Exact Files Requiring Modification

The following existing files need replacement or substantial implementation during the approved conversion phase:

- `src/features/public/LandingPage.jsx`
- `src/features/public/FoundationPage.jsx`
- `src/features/auth/LoginPage.jsx`
- `src/features/auth/AuthFoundationPage.jsx`
- `src/features/shared/WorkspaceFoundationPage.jsx`
- `src/layouts/PublicLayout.jsx`
- `src/layouts/AuthLayout.jsx`
- `src/layouts/DashboardLayout.jsx`
- `src/layouts/FarmerLayout.jsx`
- `src/layouts/BuyerLayout.jsx`
- `src/layouts/AdminLayout.jsx`
- `src/components/navigation/Sidebar.jsx`
- `src/app/router.jsx`
- `src/index.css`

Dedicated page/component files should be added after approval. Suggested locations:

- `src/features/public/`
- `src/features/auth/`
- `src/features/farmer/<module>/`
- `src/features/buyer/<module>/`
- `src/features/admin/<module>/`
- `src/components/ui/`
- `src/components/navigation/`
- `src/components/charts/`
- `src/assets/images/`
- `src/assets/fonts/`

Current generic service and API files are not the cause of visual mismatch and should remain unless a backend integration requirement changes.

## 10. Recommended Implementation Order

1. Create approved local image and icon assets for all Stitch photography and SVG references.
2. Correct route semantics, especially buyer crop details and farmer logistics.
3. Implement public landing page first because it establishes the largest shared visual patterns.
4. Implement public Features, How It Works, About, Market Insights and Contact pages.
5. Implement authentication Role Selection, Registration, Login, Forgot Password and OTP screens.
6. Extract shared navigation, table, form, card, chart and timeline primitives.
7. Implement Farmer Dashboard and core farmer flows: crops, market prices, forecasting, listings and orders.
8. Implement Buyer Dashboard and core buyer flows: discover/search, marketplace, purchase requests and orders.
9. Implement Admin Dashboard and governance/verification flows.
10. Implement remaining notifications, profiles, settings, support and detail routes.
11. Add missing approved references before creating any route with no Stitch source.
12. Perform source-to-browser comparison for desktop, tablet and mobile after implementation.

## 11. Faithful Implementation Strategy

The original `code.html` files should be converted into React, not iframed or linked as static replacements.

For each screen:

1. Read its complete HTML source and inspect its Tailwind theme, sections, table structures, forms, image sources and navigation.
2. Identify repeated patterns and extract only the components that appear in several source screens.
3. Preserve the original page-specific section order and content hierarchy.
4. Convert Tailwind classes to the existing Tailwind v4 token system while retaining the Stitch dimensions and spacing.
5. Convert remote image URLs to approved local or managed assets.
6. Replace CDN Lucide icons with `lucide-react` where names match.
7. Convert inline SVG charts or diagrams to accessible React/SVG components or approved chart components.
8. Keep demo values explicitly labeled until real APIs are connected.
9. Implement loading, empty, error and validation states after the base Stitch view is established.
10. Add browser comparison and responsive verification before marking a status `MATCHES`.

No generic wrapper should replace a page that has a dedicated Stitch layout.
