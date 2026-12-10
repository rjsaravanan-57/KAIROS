# KAIROS Page Implementation Tracker

Status vocabulary:

- **Reference Available**: Stitch export exists.
- **Reference Missing**: no export found.
- **Not Implemented**: no production React page exists.
- **Implemented**: React route and page exist.
- **Verified**: implementation has been reviewed against reference and acceptance tests.

All screens below are in **Not Implemented** status because no React application source exists.

## Phase 2 foundation status

- React + Vite foundation: **Implemented**.
- Centralized route configuration: **Implemented**.
- Public layout: **Implemented**.
- Authentication layout: **Implemented**.
- Farmer, buyer, and admin role layouts: **Implemented**.
- Route guards and isolated development session adapter: **Implemented**.
- Shared navigation, UI states, toast region, and error boundary: **Implemented**.
- Axios API and feature service boundaries: **Implemented**.
- Individual Stitch page implementations: **Not Implemented**.

## 1. Public website

| Screen | Stitch reference | Intended route | Shared components | Status |
|---|---|---|---|---|
| Landing page | `kairos_landing_page` | `/` | PublicNavbar, PublicFooter, Hero, FeatureCard, MarketTicker | Reference Available; Not Implemented |
| Features | `kairos_features` | `/features` | PublicNavbar, FeatureCard, CTA | Reference Available; Not Implemented |
| How it works | `kairos_how_it_works` | `/how-it-works` | PublicNavbar, ProcessStep, CTA | Reference Available; Not Implemented |
| About | `kairos_about` | `/about` | PublicNavbar, EditorialSection, Team/TrustPanel | Reference Available; Not Implemented |
| Market insights | `kairos_market_insights` | `/market-insights` | PublicNavbar, ChartCard, PriceTable, MarketTicker | Reference Available; Not Implemented |
| Contact us | `kairos_contact_us` | `/contact` | PublicNavbar, ContactForm, StatusMessage | Reference Available; Not Implemented |
| Privacy policy | None | `/privacy` | PublicNavbar, PublicFooter, LegalContent | Reference Missing; Not Implemented |
| Terms of service | None | `/terms` | PublicNavbar, PublicFooter, LegalContent | Reference Missing; Not Implemented |

## 2. Authentication and account

| Screen | Stitch reference | Intended route | Shared components | Status |
|---|---|---|---|---|
| Role selection | `kairos_role_selection` | `/auth/role-select` | AuthLayout, RoleCard | Reference Available; Not Implemented |
| Registration | `kairos_registration` | `/auth/register` | AuthLayout, Input, PasswordField, RoleSelector | Reference Available; Not Implemented |
| Login | `kairos_login` | `/auth/login` | AuthLayout, Input, PasswordField, Alert | Reference Available; Not Implemented |
| Forgot password | `kairos_forgot_password` | `/auth/forgot-password` | AuthLayout, Input, Alert | Reference Available; Not Implemented |
| OTP verification | `kairos_otp_verification` | `/auth/verify-otp` | AuthLayout, OTPInput, Countdown, ResendControl | Reference Available; Not Implemented |
| Reset password completion | None | `/auth/reset-password` | AuthLayout, PasswordField, PasswordRules | Reference Missing; Not Implemented |
| Verification status | None | `/auth/verification-status` | AuthLayout, StatusPanel | Reference Missing; Not Implemented |
| Session expired | None | `/auth/session-expired` | AuthLayout, Alert, LoginCTA | Reference Missing; Not Implemented |

## 3. Farmer workspace

