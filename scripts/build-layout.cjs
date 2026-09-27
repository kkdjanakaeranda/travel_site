const fs = require("fs");
const path = require("path");

// 1. ScrollToTop.tsx
const scrollToTopCode = `import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
};
`;

// 2. Navbar.tsx
const navbarCode = `import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  Compass,
  Heart,
  Search,
  User as UserIcon,
  Menu,
  X,
  MapPin,
  Calendar,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { useWishlistStore } from "../../stores/useWishlistStore";
import { useAuthStore } from "../../stores/useAuthStore";
import { Button } from "../common/Button";
import { cn } from "../../utils/cn";

interface NavbarProps {
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const { totalWishlistCount } = useWishlistStore();
  const { user, isAuthenticated, logout } = useAuthStore();
  const wishlistCount = totalWishlistCount();

  const navigate = useNavigate();
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: "Tours", path: "/tours" },
    { name: "Activities", path: "/activities" },
    { name: "Hotels", path: "/hotels" },
    { name: "Blog", path: "/blog" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const handleLogout = async () => {
    await logout();
    setUserDropdownOpen(false);
    navigate("/");
  };

  const isTransparent = isHomePage && !isScrolled;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        isTransparent
          ? "bg-gradient-to-b from-black/60 via-black/20 to-transparent text-white py-4"
          : "bg-white/95 backdrop-blur-md text-slate-800 shadow-soft-sm py-3 border-b border-slate-100"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group focus-visible:outline-none">
            <div className="w-10 h-10 rounded-xl bg-[#0F766E] flex items-center justify-center text-white shadow-soft-sm group-hover:scale-105 transition-transform">
              <Compass className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <span className={cn("text-xl font-bold font-display tracking-tight", isTransparent ? "text-white" : "text-slate-900")}>
                Wander<span className="text-[#F59E0B]">Luxe</span>
              </span>
              <span className={cn("hidden sm:block text-[9px] uppercase tracking-widest -mt-1 font-semibold", isTransparent ? "text-slate-200" : "text-[#0F766E]")}>
                Journeys & Expeditions
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  cn(
                    "text-sm font-medium transition-colors hover:text-[#F59E0B] focus-visible:outline-none",
                    isActive
                      ? "text-[#F59E0B] font-semibold"
                      : isTransparent
                      ? "text-slate-100 hover:text-white"
                      : "text-slate-600 hover:text-[#0F766E]"
                  )
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Action Icons & CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              aria-label="Search destinations and tours"
              className={cn(
                "p-2 rounded-full transition-colors focus-visible:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center",
                isTransparent ? "hover:bg-white/10 text-white" : "hover:bg-slate-100 text-slate-700"
              )}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Icon */}
            <Link
              to="/dashboard/wishlist"
              aria-label="View saved wishlist"
              className={cn(
                "relative p-2 rounded-full transition-colors focus-visible:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center",
                isTransparent ? "hover:bg-white/10 text-white" : "hover:bg-slate-100 text-slate-700"
              )}
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#F59E0B] text-slate-900 text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* User Dropdown / Login */}
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className={cn(
                    "flex items-center gap-2 p-1.5 rounded-full transition-colors focus-visible:outline-none min-h-[44px]",
                    isTransparent ? "hover:bg-white/10 text-white" : "hover:bg-slate-100 text-slate-700"
                  )}
                >
                  <img
                    src={user.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80"}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover border-2 border-[#0F766E]"
                  />
                  <ChevronDown className="w-3.5 h-3.5 hidden sm:block" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white p-2 shadow-soft-xl border border-slate-100 text-slate-800 animate-slide-up z-50">
                    <div className="px-3 py-2 border-b border-slate-100 mb-1">
                      <p className="text-xs font-bold text-slate-900 truncate">{user.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                    </div>
                    <Link
                      to="/dashboard"
                      className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl hover:bg-slate-50 text-slate-700"
                    >
                      <Compass className="w-4 h-4 text-[#0F766E]" /> Dashboard Overview
                    </Link>
                    <Link
                      to="/dashboard/bookings"
                      className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl hover:bg-slate-50 text-slate-700"
                    >
                      <Calendar className="w-4 h-4 text-[#0284C7]" /> My Bookings
                    </Link>
                    <Link
                      to="/dashboard/wishlist"
                      className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl hover:bg-slate-50 text-slate-700"
                    >
                      <Heart className="w-4 h-4 text-rose-500" /> My Saved Wishlist
                    </Link>
                    <Link
                      to="/dashboard/profile"
                      className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl hover:bg-slate-50 text-slate-700"
                    >
                      <UserIcon className="w-4 h-4 text-slate-500" /> Account Profile
                    </Link>
                    <div className="border-t border-slate-100 my-1 pt-1">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-rose-600 rounded-xl hover:bg-rose-50"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className={cn(
                  "hidden sm:flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl border transition-all",
                  isTransparent
                    ? "border-white/30 text-white hover:bg-white/10"
                    : "border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                )}
              >
                <UserIcon className="w-3.5 h-3.5" /> Log In
              </Link>
            )}

            {/* Plan Your Trip CTA */}
            <Link to="/trip-planner" className="hidden md:inline-flex">
              <Button variant="accent" size="sm" className="font-semibold shadow-soft-sm">
                Plan Your Trip
              </Button>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className={cn(
                "lg:hidden p-2 rounded-xl transition-colors focus-visible:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center",
                isTransparent ? "text-white hover:bg-white/10" : "text-slate-800 hover:bg-slate-100"
              )}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-out Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] bg-white border-b border-slate-200 shadow-soft-xl max-h-[85vh] overflow-y-auto p-5 animate-slide-up text-slate-800">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  cn(
                    "px-4 py-3 rounded-xl text-base font-semibold transition-colors flex items-center justify-between min-h-[44px]",
                    isActive ? "bg-teal-50 text-[#0F766E]" : "hover:bg-slate-50 text-slate-700"
                  )
                }
              >
                <span>{link.name}</span>
                <ChevronDown className="w-4 h-4 -rotate-90 text-slate-400" />
              </NavLink>
            ))}

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
              <Link to="/trip-planner">
                <Button variant="accent" className="w-full justify-center">
                  Plan Your Custom Trip
                </Button>
              </Link>
              {!isAuthenticated && (
                <Link to="/login">
                  <Button variant="outline" className="w-full justify-center">
                    Sign In to Account
                  </Button>
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
`;

