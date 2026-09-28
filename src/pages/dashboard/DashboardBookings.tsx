import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Calendar, MapPin, Download, XCircle, ArrowRight } from "lucide-react";
import { bookingService } from "../../services/bookingService";
import { Booking } from "../../types";
import { formatPrice } from "../../utils/formatters";
import { Button } from "../../components/common/Button";
import { LoadingSpinner } from "../../components/common/LoadingSpinner";
import { EmptyState } from "../../components/common/EmptyState";
import { ImageWithFallback } from "../../components/common/ImageWithFallback";
import { useAuthStore } from "../../stores/useAuthStore";
import { useToastStore } from "../../stores/useToastStore";
import { downloadBookingReceipt } from "../../utils/receiptGenerator";

export const DashboardBookings: React.FC = () => {
  const { user } = useAuthStore();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToastStore();
  const navigate = useNavigate();
  const isAdmin = user?.role === "admin";

  const fetchBookings = async () => {
    setLoading(true);
    const data = user?.id ? await bookingService.getUserBookings(user.id, isAdmin) : [];
    setBookings(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchBookings();
  }, [user, isAdmin]);

  const handleCancel = async (id: string) => {
    if (!window.confirm("Are you sure you wish to cancel this reservation?")) return;
    try {
      await bookingService.cancelBooking(id);
      addToast("Reservation cancelled successfully.", "info");
      fetchBookings();
    } catch {
      addToast("Failed to cancel reservation.", "error");
    }
  };

  if (loading) return <LoadingSpinner text="Loading reservations..." />;

  if (bookings.length === 0) {
    return (
      <EmptyState
        title={isAdmin ? "No Platform Bookings Found" : "No Bookings Found"}
        description={
          isAdmin
            ? "No traveler reservations have been placed on the platform database yet."
            : "You have not booked any expeditions yet. Discover your next journey across Sri Lanka or global sanctuaries."
        }
        actionText="Browse Tours"
        onAction={() => navigate("/tours")}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-2 border-b border-slate-200">
        <div>
          <h2 className="text-xl font-bold font-display text-slate-900">
            {isAdmin ? "All Platform Reservations" : "My Expeditions & Bookings"}
          </h2>
          <p className="text-xs text-slate-500">
            {isAdmin
              ? "Oversee and manage customer bookings submitted across the WanderLuxe platform."
              : "Track departure dates, guest numbers, and vouchers."}
          </p>
        </div>
        <span className="text-xs font-semibold text-slate-600">{bookings.length} reservations</span>
      </div>

      <div className="space-y-4">
        {bookings.map((b) => (
          <div
            key={b.id}
            className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft-sm flex flex-col md:flex-row items-center gap-6 justify-between"
          >
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left w-full md:w-auto">
              <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                <ImageWithFallback src={b.tourImage} alt={b.tourTitle} className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 justify-center sm:justify-start">
                  <span className="font-mono text-xs font-bold text-slate-400">{b.bookingNumber}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      b.status === "Confirmed"
                        ? "bg-teal-50 text-teal-700 border border-teal-200"
                        : b.status === "Completed"
                        ? "bg-slate-100 text-slate-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {b.status}
                  </span>
                  {isAdmin && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                      Traveler: {(b.travellerDetails as any)?.firstName ? `${(b.travellerDetails as any).firstName} ${(b.travellerDetails as any).lastName}` : (b as any).user?.name || "Guest"}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-bold text-slate-900">{b.tourTitle}</h3>
                <p className="text-xs text-slate-500 flex items-center justify-center sm:justify-start gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#0F766E]" /> {b.travelDate} • {b.travellers?.adults ?? (b as any).adults ?? 1} Adults
                </p>
              </div>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end justify-between w-full md:w-auto gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
              <span className="text-xl font-bold text-slate-900">{formatPrice(b.totalAmount)}</span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    downloadBookingReceipt(b);
                    addToast("Receipt voucher downloaded successfully!", "success");
                  }}
                  className="gap-1 text-xs"
                >
                  <Download className="w-3.5 h-3.5" /> Receipt
                </Button>
                {b.status === "Confirmed" && (
                  <button
                    onClick={() => handleCancel(b.id)}
                    className="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition-colors"
                    title="Cancel Booking"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