| Screen | Stitch reference | Intended route | Shared components | Status |
|---|---|---|---|---|
| Farmer dashboard | `kairos_farmer_dashboard` | `/farmer/dashboard` | DashboardLayout, MetricCard, ChartCard, ActivityTable | Reference Available; Not Implemented |
| My crops | `kairos_my_crops` | `/farmer/crops` | DashboardLayout, DataTable, SearchField, CropCard | Reference Available; Not Implemented |
| Add crop | `kairos_add_new_crop` | `/farmer/crops/new` | DashboardLayout, Form, FileUpload, StatusActions | Reference Available; Not Implemented |
| Edit crop | `kairos_edit_crop` | `/farmer/crops/:cropId/edit` | DashboardLayout, Form, FileUpload | Reference Available; Not Implemented |
| Crop details | `kairos_crop_details` | `/farmer/crops/:cropId` | DashboardLayout, EntityHeader, DetailPanel | Reference Available; the export is buyer-oriented in title/context, so cross-role copy/access needs confirmation |
| Market prices | `kairos_market_prices` | `/farmer/market/prices` | DashboardLayout, PriceTable, FilterPanel, ChartCard | Reference Available; Not Implemented |
| Market price comparison | `kairos_market_price_comparison` | `/farmer/market/compare` | DashboardLayout, ComparisonTable, MandiFilters | Reference Available; Not Implemented |
| Price forecasting | `kairos_price_forecasting` | `/farmer/market/forecast` | DashboardLayout, LineChart, ForecastCard, DemoDataLabel | Reference Available; Not Implemented |
| Best time to sell | `kairos_best_time_to_sell` | `/farmer/market/sell-advisor` | DashboardLayout, RecommendationCard, Timeline | Reference Available; Not Implemented |
| Advanced crop search | `kairos_advanced_crop_search` | `/farmer/market/search` | DashboardLayout, FilterPanel, SearchResults | Reference Available; Not Implemented |
| Farmer marketplace | `kairos_farmer_marketplace` | `/farmer/marketplace` | DashboardLayout, ListingCard, FilterPanel, SearchField | Reference Available; Not Implemented |
| Create listing | `kairos_create_listing` | `/farmer/listings/new` | DashboardLayout, ListingForm, FileUpload | Reference Available; Not Implemented |
| My listings | `kairos_my_listings` | `/farmer/listings` | DashboardLayout, DataTable, ListingCard, StatusBadge | Reference Available; Not Implemented |
| Edit listing | `kairos_edit_listing` | `/farmer/listings/:listingId/edit` | DashboardLayout, ListingForm | Reference Available; Not Implemented |
| Listing details | None | `/farmer/listings/:listingId` | DashboardLayout, EntityHeader, DetailPanel, Actions | Reference Missing; Not Implemented |
| Farmer orders | `kairos_farmer_orders` | `/farmer/orders` | DashboardLayout, DataTable, StatusBadge | Reference Available; Not Implemented |
| Farmer order details | `kairos_order_details` | `/farmer/orders/:orderId` | DashboardLayout, OrderTimeline, DetailPanel | Reference Available; Not Implemented |
| Negotiations | `kairos_negotiations` | `/farmer/negotiations` | DashboardLayout, NegotiationCard, ChatThread | Reference Available; Not Implemented |
| Logistics tracking | `kairos_logistics_tracking` | `/farmer/logistics/:orderId` | DashboardLayout, DeliveryTimeline, MapPlaceholder | Reference Available; Not Implemented |
| Buyer discovery | `kairos_buyer_discovery` | `/farmer/buyers` | DashboardLayout, EntityCard, FilterPanel | Reference Available; Not Implemented |
| Buyer details | `kairos_buyer_details` | `/farmer/buyers/:buyerId` | DashboardLayout, EntityHeader, VerificationBadge | Reference Available; Not Implemented |
| Voice assistant | `kairos_voice_assistant` | `/farmer/voice-assistant` | DashboardLayout, VoiceControl, TranscriptPanel | Reference Available; Not Implemented |
| Notifications | `kairos_farmer_notifications` | `/farmer/notifications` | DashboardLayout, NotificationItem, EmptyState | Reference Available; Not Implemented |
| Profile | `kairos_farmer_profile` | `/farmer/profile` | DashboardLayout, ProfileForm, FileUpload | Reference Available; Not Implemented |
| Settings | `kairos_farmer_settings` | `/farmer/settings` | DashboardLayout, SettingsSections, Toggle | Reference Available; Not Implemented |
| Help and support | `kairos_help_support` | `/farmer/support` | DashboardLayout, FAQ, SupportForm | Reference Available; Not Implemented |
| Grievances and complaints | `kairos_grievances_complaints` | `/farmer/complaints` | DashboardLayout, DataTable, ComplaintForm | Reference Available; Not Implemented |
| Transaction history | None | `/farmer/transactions` | DashboardLayout, DataTable, StatusBadge | Reference Missing; Not Implemented |