// 3. Footer.tsx
const footerCode = `import React from "react";
import { Link } from "react-router-dom";
import { Compass, Mail, Phone, MapPin, Send, Instagram, Facebook, Youtube, Twitter } from "lucide-react";
import { Button } from "../common/Button";
import { useToastStore } from "../../stores/useToastStore";

export const Footer: React.FC = () => {
  const { addToast } = useToastStore();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    addToast("Thank you for subscribing to our luxury travel dispatches!", "success");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <footer className="bg-[#0F172A] text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#0F766E] flex items-center justify-center text-white">
                <Compass className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold font-display tracking-tight text-white">
                Wander<span className="text-[#F59E0B]">Luxe</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Curating exceptional, sustainable, and unforgettable journeys across Sri Lanka and the world's most breathtaking wilderness and cultural sanctuaries.
            </p>
            <div className="space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#0F766E]" /> Galle Face Terrace, Colombo 03, Sri Lanka
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#0F766E]" /> +94 11 234 5678 / +1 (800) 555-LUXE
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#0F766E]" /> expeditions@wanderluxe.com
              </p>
            </div>
          </div>

          {/* Explore Col */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/destinations" className="hover:text-white transition-colors">Destinations</Link></li>
              <li><Link to="/tours" className="hover:text-white transition-colors">Curated Tours</Link></li>
              <li><Link to="/activities" className="hover:text-white transition-colors">Activities & Sports</Link></li>
              <li><Link to="/hotels" className="hover:text-white transition-colors">Boutique Hotels</Link></li>
              <li><Link to="/trip-planner" className="hover:text-white transition-colors">Trip Planner</Link></li>
            </ul>
          </div>

          {/* Company Col */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Our Story</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Travel Magazine</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Concierge</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Sustainability Pledge</Link></li>
            </ul>
          </div>

          {/* Newsletter Col */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Newsletter
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Receive secret itineraries, seasonal offers, and travel inspiration directly.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="w-full rounded-xl bg-slate-800/80 border border-slate-700 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#0F766E] focus:ring-1 focus:ring-teal-500"
                />
              </div>
              <Button type="submit" variant="primary" size="sm" className="w-full justify-center">
                <Send className="w-3.5 h-3.5 mr-1.5" /> Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Socials & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} WanderLuxe Travel Ltd. All rights reserved. Registered Ceylon Tour Operator.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-white transition-colors p-1">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-white transition-colors p-1">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-white transition-colors p-1">
              <Youtube className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter / X" className="hover:text-white transition-colors p-1">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
`;

