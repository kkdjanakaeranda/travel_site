import React from "react";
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

  const isAdmin = user?.role === "admin";

  const navItems = [
    { label: isAdmin ? "Admin Overview" : "Overview", path: "/dashboard", icon: Compass, end: true },
    { label: isAdmin ? "All Platform Bookings" : "My Bookings", path: "/dashboard/bookings", icon: Calendar },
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
            src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(user?.name || "Traveler")}`}
            alt={user?.name || "User profile"}
            className="w-20 h-20 rounded-2xl object-cover border-4 border-teal-50 shadow-soft-sm bg-slate-100"
          />
          <div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <h1 className="text-2xl font-bold font-display text-slate-900">{user?.name || "Traveler"}</h1>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                  isAdmin
                    ? "bg-amber-100 text-amber-900 border border-amber-300 font-bold"
                    : "bg-teal-50 text-[#0F766E] border border-teal-200"
                }`}
              >
                {isAdmin ? "Platform Admin" : (user?.role || "Member")}
              </span>
            </div>
            <p className="text-sm text-slate-500 mt-1">{user?.email}</p>
            <p className="text-xs text-slate-400 mt-0.5">Member since {user?.joinedDate || "Recently Joined"}</p>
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
