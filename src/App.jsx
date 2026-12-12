import React, { useEffect, lazy } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import ToastProvider from "./components/common/Toast";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import { hideInitialLoader, setLoaderStatus } from "./utils/appLoader";

// Page Transition Animation
import { AnimatePresence } from "framer-motion";
import LayoutWrapper from "./components/animation/LayoutWrapper";

// Home is loaded eagerly because it is the main landing page.
import Home from "./pages/Home";

// Every other page is split into its own chunk and loaded on demand, which
// keeps the first download small (admin and owner code is never sent to
// visitors who don't need it).
const Venues = lazy(() => import("./pages/Venues"));
const VenueDetail = lazy(() => import("./pages/VenueDetail"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Terms = lazy(() => import("./pages/Terms"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Profile = lazy(() => import("./pages/Profile"));

// Auth pages
const Login = lazy(() => import("./pages/auth/Login"));
const Register = lazy(() => import("./pages/auth/Register"));
const ForgotPassword = lazy(() => import("./pages/auth/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/auth/ResetPassword"));
const VerifyOtp = lazy(() => import("./pages/auth/VerifyOtp"));

// Owner pages
const OwnerDashboard = lazy(() => import("./pages/owner/Dashboard"));
const AddVenue = lazy(() => import("./pages/owner/AddVenue"));
const ManageVenues = lazy(() => import("./pages/owner/ManageVenues"));
const ManageBooking = lazy(() => import("./pages/owner/ManageBooking/ManageBooking"));

// Customer pages
const MyBookings = lazy(() => import("./pages/user/MyBookings"));

// Admin pages
const AdminDashboard = lazy(() => import("./pages/admin/Dashboard"));
const UserManagement = lazy(() => import("./pages/admin/UserManagement"));
const VenueApprovals = lazy(() => import("./pages/admin/VenueApprovals"));
const AdminBookings = lazy(() => import("./pages/admin/AdminBookings"));
const ContactManagement = lazy(() => import("./pages/admin/ContactManagement"));

/**
 * Signals that the app is ready. It removes the initial loader from index.html
 * once React has mounted and the saved session (if any) has been restored.
 */
function AppReadyGate() {
  const { loading } = useAuth();

  useEffect(() => {
    if (loading) {
      if (localStorage.getItem("token")) setLoaderStatus("Restoring your session…");
      return undefined;
    }
    // Wait for the first painted frame so the page is visible under the loader.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(hideInitialLoader);
    });
    return () => cancelAnimationFrame(frame);
  }, [loading]);

  return null;
}

/**
 * Scrolls to the top whenever the route changes, so each page starts from
 * the beginning. Skipped for #anchor links (e.g. the Terms table of contents).
 */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    // "instant" overrides the smooth scrolling set on <html> in index.css
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

function AppContent() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Helmet>
        <title>EventSpot - Event Venue Booking Platform</title>
        <meta
          name="description"
          content="EventSpot is an event venue booking platform. Discover, compare, and book banquet halls and event venues for weddings, corporate events, and celebrations."
        />
        <meta
          name="keywords"
          content="event venues, venue booking, banquet halls, wedding venues, corporate events, EventSpot, Swat Valley, Pakistan"
        />
      </Helmet>

      <ScrollToTop />
      <AppReadyGate />
      <Navbar />

      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route element={<LayoutWrapper />}>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/venues" element={<Venues />} />
              <Route path="/venue/:id" element={<VenueDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />

              {/* Auth Routes */}
              <Route path="/auth/login" element={<Login />} />
              <Route path="/auth/register" element={<Register />} />
              <Route path="/auth/forgot-password" element={<ForgotPassword />} />
              <Route path="/auth/reset-password" element={<ResetPassword />} />
              <Route path="/auth/verify-otp" element={<VerifyOtp />} />

              {/* Protected Routes */}
              <Route
                path="/profile"
                element={
                  <ProtectedRoute allowedRoles={["customer", "owner", "admin"]}>
                    <Profile />
                  </ProtectedRoute>
                }
              />

              {/* Owner Routes */}
              <Route
                path="/owner/dashboard"
                element={
                  <ProtectedRoute allowedRoles={["owner"]}>
                    <OwnerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/owner/add-venue"
                element={
                  <ProtectedRoute allowedRoles={["owner"]}>
                    <AddVenue />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/owner/manage-venues"
                element={
                  <ProtectedRoute allowedRoles={["owner"]}>
                    <ManageVenues />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/owner/booking"
                element={
                  <ProtectedRoute allowedRoles={["owner"]}>
                    <ManageBooking />
                  </ProtectedRoute>
                }
              />

              {/* User Routes */}
              <Route
                path="/my-bookings"
                element={
                  <ProtectedRoute allowedRoles={["customer"]}>
                    <MyBookings />
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <UserManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/approvals"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <VenueApprovals />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/bookings"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <AdminBookings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/contacts"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <ContactManagement />
                  </ProtectedRoute>
                }
              />
            </Route>
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
      <ToastProvider />
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <AuthProvider>
          <Router>
            <AppContent />
          </Router>
        </AuthProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
