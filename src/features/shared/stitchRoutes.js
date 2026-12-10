const routeScreens = {
  '/': 'kairos_landing_page',
  '/features': 'kairos_features',
  '/how-it-works': 'kairos_how_it_works',
  '/market-insights': 'kairos_market_insights',
  '/about': 'kairos_about',
  '/contact': 'kairos_contact_us',
  '/auth/role-select': 'kairos_role_selection',
  '/auth/register': 'kairos_registration',
  '/auth/forgot-password': 'kairos_forgot_password',
  '/auth/verify-otp': 'kairos_otp_verification',
  '/auth/reset-password': 'kairos_forgot_password',
  '/auth/verification-status': 'kairos_user_verification',
  '/auth/session-expired': 'kairos_login',
  '/farmer/dashboard': 'kairos_farmer_dashboard',
  '/farmer/crops': 'kairos_my_crops',
  '/farmer/crops/new': 'kairos_add_new_crop',
  '/farmer/market/prices': 'kairos_market_prices',
  '/farmer/market/compare': 'kairos_market_price_comparison',
  '/farmer/market/forecast': 'kairos_price_forecasting',
  '/farmer/market/sell-advisor': 'kairos_best_time_to_sell',
  '/farmer/market/search': 'kairos_advanced_crop_search',
  '/farmer/marketplace': 'kairos_farmer_marketplace',
  '/farmer/listings': 'kairos_my_listings',
  '/farmer/listings/new': 'kairos_create_listing',
  '/farmer/orders': 'kairos_farmer_orders',
  '/farmer/negotiations': 'kairos_negotiations',
  '/farmer/buyers': 'kairos_buyer_discovery',
  '/farmer/voice-assistant': 'kairos_voice_assistant',
  '/farmer/notifications': 'kairos_farmer_notifications',
  '/farmer/profile': 'kairos_farmer_profile',
  '/farmer/settings': 'kairos_farmer_settings',
  '/farmer/support': 'kairos_help_support',
  '/farmer/complaints': 'kairos_grievances_complaints',
  '/farmer/transactions': 'kairos_buyer_transactions',
  '/buyer/dashboard': 'kairos_buyer_dashboard',
  '/buyer/discover': 'kairos_discover_crops',
  '/buyer/search': 'kairos_search_results',
  '/buyer/search/advanced': 'kairos_advanced_crop_search',
  '/buyer/marketplace': 'kairos_buyer_marketplace',
  '/buyer/requests': 'kairos_purchase_requests',
  '/buyer/requests/new': 'kairos_create_purchase_request',
  '/buyer/negotiations': 'kairos_buyer_negotiations',
  '/buyer/orders': 'kairos_buyer_orders',
  '/buyer/suppliers': 'kairos_supplier_discovery',
  '/buyer/analytics': 'kairos_buyer_analytics',
  '/buyer/transactions': 'kairos_buyer_transactions',
  '/buyer/notifications': 'kairos_buyer_notifications',
  '/buyer/profile': 'kairos_buyer_profile',
  '/buyer/settings': 'kairos_buyer_settings',
  '/buyer/support': 'kairos_buyer_help_support',
  '/admin/dashboard': 'kairos_admin_dashboard',
  '/admin/users': 'kairos_user_management',
  '/admin/farmers': 'kairos_farmer_management',
  '/admin/buyers': 'kairos_buyer_management',
  '/admin/verification': 'kairos_user_verification',
  '/admin/crops': 'kairos_crop_management',
  '/admin/listings': 'kairos_listing_management',
  '/admin/marketplace': 'kairos_marketplace_monitoring',
  '/admin/transactions': 'kairos_transaction_management',
  '/admin/orders': 'kairos_order_management',
  '/admin/complaints': 'kairos_grievance_management',
  '/admin/reports': 'kairos_reports_analytics',
  '/admin/statistics': 'kairos_platform_statistics',
  '/admin/audit-log': 'kairos_reports_analytics',
  '/admin/notifications': 'kairos_admin_notifications',
  '/admin/profile': 'kairos_admin_profile',
  '/admin/settings': 'kairos_admin_settings',
}

