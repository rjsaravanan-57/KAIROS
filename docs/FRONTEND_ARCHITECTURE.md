# KAIROS Frontend Architecture

## 1. Implementation Principles

- React + Vite, JavaScript only.
- Tailwind CSS with KAIROS tokens in one source of truth.
- No page implementation in this phase.
- Reuse the Stitch visual patterns without cloning standalone HTML structure.
- Prefer a small, explicit dependency set.
- Keep API, authentication, routing, and domain logic independent from presentational components.
- Design for Node/Express and MongoDB integration and Python ML API integration.

## 2. Recommended Folder Structure

```text
src/
|-- app/
|   |-- App.jsx
|   |-- router.jsx
|   `-- providers.jsx
|-- assets/
|   |-- images/
|   |-- icons/
|   `-- fonts/
|-- components/
|   |-- ui/
|   |   |-- Button.jsx
|   |   |-- Card.jsx
|   |   |-- Input.jsx
|   |   |-- Select.jsx
|   |   |-- Badge.jsx
|   |   |-- Table.jsx
|   |   |-- Modal.jsx
|   |   |-- Drawer.jsx
|   |   |-- Toast.jsx
|   |   |-- EmptyState.jsx
|   |   |-- LoadingState.jsx
|   |   `-- ErrorState.jsx
|   |-- charts/
|   |   |-- LineChart.jsx
|   |   |-- BarChart.jsx
|   |   `-- ChartTooltip.jsx
|   |-- navigation/
|   |   |-- PublicNavbar.jsx
|   |   |-- Sidebar.jsx
|   |   |-- Topbar.jsx
|   |   `-- MobileNavigation.jsx
|   `-- feedback/
|       |-- StatusBadge.jsx
|       |-- ConfirmationDialog.jsx
|       `-- Pagination.jsx
|-- layouts/
|   |-- PublicLayout.jsx
|   |-- AuthLayout.jsx
|   |-- DashboardLayout.jsx
|   |-- FarmerLayout.jsx
|   |-- BuyerLayout.jsx
|   `-- AdminLayout.jsx
|-- features/
|   |-- auth/
|   |-- public/
|   |-- farmer/
|   |   |-- dashboard/
|   |   |-- crops/
|   |   |-- market/
|   |   |-- listings/
|   |   |-- orders/
|   |   |-- logistics/
|   |   |-- buyers/
|   |   |-- negotiations/
|   |   |-- support/
|   |   `-- settings/
|   |-- buyer/
|   |   |-- dashboard/
|   |   |-- discovery/
|   |   |-- marketplace/
|   |   |-- requests/
|   |   |-- negotiations/
|   |   |-- orders/
|   |   |-- suppliers/
|   |   |-- analytics/
|   |   `-- settings/
|   `-- admin/
|       |-- dashboard/
|       |-- users/
|       |-- verification/
|       |-- crops/
|       |-- listings/
|       |-- marketplace/
|       |-- transactions/
|       |-- orders/
|       |-- complaints/
|       |-- reports/
|       `-- settings/
|-- services/
|   |-- apiClient.js
|   |-- authService.js
|   |-- marketplaceService.js
|   |-- marketService.js
|   |-- mlService.js
|   `-- socketService.js
|-- store/
|   |-- authStore.js
|   |-- uiStore.js
|   `-- notificationStore.js
|-- hooks/
|   |-- useAuth.js
|   |-- useRoleGuard.js
|   |-- usePagination.js
|   `-- useDebouncedSearch.js
|-- lib/
|   |-- formatters.js
|   |-- validation.js
|   |-- constants.js
|   `-- permissions.js
`-- styles/
    |-- tailwind.css
    `-- themes.css
```

This structure separates screens by domain and role while keeping shared UI and layout primitives centralized. Avoid a separate React page class for every visual export if no unique behavior is required.

## 3. Routing Strategy

Use a centralized route configuration and nested layouts.

Recommended route families:

- `/` public landing
- `/features`, `/how-it-works`, `/about`, `/market-insights`, `/contact`
- `/auth/role-select`, `/auth/register`, `/auth/login`, `/auth/forgot-password`, `/auth/verify-otp`, `/auth/reset-password`
- `/farmer/*`
- `/buyer/*`
- `/admin/*`

Use route names rather than prototype folders or HTML filenames. Reuse dynamic detail routes:

- `/farmer/crops/:cropId`
- `/farmer/listings/:listingId`
- `/farmer/orders/:orderId`
- `/buyer/crops/:cropId`
- `/buyer/requests/:requestId`
- `/buyer/orders/:orderId`
- `/buyer/suppliers/:supplierId`
- `/admin/users/:userId`
- `/admin/complaints/:complaintId`

Examples of route mappings:

- Stitch `kairos_create_listing` -> `/farmer/listings/new`
- Stitch `kairos_edit_listing` -> `/farmer/listings/:listingId/edit`
- Stitch `kairos_buyer_negotiations` -> `/buyer/negotiations`
- Stitch `kairos_negotiations` -> `/farmer/negotiations`
- Stitch `kairos_user_verification` -> `/admin/verification`

## 4. Protected Routing

- Separate authentication state from role authorization.
- Use route guards for unauthenticated, role-mismatch, KYC-pending, and verified-buyer requirements.
- Preserve the intended route after login.
- Do not rely only on hidden navigation for authorization.
- Add 403 and 404 routes.
- Redirect sessions that lack required role permissions to an appropriate page.

## 5. Layout Architecture

### PublicLayout

