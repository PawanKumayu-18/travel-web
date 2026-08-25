import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { ProtectedRoute, AdminRoute } from '../components/common/RouteGuards';
import { PageLoader } from '../components/common/Loader';

// Every page is lazy-loaded so the initial bundle only ships the shell
// (Navbar/Footer/Layout) — each route's code downloads on demand.
const Home = lazy(() => import('../pages/Home'));
const Destinations = lazy(() => import('../pages/Destinations'));
const DestinationDetail = lazy(() => import('../pages/DestinationDetail'));
const Packages = lazy(() => import('../pages/Packages'));
const PackageDetail = lazy(() => import('../pages/PackageDetail'));
const Booking = lazy(() => import('../pages/Booking'));
const Payment = lazy(() => import('../pages/Payment'));
const PaymentSuccess = lazy(() => import('../pages/PaymentSuccess'));
const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));
const Profile = lazy(() => import('../pages/Profile'));
const MyBookings = lazy(() => import('../pages/MyBookings'));
const Contact = lazy(() => import('../pages/Contact'));
const NotFound = lazy(() => import('../pages/NotFound'));

const AdminLayout = lazy(() => import('../pages/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const AdminDestinations = lazy(() => import('../pages/admin/AdminDestinations'));
const AdminPackages = lazy(() => import('../pages/admin/AdminPackages'));
const AdminBookings = lazy(() => import('../pages/admin/AdminBookings'));
const AdminUsers = lazy(() => import('../pages/admin/AdminUsers'));

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:id" element={<DestinationDetail />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/packages/:id" element={<PackageDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Authenticated-only routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/packages/:id/book" element={<Booking />} />
            <Route path="/payment/:bookingId" element={<Payment />} />
            <Route path="/payment/success/:bookingId" element={<PaymentSuccess />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/profile/bookings" element={<MyBookings />} />
          </Route>

          {/* Admin-only routes */}
          <Route path="/admin" element={<AdminRoute />}>
            <Route element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="destinations" element={<AdminDestinations />} />
              <Route path="packages" element={<AdminPackages />} />
              <Route path="bookings" element={<AdminBookings />} />
              <Route path="users" element={<AdminUsers />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
