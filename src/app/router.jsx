import { createBrowserRouter } from 'react-router-dom'
import { PublicLayout } from '../layouts/PublicLayout.jsx'
import { AuthLayout } from '../layouts/AuthLayout.jsx'
import { FarmerLayout } from '../layouts/FarmerLayout.jsx'
import { BuyerLayout } from '../layouts/BuyerLayout.jsx'
import { AdminLayout } from '../layouts/AdminLayout.jsx'
import { ProtectedRoute, PublicOnlyRoute } from './RouteGuards.jsx'
import { LandingPage } from '../features/public/LandingPage.jsx'
import { FoundationPage } from '../features/public/FoundationPage.jsx'
import { LoginPage } from '../features/auth/LoginPage.jsx'
import { AuthFoundationPage } from '../features/auth/AuthFoundationPage.jsx'
import { WorkspaceFoundationPage } from '../features/shared/WorkspaceFoundationPage.jsx'
import { NotFoundPage } from '../features/shared/NotFoundPage.jsx'

const workspace = (title) => <WorkspaceFoundationPage title={title} />

export const router = createBrowserRouter([
  {
    errorElement: <NotFoundPage />,
    children: [
      {
        element: <PublicLayout />,
        children: [
          { index: true, element: <LandingPage /> },
          { path: 'features', element: <FoundationPage title="Features" description="The KAIROS feature foundation follows the approved Bright Botanical SaaS design." /> },
          { path: 'how-it-works', element: <FoundationPage title="How it works" description="A clear view of how KAIROS connects crop listings, market intelligence, and verified buyers." /> },
          { path: 'market-insights', element: <FoundationPage title="Market insights" description="Explore market trends and forecasts. Screen values are illustrative and are not connected to live market services." /> },
          { path: 'about', element: <FoundationPage title="About KAIROS" description="Agricultural market intelligence and verified buyer connections for Indian farming communities." /> },
          { path: 'contact', element: <FoundationPage title="Contact us" description="Contact functionality can be connected without changing the public layout." /> },
          { path: 'privacy', element: <FoundationPage title="Privacy policy" description="KAIROS legal information." /> },
          { path: 'terms', element: <FoundationPage title="Terms of service" description="KAIROS legal information." /> },
        ],
      },
      {
        element: <PublicOnlyRoute />,
        children: [{
          element: <AuthLayout />,
          children: [
            { path: 'auth/login', element: <LoginPage /> },
            { path: 'auth/role-select', element: <AuthFoundationPage title="Select your role" message="Choose the KAIROS workspace that fits your agricultural business." /> },
            { path: 'auth/register', element: <AuthFoundationPage title="Create account" message="Create a KAIROS account to begin the farmer or buyer onboarding journey." /> },
            { path: 'auth/forgot-password', element: <AuthFoundationPage title="Forgot password" message="Password recovery requires an approved backend contract." /> },
            { path: 'auth/verify-otp', element: <AuthFoundationPage title="OTP verification" message="OTP verification is prepared without simulated authentication." /> },
            { path: 'auth/reset-password', element: <AuthFoundationPage title="Reset password" message="Reset completion is reserved for backend recovery flow integration." /> },
            { path: 'auth/verification-status', element: <AuthFoundationPage title="Verification status" message="KYC and account verification states remain provider-neutral." /> },
            { path: 'auth/session-expired', element: <AuthFoundationPage title="Session expired" message="Sign in again when the authenticated backend session becomes unavailable." /> },
          ],
        }],
      },
      {
        element: <ProtectedRoute role="farmer" />,
        children: [{
          element: <FarmerLayout />,
          children: [
            { path: 'farmer/dashboard', element: workspace('Farmer dashboard') },
            { path: 'farmer/crops', element: workspace('My crops') },
            { path: 'farmer/crops/new', element: workspace('Add crop') },
            { path: 'farmer/crops/:cropId', element: workspace('Crop details') },
            { path: 'farmer/crops/:cropId/edit', element: workspace('Edit crop') },
            { path: 'farmer/market/prices', element: workspace('Market prices') },
            { path: 'farmer/market/compare', element: workspace('Market price comparison') },
            { path: 'farmer/market/forecast', element: workspace('Price forecasting') },
            { path: 'farmer/market/sell-advisor', element: workspace('Best time to sell') },
            { path: 'farmer/market/search', element: workspace('Advanced crop search') },
            { path: 'farmer/marketplace', element: workspace('Farmer marketplace') },
            { path: 'farmer/listings', element: workspace('My listings') },
            { path: 'farmer/listings/new', element: workspace('Create listing') },
            { path: 'farmer/listings/:listingId', element: workspace('Listing details') },
            { path: 'farmer/listings/:listingId/edit', element: workspace('Edit listing') },
            { path: 'farmer/orders', element: workspace('Farmer orders') },
            { path: 'farmer/orders/:orderId', element: workspace('Farmer order details') },
            { path: 'farmer/negotiations', element: workspace('Negotiations') },
            { path: 'farmer/logistics/:orderId', element: workspace('Logistics tracking') },
            { path: 'farmer/buyers', element: workspace('Buyer discovery') },
            { path: 'farmer/buyers/:buyerId', element: workspace('Buyer details') },
            { path: 'farmer/voice-assistant', element: workspace('Voice assistant') },
            { path: 'farmer/notifications', element: workspace('Notifications') },
            { path: 'farmer/profile', element: workspace('Farmer profile') },
            { path: 'farmer/settings', element: workspace('Farmer settings') },
            { path: 'farmer/support', element: workspace('Help and support') },
            { path: 'farmer/complaints', element: workspace('Grievances and complaints') },
            { path: 'farmer/transactions', element: workspace('Transaction history') },
          ],
        }],
      },
      {
        element: <ProtectedRoute role="buyer" />,
        children: [{
          element: <BuyerLayout />,
          children: [
            { path: 'buyer/dashboard', element: workspace('Buyer dashboard') },
            { path: 'buyer/discover', element: workspace('Discover crops') },
            { path: 'buyer/search', element: workspace('Search results') },
            { path: 'buyer/search/advanced', element: workspace('Advanced crop search') },
            { path: 'buyer/marketplace', element: workspace('Buyer marketplace') },
            { path: 'buyer/requests', element: workspace('Purchase requests') },
            { path: 'buyer/requests/new', element: workspace('Create purchase request') },
            { path: 'buyer/requests/:requestId', element: workspace('Purchase request details') },
            { path: 'buyer/negotiations', element: workspace('Negotiations') },
            { path: 'buyer/orders', element: workspace('Purchase orders') },
            { path: 'buyer/orders/:orderId', element: workspace('Buyer order details') },
            { path: 'buyer/orders/:orderId/tracking', element: workspace('Delivery tracking') },
            { path: 'buyer/suppliers', element: workspace('Supplier discovery') },
            { path: 'buyer/suppliers/:supplierId', element: workspace('Supplier profile') },
            { path: 'buyer/analytics', element: workspace('Buyer analytics') },
            { path: 'buyer/transactions', element: workspace('Buyer transactions') },
            { path: 'buyer/transactions/:transactionId', element: workspace('Transaction details') },
            { path: 'buyer/notifications', element: workspace('Notifications') },
            { path: 'buyer/profile', element: workspace('Buyer profile') },
            { path: 'buyer/settings', element: workspace('Buyer settings') },
            { path: 'buyer/support', element: workspace('Help and support') },
          ],
        }],
      },
      {
        element: <ProtectedRoute role="admin" />,
        children: [{
          element: <AdminLayout />,
          children: [
            { path: 'admin/dashboard', element: workspace('Admin overview') },
            { path: 'admin/users', element: workspace('User management') },
            { path: 'admin/users/:userId', element: workspace('User details') },
            { path: 'admin/farmers', element: workspace('Farmer management') },
            { path: 'admin/buyers', element: workspace('Buyer management') },
            { path: 'admin/verification', element: workspace('User verification') },
            { path: 'admin/crops', element: workspace('Crop management') },
            { path: 'admin/listings', element: workspace('Listing management') },
            { path: 'admin/marketplace', element: workspace('Marketplace monitoring') },
            { path: 'admin/transactions', element: workspace('Transaction management') },
            { path: 'admin/orders', element: workspace('Order management') },
            { path: 'admin/complaints', element: workspace('Grievance management') },
            { path: 'admin/complaints/:complaintId', element: workspace('Complaint details') },
            { path: 'admin/reports', element: workspace('Reports and analytics') },
            { path: 'admin/statistics', element: workspace('Platform statistics') },
            { path: 'admin/audit-log', element: workspace('Audit log') },
            { path: 'admin/notifications', element: workspace('Admin notifications') },
            { path: 'admin/profile', element: workspace('Admin profile') },
            { path: 'admin/settings', element: workspace('Admin settings') },
          ],
        }],
      },
      { path: '403', element: <NotFoundPage unauthorized /> },
      { path: 'offline', element: <NotFoundPage unauthorized={false} /> },
      { path: '500', element: <NotFoundPage /> },
      { path: 'maintenance', element: <FoundationPage title="Maintenance" description="The application is temporarily unavailable." /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