// 4. MainLayout.tsx with Search Modal, WhatsApp Float, and Back-to-Top
const mainLayoutCode = `import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ScrollToTop } from "./ScrollToTop";
import { ToastContainer } from "../common/ToastContainer";
import { SearchModal } from "../travel/SearchModal";
import { MessageCircle, ArrowUp } from "lucide-react";

export const MainLayout: React.FC = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-800">
      <ScrollToTop />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      
      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <ToastContainer />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Floating WhatsApp Action Button */}
      <a
        href="https://wa.me/94771234567?text=Hello%20WanderLuxe%2C%20I%20would%20like%20to%20inquire%20about%20a%20tour"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with our travel concierge on WhatsApp"
        className="fixed bottom-6 left-6 z-40 w-13 h-13 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-soft-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-emerald-600 min-h-[48px] min-w-[48px]"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-white hover:bg-slate-50 text-slate-700 shadow-soft-md border border-slate-200 flex items-center justify-center hover:scale-105 active:scale-95 transition-all min-h-[44px] min-w-[44px]"
        >
          <ArrowUp className="w-5 h-5 text-[#0F766E]" />
        </button>
      )}
    </div>
  );
};
`;

// 5. DashboardLayout.tsx
const dashboardLayoutCode = `import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Compass,
  Calendar,
  Heart,
  Map,
  User,
  Settings,
  LogOut,
} from "lucide-react";
import { useAuthStore } from "../../stores/useAuthStore";
import { cn } from "../../utils/cn";

export const DashboardLayout: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const navItems = [
    { label: "Overview", path: "/dashboard", icon: Compass, end: true },
    { label: "My Bookings", path: "/dashboard/bookings", icon: Calendar },
    { label: "Saved Wishlist", path: "/dashboard/wishlist", icon: Heart },
    { label: "Custom Trips", path: "/dashboard/trip-planner", icon: Map },
    { label: "Profile", path: "/dashboard/profile", icon: User },
    { label: "Account Settings", path: "/dashboard/settings", icon: Settings },
  ];

  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Profile Snippet */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft-sm mb-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5 text-center sm:text-left">
          <img
            src={user?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80"}
            alt={user?.name || "User profile"}
            className="w-20 h-20 rounded-2xl object-cover border-4 border-teal-50 shadow-soft-sm"
          />
          <div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <h1 className="text-2xl font-bold font-display text-slate-900">{user?.name || "Adventurer"}</h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-[#0F766E] border border-teal-200">
                Explorer
              </span>
            </div>
            <p className="text-sm text-slate-500 mt-1">{user?.email || "wanderer@wanderluxe.com"}</p>
            <p className="text-xs text-slate-400 mt-0.5">Member since {user?.joinedDate || "2025"}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-1">
          <nav className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-soft-sm space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors min-h-[44px]",
                    isActive
                      ? "bg-[#0F766E] text-white shadow-soft-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  )
                }
              >
                <item.icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            ))}
            <div className="pt-2 border-t border-slate-100 mt-2">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors min-h-[44px]"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                <span>Log Out</span>
              </button>
            </div>
          </nav>
        </aside>

        {/* Dashboard Main View Area */}
        <div className="lg:col-span-3">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
`;

fs.writeFileSync(path.resolve(__dirname, "../src/components/layout/ScrollToTop.tsx"), scrollToTopCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/layout/Navbar.tsx"), navbarCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/layout/Footer.tsx"), footerCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/layout/MainLayout.tsx"), mainLayoutCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/layout/DashboardLayout.tsx"), dashboardLayoutCode, "utf8");

console.log("All layout components built successfully in src/components/layout/!");