## 4. Buyer workspace

| Screen | Stitch reference | Intended route | Shared components | Status |
|---|---|---|---|---|
| Buyer dashboard | `kairos_buyer_dashboard` | `/buyer/dashboard` | DashboardLayout, MetricCard, ListingCard, ChartCard | Reference Available; Not Implemented |
| Discover crops | `kairos_discover_crops` | `/buyer/discover` | DashboardLayout, CropCard, FilterPanel | Reference Available; Not Implemented |
| Advanced crop search | `kairos_advanced_crop_search` | `/buyer/search/advanced` | DashboardLayout, FilterPanel, SearchResults | Reference Available; Not Implemented |
| Search results | `kairos_search_results` | `/buyer/search` | DashboardLayout, SearchResults, Pagination | Reference Available; Not Implemented |
| Buyer marketplace | `kairos_buyer_marketplace` | `/buyer/marketplace` | DashboardLayout, ListingCard, FilterPanel | Reference Available; Not Implemented |
| Create purchase request | `kairos_create_purchase_request` | `/buyer/requests/new` | DashboardLayout, PurchaseRequestForm | Reference Available; Not Implemented |
| Purchase requests | `kairos_purchase_requests` | `/buyer/requests` | DashboardLayout, DataTable, StatusBadge | Reference Available; Not Implemented |
| Purchase request details | None | `/buyer/requests/:requestId` | DashboardLayout, DetailPanel, Actions | Reference Missing; Not Implemented |
| Negotiations | `kairos_buyer_negotiations` | `/buyer/negotiations` | DashboardLayout, NegotiationCard, ChatThread | Reference Available; Not Implemented |
| Buyer orders | `kairos_buyer_orders` | `/buyer/orders` | DashboardLayout, DataTable, StatusBadge | Reference Available; Not Implemented |
| Buyer order details | `kairos_buyer_order_details` | `/buyer/orders/:orderId` | DashboardLayout, OrderTimeline, DetailPanel | Reference Available; Not Implemented |
| Delivery tracking | `kairos_delivery_tracking` | `/buyer/orders/:orderId/tracking` | DashboardLayout, DeliveryTimeline | Reference Available; Not Implemented |
| Supplier discovery | `kairos_supplier_discovery` | `/buyer/suppliers` | DashboardLayout, EntityCard, FilterPanel | Reference Available; Not Implemented |
| Supplier profile | `kairos_supplier_profile` | `/buyer/suppliers/:supplierId` | DashboardLayout, EntityHeader, VerificationBadge | Reference Available; Not Implemented |
| Buyer analytics | `kairos_buyer_analytics` | `/buyer/analytics` | DashboardLayout, ChartCard, MetricCard | Reference Available; Not Implemented |
| Buyer transactions | `kairos_buyer_transactions` | `/buyer/transactions` | DashboardLayout, DataTable, StatusBadge | Reference Available; Not Implemented |
| Buyer transaction details | None | `/buyer/transactions/:transactionId` | DashboardLayout, DetailPanel, Receipt | Reference Missing; Not Implemented |
| Notifications | `kairos_buyer_notifications` | `/buyer/notifications` | DashboardLayout, NotificationItem, EmptyState | Reference Available; Not Implemented |
| Profile | `kairos_buyer_profile` | `/buyer/profile` | DashboardLayout, ProfileForm, FileUpload | Reference Available; Not Implemented |
| Settings | `kairos_buyer_settings` | `/buyer/settings` | DashboardLayout, SettingsSections, Toggle | Reference Available; Not Implemented |
| Help and support | `kairos_buyer_help_support` | `/buyer/support` | DashboardLayout, FAQ, SupportForm | Reference Available; Not Implemented |

## 5. Admin workspace

