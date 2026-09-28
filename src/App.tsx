import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import { DashboardLayout } from "./components/layout/DashboardLayout";

// Public Pages
import { Home } from "./pages/Home";
import { Destinations } from "./pages/Destinations";
import { DestinationDetail } from "./pages/DestinationDetail";
import { Tours } from "./pages/Tours";
import { TourDetail } from "./pages/TourDetail";
import { Activities } from "./pages/Activities";
import { Hotels } from "./pages/Hotels";
import { Blog } from "./pages/Blog";
import { BlogDetail } from "./pages/BlogDetail";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Booking } from "./pages/Booking";
import { BookingSuccess } from "./pages/BookingSuccess";
import { TripPlanner } from "./pages/TripPlanner";
import { Wishlist } from "./pages/Wishlist";

// Auth & Dashboard Pages
import { Login } from "./pages/auth/Login";
import { Register } from "./pages/auth/Register";
import { ForgotPassword } from "./pages/auth/ForgotPassword";
import { DashboardOverview } from "./pages/dashboard/DashboardOverview";
import { DashboardBookings } from "./pages/dashboard/DashboardBookings";
import { DashboardWishlist } from "./pages/dashboard/DashboardWishlist";
import { DashboardProfile } from "./pages/dashboard/DashboardProfile";
import { DashboardSettings } from "./pages/dashboard/DashboardSettings";
import { NotFound } from "./pages/NotFound";
import { ProtectedRoute } from "./components/common/ProtectedRoute";
import { useAuthStore } from "./stores/useAuthStore";

export function App() {
  const { initAuth } = useAuthStore();

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          {/* Public Discovery Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:slug" element={<DestinationDetail />} />
          <Route path="/tours" element={<Tours />} />
          <Route path="/tours/:slug" element={<TourDetail />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Booking & Itinerary Routes */}
          <Route path="/booking/:tourId" element={<Booking />} />
          <Route path="/booking/success" element={<BookingSuccess />} />
          <Route path="/trip-planner" element={<TripPlanner />} />
          <Route path="/wishlist" element={<Wishlist />} />

          {/* Authentication Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Protected / User Dashboard Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardOverview />} />
            <Route path="bookings" element={<DashboardBookings />} />
            <Route path="wishlist" element={<DashboardWishlist />} />
            <Route path="trip-planner" element={<TripPlanner />} />
            <Route path="profile" element={<DashboardProfile />} />
            <Route path="settings" element={<DashboardSettings />} />
          </Route>

          {/* 404 Catch All */}
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
