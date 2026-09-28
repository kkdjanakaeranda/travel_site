import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Compass, Calendar, Heart, MapPin, ArrowRight, ShieldCheck, Clock, TrendingUp } from "lucide-react";
import { useAuthStore } from "../../stores/useAuthStore";
import { useWishlistStore } from "../../stores/useWishlistStore";
import { bookingService } from "../../services/bookingService";
import { Booking } from "../../types";
import { formatPrice } from "../../utils/formatters";
import { Button } from "../../components/common/Button";

export const DashboardOverview: React.FC = () => {
  const { user } = useAuthStore();
  const { totalWishlistCount } = useWishlistStore();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const data = user?.id ? await bookingService.getUserBookings(user.id, isAdmin) : [];
      setBookings(data);
      setLoading(false);
    };
    fetch();
  }, [user, isAdmin]);

  const destinationsCount = new Set(bookings.map((b) => b.location)).size;
  const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
  const upcomingBooking = bookings.find((b) => b.status === "Confirmed") || bookings[0];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-teal-900 to-[#0F766E] rounded-3xl p-8 text-white relative overflow-hidden shadow-soft-md">
        <div className="relative z-10 max-w-xl">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-300 block mb-1">
            {isAdmin ? "Admin Operations Command" : "Explorer Hub"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-display">Welcome back, {user?.name || "Traveler"}</h2>
          <p className="text-xs sm:text-sm text-teal-100 mt-2 leading-relaxed">
            {isAdmin
              ? "Overseeing all platform reservations, customer bookings, and expedition revenues in real-time."
              : "Your next expedition is on the horizon. Manage your departures, customize day-by-day itineraries, or discover new secret sanctuaries."}
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Link to="/tours"><Button variant="accent" size="sm" className="font-bold">Browse New Expeditions</Button></Link>
            <Link to="/trip-planner"><Button variant="outline" size="sm" className="bg-white/10 hover:bg-white/20 text-white border-white/20">Custom Trip Planner</Button></Link>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-soft-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#0F766E] flex items-center justify-center shrink-0">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-bold text-slate-900">{bookings.length}</span>
            <p className="text-xs text-slate-500 font-medium">
              {isAdmin ? "Total Platform Bookings" : "Total Bookings"}
            </p>
          </div>
        </div>

        {isAdmin ? (
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-soft-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-bold text-slate-900">{formatPrice(totalRevenue)}</span>
              <p className="text-xs text-slate-500 font-medium">Platform Gross Revenue</p>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-soft-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-sky-50 text-[#0284C7] flex items-center justify-center shrink-0">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-bold text-slate-900">{totalWishlistCount()}</span>
              <p className="text-xs text-slate-500 font-medium">Saved Experiences</p>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-soft-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#F59E0B] flex items-center justify-center shrink-0">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-bold text-slate-900">{destinationsCount}</span>
            <p className="text-xs text-slate-500 font-medium">Destinations Booked</p>
          </div>
        </div>
      </div>

      {/* Upcoming Trip Feature Card */}
      {upcomingBooking ? (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E] flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> {isAdmin ? "Latest Platform Scheduled Departure" : "Next Upcoming Departure"}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              {upcomingBooking.status}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 items-center">
            <img
              src={upcomingBooking.tourImage}
              alt={upcomingBooking.tourTitle}
              className="w-full sm:w-44 aspect-[4/3] rounded-2xl object-cover"
            />
            <div className="flex-1 space-y-2 text-center sm:text-left">
              <h3 className="text-lg font-bold text-slate-900">{upcomingBooking.tourTitle}</h3>
              <p className="text-xs text-slate-500 flex items-center justify-center sm:justify-start gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#0F766E]" /> {upcomingBooking.location}
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-600 pt-2">
                <span>Date: <strong>{upcomingBooking.travelDate}</strong></span>
                <span>Guests: <strong>{upcomingBooking.travellers?.adults ?? (upcomingBooking as any).adults ?? 1} Adults</strong></span>
                <span>Ref: <strong className="font-mono text-slate-800">{upcomingBooking.bookingNumber}</strong></span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xl font-bold text-[#0F766E] block mb-2">{formatPrice(upcomingBooking.totalAmount)}</span>
              <Link to="/dashboard/bookings">
                <Button variant="outline" size="sm">Manage Booking</Button>
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-soft-sm text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-teal-50 text-[#0F766E] flex items-center justify-center mx-auto">
            <Compass className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No Active Expeditions Scheduled</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Ready to set off on your next journey? Browse our handcrafted tours or build a day-by-day custom itinerary.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link to="/tours"><Button variant="primary" size="sm" className="font-semibold">Browse Available Tours</Button></Link>
            <Link to="/trip-planner"><Button variant="outline" size="sm" className="font-semibold">Custom Trip Planner</Button></Link>
          </div>
        </div>
      )}
    </div>
  );
};
