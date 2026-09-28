import React, { useState, useEffect } from "react";
import { useLocation, useSearchParams, Link } from "react-router-dom";
import { CheckCircle2, Download, ArrowRight, Home } from "lucide-react";
import { Booking } from "../types";
import { formatPrice } from "../utils/formatters";
import { Button } from "../components/common/Button";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { useToastStore } from "../stores/useToastStore";
import { useAuthStore } from "../stores/useAuthStore";
import { bookingService } from "../services/bookingService";
import { downloadBookingReceipt } from "../utils/receiptGenerator";

export const BookingSuccess: React.FC = () => {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const initialBooking = (location.state as { booking?: Booking })?.booking || null;

  const [booking, setBooking] = useState<Booking | null>(initialBooking);
  const [loading, setLoading] = useState<boolean>(!initialBooking && Boolean(searchParams.get("ref") || searchParams.get("id")));

  const { addToast } = useToastStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!booking) {
      const ref = searchParams.get("ref") || searchParams.get("id");
      if (ref) {
        setLoading(true);
        bookingService.getBookingById(ref)
          .then((b) => {
            if (b) setBooking(b);
          })
          .catch(() => {})
          .finally(() => setLoading(false));
      }
    }
  }, [booking, searchParams]);

  const handleDownload = () => {
    if (booking) {
      downloadBookingReceipt(booking);
      addToast("Confirmation receipt voucher downloaded successfully!", "success");
    }
  };

  if (loading) {
    return <LoadingSpinner text="Retrieving reservation confirmation..." className="min-h-screen" />;
  }

  if (!booking) {
    return (
      <div className="pt-28 pb-20 min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-slate-200/80 shadow-soft-sm text-center space-y-4">
          <h2 className="text-xl font-bold font-display text-slate-900">No Booking Found</h2>
          <p className="text-xs text-slate-500">No recent reservation details were found in your current session.</p>
          <div className="pt-2 flex flex-col gap-2">
            <Link to="/tours">
              <Button variant="primary" size="md" className="w-full justify-center">
                Explore Available Tours
              </Button>
            </Link>
            <Link to="/">
              <Button variant="ghost" size="md" className="w-full justify-center">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const adultsCount = booking.travellers?.adults ?? (booking as any).adults ?? 1;
  const childrenCount = booking.travellers?.children ?? (booking as any).children ?? 0;

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#F8FAFC]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-soft-xl text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-teal-50 text-[#0F766E] flex items-center justify-center mx-auto shadow-soft-sm">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] block mb-1">
              Reservation Confirmed
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
              Your Expedition Is Booked!
            </h1>
            <p className="text-xs text-slate-400 mt-2">
              Booking Ref: <span className="font-mono font-bold text-slate-800">{booking.bookingNumber || booking.id}</span>
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-6 text-left border border-slate-200/80 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 pb-2 border-b border-slate-200">
              Trip Details Summary
            </h3>
            <div className="space-y-2 text-xs sm:text-sm text-slate-600">
              <div className="flex justify-between">
                <span className="text-slate-400">Expedition:</span>
                <span className="font-bold text-slate-900">{booking.tourTitle || "Expedition Tour"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Departure Date:</span>
                <span className="font-semibold text-slate-800">{booking.travelDate || "Confirmed"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Guests:</span>
                <span className="font-semibold text-slate-800">
                  {adultsCount} Adult{adultsCount !== 1 ? "s" : ""}{childrenCount > 0 ? `, ${childrenCount} Child${childrenCount !== 1 ? "ren" : ""}` : ""}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-slate-200">
                <span className="font-bold text-slate-900">Total Investment Paid:</span>
                <span className="text-lg font-bold text-[#0F766E]">{formatPrice(booking.totalAmount || 0)}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <Button variant="outline" size="md" onClick={handleDownload} className="gap-2">
              <Download className="w-4 h-4" /> Download PDF Receipt
            </Button>
            {isAuthenticated ? (
              <Link to="/dashboard/bookings">
                <Button variant="primary" size="md" className="gap-2">
                  <span>View in My Bookings</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            ) : (
              <Link to="/register">
                <Button variant="primary" size="md" className="gap-2">
                  <span>Create Account to Track</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            )}
            <Link to="/">
              <Button variant="ghost" size="md" className="gap-2">
                <Home className="w-4 h-4" /> Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