- Dynamic Island public navbar.
- Wide centered content container.
- Public footer.
- Responsive mobile navigation.
- No role dashboard sidebar.

### AuthLayout

- Public photography and a compact authentication card.
- Shared brand header.
- Public route navigation.
- Reserved states for OTP, resend, and reset completion.

### DashboardLayout

- 250px desktop sidebar.
- 68px topbar.
- Warm cream workspace.
- Fluid content area with max-width 1280px.
- Role-specific sidebar configuration.
- Mobile drawer with accessible focus handling.

Role layouts may wrap DashboardLayout rather than duplicate it.

## 6. Component Architecture

Base primitives belong in `components/ui` and must expose no domain-specific agricultural logic.

Feature components belong in `features/<role>/<module>` and may compose shared primitives.

Recommended reusable components:

- PageHeader
- MetricCard
- DataTable
- FilterPanel
- SearchField
- DateRangeFilter
- StatusBadge
- EntityCard
- CropCard
- ListingCard
- NegotiationCard
- OrderTimeline
- DeliveryTracker
- ComplaintCard
- VerificationCard
- NotificationItem
- FileUpload
- ChartCard
- LineChart
- BarChart
- ComparisonTable

Do not convert every Stitch export directly into a new component. Extract components only after repeated patterns are confirmed.

## 7. State Management

Start with local component state and React Context for a small set of cross-cutting concerns.

Recommended state boundaries:

- Authentication and current role: context/store.
- Global UI: context/store for mobile navigation, toasts, and modal state.
- Server data: query/cache library only if justified after the API shape is known.
- Notification count: store or server subscription.
- Form state: React state or a small form library.
- Complex forms and filtered tables: URL state plus local state.

Avoid a global Redux-style store by default. React Context and server-state caching are sufficient for this project unless usage proves a central store necessary.

## 8. API Integration Strategy

Create `apiClient.js` as the only Axios/fetch wrapper used across services.

Responsibilities:

- Environment-based base URLs.
- Access-token attachment.
- Request IDs and timeout handling.
- Normalized API error shape.
- 401 session handling.
- 403 permission handling.
- No hard-coded endpoint strings inside pages.

Suggested service modules:

- `authService`
- `userService`
- `cropService`
- `listingService`
- `marketService`
- `requestService`
- `negotiationService`
- `orderService`
- `logisticsService`
- `notificationService`
- `grievanceService`
- `adminService`
- `mlService`

Keep ML endpoints behind an application service contract even if the Python service is called directly later. The frontend should consume normalized prediction responses rather than Python response details.

## 9. Form Handling and Validation

Use a shared field primitive and field-level error contract. Validate:

- Registration and login.
- Password and OTP.
- Crop and listing forms.
- Purchase requests.
- Profile and settings forms.
- Upload metadata.
- Admin verification actions.

Important behavior:

- Preserve submitted values after server errors.
- Normalize phone, OTP, and currency input.
- Prevent duplicate submissions.
- Confirm destructive actions.
- Render accessible labels and error associations.

## 10. Loading, Empty, and Error States

Create shared contracts for:

- Initial loading/skeleton.
- Table and card list loading.
- Empty state.
- Search no-results state.
- Retryable network failure.
- Unauthorized state.
- Server validation error.
- Not-found entity.
- Permission-restricted action.

The UI must distinguish an empty result from an API failure.

## 11. Charts and Data Visualization

Use reusable chart primitives with accessible text summaries.

Required chart patterns:

- Price trend line.
- Mandi comparison bar.
- Forecast confidence range.
- Buyer procurement analytics.
- Platform and regional statistics.
- Time-period filters.

Charts must display demo-data labels clearly until real API data is available. Use the same INR and percentage formatters across charts and tables.

## 12. Assets

- Store approved photographs in `src/assets/images/`.
- Store or import fonts locally where licensing permits.
- Prefer Lucide package imports over runtime CDN icon loading.
- Remove or consolidate remote image dependencies.
- Use `picture`/`srcset` for large photographic assets.
- Apply lazy loading below the fold and explicit dimensions to prevent layout shift.
- Provide meaningful alt text and decorative-image handling.

## 13. Future Backend Considerations

### REST API

- Feature services map to versioned REST endpoints.
- API response schemas include pagination metadata and normalized errors.
- Frontend never derives authorization from mock IDs or hidden UI elements.

### JWT

- Keep refresh behavior in the API/auth layer.
- Centralize 401 handling.
- Clear role and cached private data on logout.
- Do not persist sensitive data in logs or browser storage beyond the approved token strategy.

### MongoDB

- Frontend models should tolerate optional fields and paginated results.
- Represent ObjectIds as opaque string IDs.
- Do not expose internal database fields in URL or UI contracts.

### Python ML

- Separate synchronous prediction calls from user-facing fallback behavior.
- Display confidence and as-of timestamps where provided.
- Cache or debounce forecast requests.
- Label predictions and demonstrate uncertainty without implying guaranteed outcomes.

### Socket.IO

- Isolate socket setup in `socketService.js`.
- Do not connect private channels until authentication succeeds.
- Reconcile socket events into notification/query state.
- Handle reconnect, duplicate events, stale state, and authorization expiry.

## 14. Testing Priorities

After implementation begins, cover:

- Route guard and role redirect behavior.
- Auth and OTP flows.
- Listing, crop, purchase request, and order form validation.
- Empty/error/loading API states.
- Table filtering and pagination.
- Chart fallbacks.
- Mobile navigation and keyboard access.
- Public, farmer, buyer, and admin layout responsiveness.