| Screen | Stitch reference | Intended route | Shared components | Status |
|---|---|---|---|---|
| Admin overview | `kairos_admin_dashboard` | `/admin/dashboard` | DashboardLayout, MetricCard, ChartCard, AlertTable | Reference Available; Not Implemented |
| User management | `kairos_user_management` | `/admin/users` | DashboardLayout, DataTable, FilterPanel | Reference Available; Not Implemented |
| User details | None | `/admin/users/:userId` | DashboardLayout, EntityHeader, ActivityTimeline | Reference Missing; Not Implemented |
| Farmer management | `kairos_farmer_management` | `/admin/farmers` | DashboardLayout, DataTable, VerificationBadge | Reference Available; Not Implemented |
| Buyer management | `kairos_buyer_management` | `/admin/buyers` | DashboardLayout, DataTable, VerificationBadge | Reference Available; Not Implemented |
| User verification | `kairos_user_verification` | `/admin/verification` | DashboardLayout, VerificationCard, FilePreview | Reference Available; Not Implemented |
| Crop management | `kairos_crop_management` | `/admin/crops` | DashboardLayout, DataTable, FilterPanel | Reference Available; Not Implemented |
| Listing management | `kairos_listing_management` | `/admin/listings` | DashboardLayout, DataTable, ModerationActions | Reference Available; Not Implemented |
| Marketplace monitoring | `kairos_marketplace_monitoring` | `/admin/marketplace` | DashboardLayout, ChartCard, AlertTable | Reference Available; Not Implemented |
| Transaction management | `kairos_transaction_management` | `/admin/transactions` | DashboardLayout, DataTable, StatusBadge | Reference Available; Not Implemented |
| Order management | `kairos_order_management` | `/admin/orders` | DashboardLayout, DataTable, StatusBadge | Reference Available; Not Implemented |
| Grievance management | `kairos_grievance_management` | `/admin/complaints` | DashboardLayout, DataTable, FilterPanel | Reference Available; Not Implemented |
| Complaint details | `kairos_complaint_details` | `/admin/complaints/:complaintId` | DashboardLayout, ComplaintThread, ResolutionActions | Reference Available; Not Implemented |
| Reports and analytics | `kairos_reports_analytics` | `/admin/reports` | DashboardLayout, ChartCard, ReportExport | Reference Available; Not Implemented |
| Platform statistics | `kairos_platform_statistics` | `/admin/statistics` | DashboardLayout, MetricCard, ChartCard | Reference Available; Not Implemented |
| Audit log | None | `/admin/audit-log` | DashboardLayout, DataTable, FilterPanel | Reference Missing; Not Implemented |
| Notifications | `kairos_admin_notifications` | `/admin/notifications` | DashboardLayout, NotificationItem, EmptyState | Reference Available; Not Implemented |
| Profile | `kairos_admin_profile` | `/admin/profile` | DashboardLayout, ProfileForm | Reference Available; Not Implemented |
| Settings | `kairos_admin_settings` | `/admin/settings` | DashboardLayout, SettingsSections, Toggle | Reference Available; Not Implemented |

## 6. Shared supporting states

| Screen/state | Stitch reference | Intended route | Shared components | Status |
|---|---|---|---|---|
| 404 not found | None | `*` | ErrorState, PublicCTA | Reference Missing; Not Implemented |
| 403 unauthorized | None | `/403` | ErrorState, RoleRedirect | Reference Missing; Not Implemented |
| 500 server error | None | `/500` | ErrorState, RetryAction | Reference Missing; Not Implemented |
| Offline | None | `/offline` | ErrorState, RetryAction | Reference Missing; Not Implemented |
| Maintenance | None | `/maintenance` | StatusState | Reference Missing; Not Implemented |

## 7. Cross-cutting UI states

The following states require shared component coverage but are not separate routes unless explicitly noted:

- Loading skeleton.
- Empty list.
- Search no-results.
- Retryable network error.
- Field validation error.
- Form submission pending.
- Toast success/error.
- Confirmation modal.
- Destructive action confirmation.
- Pagination boundaries.
- OTP resend cooldown.
- File upload progress and rejection.
- Mobile sidebar/drawer.
- Notification read/unread.

## 8. Planned Count

Based on the actual exports plus missing standalone routes identified in the audit:

- **Available Stitch screens: 72**
- **Missing standalone planned screens: 16**
- **Total planned standalone route targets: 88**

The 16 missing targets are privacy, terms, password reset completion, verification status, session expired, farmer listing details, farmer transaction history, purchase request details, buyer transaction details, admin user details, admin audit log, 404, 403, 500, offline, and maintenance.