const dynamicRouteScreens = [
  [/^\/farmer\/crops\/[^/]+\/edit$/, 'kairos_edit_crop'],
  [/^\/farmer\/crops\/[^/]+$/, 'kairos_crop_details'],
  [/^\/farmer\/listings\/[^/]+\/edit$/, 'kairos_edit_listing'],
  [/^\/farmer\/listings\/[^/]+$/, 'kairos_my_listings'],
  [/^\/farmer\/orders\/[^/]+$/, 'kairos_order_details'],
  [/^\/farmer\/logistics\/[^/]+$/, 'kairos_logistics_tracking'],
  [/^\/farmer\/buyers\/[^/]+$/, 'kairos_buyer_details'],
  [/^\/buyer\/requests\/[^/]+$/, 'kairos_purchase_requests'],
  [/^\/buyer\/orders\/[^/]+\/tracking$/, 'kairos_delivery_tracking'],
  [/^\/buyer\/orders\/[^/]+$/, 'kairos_buyer_order_details'],
  [/^\/buyer\/suppliers\/[^/]+$/, 'kairos_supplier_profile'],
  [/^\/buyer\/transactions\/[^/]+$/, 'kairos_buyer_transactions'],
  [/^\/admin\/users\/[^/]+$/, 'kairos_user_management'],
  [/^\/admin\/complaints\/[^/]+$/, 'kairos_complaint_details'],
]

const legacyHtmlRoutes = {
  'about/about.html': '/about',
  'admin-buyers/buyermanagement.html': '/admin/buyers',
  'admin-crops/cropmanagement.html': '/admin/crops',
  'admin-complaint-details/complaintdetails.html': '/admin/complaints/demo',
  'admin-dashboard/admindashboard.html': '/admin/dashboard',
  'admin-farmers/farmermanagement.html': '/admin/farmers',
  'admin-grievances/grievancemanagement.html': '/admin/complaints',
  'admin-listings/listingmanagement.html': '/admin/listings',
  'admin-marketplace/marketplacemonitoring.html': '/admin/marketplace',
  'admin-notifications/adminnotifications.html': '/admin/notifications',
  'admin-orders/ordermanagement.html': '/admin/orders',
  'admin-profile/adminprofile.html': '/admin/profile',
  'admin-reports/reportsanalytics.html': '/admin/reports',
  'admin-settings/adminsettings.html': '/admin/settings',
  'admin-statistics/platformstatistics.html': '/admin/statistics',
  'admin-transactions/transactionmanagement.html': '/admin/transactions',
  'admin-users/usermanagement.html': '/admin/users',
  'admin-verification/userverification.html': '/admin/verification',
  'buyer-advanced-search/advancedcropsearch.html': '/buyer/search/advanced',
  'buyer-analytics/buyeranalytics.html': '/buyer/analytics',
  'buyer-crop-details/cropdetails.html': '/buyer/search?screen=kairos_crop_details',
  'buyer-create-request/createpurchaserequest.html': '/buyer/requests/new',
  'buyer-dashboard/buyerdashboard.html': '/buyer/dashboard',
  'buyer-delivery-tracking/deliverytracking.html': '/buyer/orders/demo/tracking',
  'buyer-discover-crops/discovercrops.html': '/buyer/discover',
  'buyer-help-support/buyerhelpsupport.html': '/buyer/support',
  'buyer-marketplace/buyermarketplace.html': '/buyer/marketplace',
  'buyer-negotiations/buyernegotiations.html': '/buyer/negotiations',
  'buyer-notifications/buyernotifications.html': '/buyer/notifications',
  'buyer-order-details/buyerorderdetails.html': '/buyer/orders/demo',
  'buyer-orders/buyerorders.html': '/buyer/orders',
  'buyer-profile/buyerprofile.html': '/buyer/profile',
  'buyer-purchase-requests/purchaserequests.html': '/buyer/requests',
  'buyer-search-results/searchresults.html': '/buyer/search',
  'buyer-settings/buyersettings.html': '/buyer/settings',
  'buyer-supplier-discovery/supplierdiscovery.html': '/buyer/suppliers',
  'buyer-supplier-profile/supplierprofile.html': '/buyer/suppliers/demo',
  'buyer-transactions/buyertransactions.html': '/buyer/transactions',
  'contact-us/contactus.html': '/contact',
  'farmer-add-crop/addnewcrop.html': '/farmer/crops/new',
  'farmer-best-time/besttimetosell.html': '/farmer/market/sell-advisor',
  'farmer-buyer-details/buyerdetails.html': '/farmer/buyers/demo',
  'farmer-buyer-discovery/buyerdiscovery.html': '/farmer/buyers',
  'farmer-create-listing/createlisting.html': '/farmer/listings/new',
  'farmer-crops/mycrops.html': '/farmer/crops',
  'farmer-dashboard/farmerdashboard.html': '/farmer/dashboard',
  'farmer-edit-crop/editcrop.html': '/farmer/crops/demo-crop/edit',
  'farmer-edit-listing/editlisting.html': '/farmer/listings/demo-listing/edit',
  'farmer-grievances/grievancescomplaints.html': '/farmer/complaints',
  'farmer-help/farmerhelpsupport.html': '/farmer/support',
  'farmer-listings/mylistings.html': '/farmer/listings',
  'farmer-logistics/logisticstracking.html': '/farmer/logistics/demo',
  'farmer-market-prices/marketprices.html': '/farmer/market/prices',
  'farmer-marketplace/farmermarketplace.html': '/farmer/marketplace',
  'farmer-negotiations/farmernegotiations.html': '/farmer/negotiations',
  'farmer-notifications/farmernotifications.html': '/farmer/notifications',
  'farmer-order-details/farmerorderdetails.html': '/farmer/orders/demo',
  'farmer-orders/farmerorders.html': '/farmer/orders',
  'farmer-price-comparison/marketpricecomparison.html': '/farmer/market/compare',
  'farmer-price-forecasting/priceforecasting.html': '/farmer/market/forecast',
  'farmer-profile/farmerprofile.html': '/farmer/profile',
  'farmer-settings/farmersettings.html': '/farmer/settings',
  'farmer-voice-assistant/voiceassistant.html': '/farmer/voice-assistant',
  'features/features.html': '/features',
  'how-it-works/howitworks.html': '/how-it-works',
  'forgot-password/forgotpassword.html': '/auth/forgot-password',
  'landing/landingpage.html': '/',
  'login/login.html': '/auth/login',
  'market-insights/marketinsights.html': '/market-insights',
  'otp-verification/otpverification.html': '/auth/verify-otp',
  'registration/registration.html': '/auth/register',
  'role-selection/roleselection.html': '/auth/role-select',
}

