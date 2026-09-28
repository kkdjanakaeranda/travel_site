import React, { useState, useEffect } from "react";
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
              to="/wishlist"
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
              {isAuthenticated && user ? (
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <div className="flex items-center gap-3 px-3 py-2 bg-slate-50 rounded-xl">
                    <img
                      src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(user.name)}`}
                      alt={user.name}
                      className="w-9 h-9 rounded-full object-cover border border-[#0F766E]"
                    />
                    <div className="overflow-hidden">
                      <p className="text-xs font-bold text-slate-900 truncate">{user.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                    </div>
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
                    to="/wishlist"
                    className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl hover:bg-slate-50 text-slate-700"
                  >
                    <Heart className="w-4 h-4 text-rose-500" /> Saved Wishlist
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-rose-600 rounded-xl bg-rose-50 hover:bg-rose-100 transition-colors"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2 pt-2">
                  <Link to="/login">
                    <Button variant="primary" className="w-full justify-center">
                      Sign In to Account
                    </Button>
                  </Link>
                  <Link to="/register">
                    <Button variant="outline" className="w-full justify-center">
                      Create an Account
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