const legacyBasenameRoutes = Object.entries(legacyHtmlRoutes).reduce((routes, [key, route]) => {
  const basename = key.split('/').pop()
  if (routes[basename] && routes[basename] !== route) {
    routes[basename] = null
  } else {
    routes[basename] = route
  }
  return routes
}, {})

export function resolveStitchScreen(pathname, search = '') {
  const requestedScreen = new URLSearchParams(search).get('screen')
  if (requestedScreen && /^kairos_[a-z0-9_]+$/.test(requestedScreen)) return requestedScreen
  if (routeScreens[pathname]) return routeScreens[pathname]
  return dynamicRouteScreens.find(([pattern]) => pattern.test(pathname))?.[1] ?? null
}

export function resolveLegacyHtmlRoute(href, screenId) {
  if (!href || href.startsWith('#') || /^(https?:|mailto:|tel:|javascript:)/i.test(href)) return null

  const segments = href.replace(/\\/g, '/').split('/').filter(Boolean)
  const basename = segments.at(-1)?.toLowerCase()
  if (!basename?.endsWith('.html')) return null

  const folder = segments.length > 1 ? segments.at(-2).toLowerCase() : ''
  const route = legacyHtmlRoutes[`${folder}/${basename}`] ?? legacyBasenameRoutes[basename]
  if (route) return route

  const currentRoute = Object.entries(routeScreens).find(([, id]) => id === screenId)?.[0]
  return currentRoute && basename === `${screenId.replace(/^kairos_/, '').replace(/_/g, '')}.html`
    ? currentRoute
    : null
}
