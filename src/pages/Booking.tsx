import React, { useState, useEffect } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Calendar, Users, User, CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck } from "lucide-react";
import { tourService } from "../services/tourService";
import { bookingService } from "../services/bookingService";
import { Tour, TourAddOn } from "../types";
import { BookingSummary } from "../components/travel/BookingSummary";
import { Input } from "../components/common/Input";
import { Button } from "../components/common/Button";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { useAuthStore } from "../stores/useAuthStore";
import { useToastStore } from "../stores/useToastStore";
import { updateSEO } from "../utils/seo";

const travellerSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Valid email address is required"),
  phone: z.string().min(6, "Valid phone number is required"),
  country: z.string().min(2, "Country is required"),
  specialRequests: z.string().optional(),
});

type TravellerFormData = z.infer<typeof travellerSchema>;

export const Booking: React.FC = () => {
  const { tourId } = useParams<{ tourId: string }>();
  const [searchParams] = useSearchParams();
  const dateFromQuery = searchParams.get("date") || "";

  const [tour, setTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1);
  const [travelDate, setTravelDate] = useState(dateFromQuery);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [selectedAddOns, setSelectedAddOns] = useState<TourAddOn[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const { user } = useAuthStore();
  const { addToast } = useToastStore();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors }, getValues, reset, trigger } = useForm<TravellerFormData>({
    resolver: zodResolver(travellerSchema),
    defaultValues: {
      firstName: user?.name ? user.name.split(" ")[0] : "",
      lastName: user?.name ? user.name.split(" ").slice(1).join(" ") : "",
      email: user?.email || "",
      phone: user?.phone || "",
      country: user?.country || "",
      specialRequests: "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        firstName: user.name ? user.name.split(" ")[0] : "",
        lastName: user.name ? user.name.split(" ").slice(1).join(" ") : "",
        email: user.email || "",
        phone: user.phone || "",
        country: user.country || "",
        specialRequests: getValues("specialRequests") || "",
      });
    }
  }, [user, reset]);

  useEffect(() => {
    updateSEO("Secure Checkout & Booking | WanderLuxe", "Confirm your journey departure and guest details.");
    const fetch = async () => {
      if (!tourId) return;
      setLoading(true);
      const data = await tourService.getTourById(tourId);
      setTour(data);
      if (data && !travelDate && data.availableDates.length > 0) {
        setTravelDate(data.availableDates[0]);
      }
      setLoading(false);
    };
    fetch();
  }, [tourId]);

  if (loading) return <LoadingSpinner text="Initializing booking wizard..." className="min-h-screen" />;
  if (!tour) return <div className="py-32 text-center font-bold">Tour not found.</div>;

  const toggleAddOn = (addon: TourAddOn) => {
    setSelectedAddOns((prev) =>
      prev.some((a) => a.id === addon.id) ? prev.filter((a) => a.id !== addon.id) : [...prev, addon]
    );
  };

  const handleNextStep = () => {
    if (step === 1 && !travelDate) {
      addToast("Please choose a departure date", "error");
      return;
    }
    setStep((prev) => prev + 1);
  };

  const handleFinalSubmit = async () => {
    const isValid = await trigger();
    if (!isValid) {
      setStep(2);
      addToast("Please complete all required traveler contact details before confirming.", "error");
      return;
    }

    if (!cardNumber.trim() || cardNumber.replace(/\s/g, "").length < 12) {
      addToast("Please provide a valid payment card number.", "error");
      return;
    }
    if (!cardExpiry.trim()) {
      addToast("Please provide card expiry date (MM/YY).", "error");
      return;
    }
    if (!cardCvc.trim() || cardCvc.length < 3) {
      addToast("Please provide card security CVC.", "error");
      return;
    }

    setIsSubmitting(true);
    const formVals = getValues();
    const adultSubtotal = tour.price * adults;
    const childSubtotal = tour.price * 0.7 * children;
    const addOnsTotal = selectedAddOns.reduce((s, a) => s + a.price, 0);
    const totalAmount = adultSubtotal + childSubtotal + addOnsTotal;

    try {
      const newBooking = await bookingService.createBooking({
        userId: user?.id || ("guest-" + Date.now()),
        tourId: tour.id,
        tourTitle: tour.title,
        tourImage: tour.images[0],
        location: tour.location,
        duration: tour.duration,
        travelDate,
        travellers: { adults, children },
        basePrice: tour.price,
        addOns: selectedAddOns,
        totalAmount,
        currency: "$",
        travellerDetails: formVals,
      });

      // Clear sensitive memory
      setCardNumber("");
      setCardExpiry("");
      setCardCvc("");

      addToast("Your journey has been confirmed!", "success");
      navigate(`/booking/success?ref=${encodeURIComponent(newBooking.bookingNumber || newBooking.id)}`, {
        state: { booking: newBooking },
      });
    } catch {
      addToast("Failed to process reservation. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = ["Dates & Guests", "Lead Traveler", "Add-ons", "Payment"];

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl mx-auto">
          <div className="flex items-center justify-between">
            {steps.map((st, i) => {
              const current = i + 1;
              const isPassed = step > current;
              const isActive = step === current;
              return (
                <div key={i} className="flex-1 flex flex-col items-center relative">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isPassed ? "bg-[#0F766E] text-white" : isActive ? "bg-[#F59E0B] text-slate-900 ring-4 ring-amber-100" : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    {isPassed ? <CheckCircle2 className="w-5 h-5" /> : current}
                  </div>
                  <span className={`text-[11px] font-semibold mt-2 hidden sm:block ${isActive ? "text-slate-900" : "text-slate-400"}`}>{st}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-soft-sm">
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold font-display text-slate-900 mb-1">Select Departure Date & Travellers</h2>
                  <p className="text-xs text-slate-500">Guaranteed small-group departures.</p>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">Available Dates</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {tour.availableDates.map((date) => (
                      <button
                        key={date}
                        type="button"
                        onClick={() => setTravelDate(date)}
                        className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                          travelDate === date ? "border-[#0F766E] bg-teal-50/60 ring-2 ring-teal-500/20 text-[#0F766E] font-bold" : "border-slate-200 hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Calendar className="w-4 h-4 text-[#0F766E]" />
                          <span className="text-xs">{date}</span>
                        </div>
                        <span className="text-[10px] uppercase font-bold text-teal-700">Guaranteed</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">Adults</span>
                      <span className="text-[11px] text-slate-500">Age 12+</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => setAdults((a) => Math.max(1, a - 1))} className="w-8 h-8 rounded-lg bg-white border font-bold">-</button>
                      <span className="text-sm font-bold w-4 text-center">{adults}</span>
                      <button type="button" onClick={() => setAdults((a) => Math.min(10, a + 1))} className="w-8 h-8 rounded-lg bg-white border font-bold">+</button>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">Children</span>
                      <span className="text-[11px] text-slate-500">Under 12 (30% off)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => setChildren((c) => Math.max(0, c - 1))} className="w-8 h-8 rounded-lg bg-white border font-bold">-</button>
                      <span className="text-sm font-bold w-4 text-center">{children}</span>
                      <button type="button" onClick={() => setChildren((c) => Math.min(6, c + 1))} className="w-8 h-8 rounded-lg bg-white border font-bold">+</button>
                    </div>
                  </div>
                </div>

                <div className="pt-6 flex justify-end">
                  <Button variant="primary" onClick={handleNextStep} className="gap-2">
                    <span>Continue to Traveler Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmit(() => setStep(3))} className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold font-display text-slate-900 mb-1">Primary Contact Details</h2>
                  <p className="text-xs text-slate-500">Where shall we send your expedition coordinates and documents?</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="First Name" {...register("firstName")} error={errors.firstName?.message} />
                  <Input label="Last Name" {...register("lastName")} error={errors.lastName?.message} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="Email Address" type="email" {...register("email")} error={errors.email?.message} />
                  <Input label="Mobile / WhatsApp" type="tel" {...register("phone")} error={errors.phone?.message} />
                </div>
                <Input label="Country of Residence" {...register("country")} error={errors.country?.message} />
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">Dietary & Special Requests</label>
                  <textarea rows={3} placeholder="Dietary restrictions, celebrations..." {...register("specialRequests")} className="w-full rounded-xl border p-3 text-sm focus:border-[#0F766E] focus:outline-none" />
                </div>
                <div className="pt-6 flex items-center justify-between">
                  <Button variant="ghost" onClick={() => setStep(1)} className="gap-2"><ArrowLeft className="w-4 h-4" /> Back</Button>
                  <Button type="submit" variant="primary" className="gap-2"><span>Proceed to Add-ons</span><ArrowRight className="w-4 h-4" /></Button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold font-display text-slate-900 mb-1">Customize Your Journey</h2>
                  <p className="text-xs text-slate-500">Select optional private excursions and insurance.</p>
                </div>
                <div className="space-y-3">
                  {tour.addOns.map((addon) => {
                    const isSelected = selectedAddOns.some((a) => a.id === addon.id);
                    return (
                      <div
                        key={addon.id}
                        onClick={() => toggleAddOn(addon)}
                        className={`p-4 sm:p-5 rounded-2xl border cursor-pointer flex items-center justify-between gap-4 transition-all ${
                          isSelected ? "border-[#0F766E] bg-teal-50/50 ring-2 ring-teal-500/20" : "border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">{addon.name}</h4>
                          <p className="text-xs text-slate-500 mt-0.5">{addon.description}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-sm font-bold text-[#0F766E]">+{addon.price} USD</span>
                          <span className={`block text-[11px] font-semibold mt-1 ${isSelected ? "text-teal-700" : "text-slate-400"}`}>{isSelected ? "Selected" : "Add to Trip"}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="pt-6 flex items-center justify-between">
                  <Button variant="ghost" onClick={() => setStep(2)} className="gap-2"><ArrowLeft className="w-4 h-4" /> Back</Button>
                  <Button variant="primary" onClick={() => setStep(4)} className="gap-2"><span>Payment</span><ArrowRight className="w-4 h-4" /></Button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold font-display text-slate-900 mb-1">Secure Payment Authorization</h2>
                  <p className="text-xs text-slate-500">256-bit SSL encrypted. Card authorized on confirmation.</p>
                </div>
                <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200/80 space-y-1">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-[#0F766E] shrink-0" />
                    <p className="text-xs text-teal-900 font-bold">WanderLuxe Guarantee & Secure Processing</p>
                  </div>
                  <p className="text-[11px] text-teal-800">
                    Free cancellation up to 30 days prior with 100% refund. (Sandbox Demonstration: Payment tokenization simulated).
                  </p>
                </div>
                <div className="space-y-4">
                  <Input
                    label="Cardholder Name"
                    placeholder="Full name as printed on card"
                    defaultValue={
                      getValues("firstName") || getValues("lastName")
                        ? `${getValues("firstName")} ${getValues("lastName")}`.trim()
                        : ""
                    }
                  />
                  <Input
                    label="Card Number"
                    placeholder="•••• •••• •••• ••••"
                    maxLength={19}
                    value={cardNumber}
                    onChange={(e) => {
                      // Format with space every 4 digits
                      const val = e.target.value.replace(/\D/g, "").slice(0, 16);
                      const formatted = val.match(/.{1,4}/g)?.join(" ") || val;
                      setCardNumber(formatted);
                    }}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Expiry Date"
                      placeholder="MM / YY"
                      maxLength={5}
                      value={cardExpiry}
                      onChange={(e) => {
                        let val = e.target.value.replace(/\D/g, "").slice(0, 4);
                        if (val.length >= 3) {
                          val = `${val.slice(0, 2)}/${val.slice(2)}`;
                        }
                        setCardExpiry(val);
                      }}
                    />
                    <Input
                      label="CVC"
                      placeholder="CVC"
                      maxLength={4}
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    />
                  </div>
                </div>
                <div className="pt-6 flex items-center justify-between">
                  <Button variant="ghost" onClick={() => setStep(3)} className="gap-2"><ArrowLeft className="w-4 h-4" /> Back</Button>
                  <Button variant="accent" size="lg" isLoading={isSubmitting} onClick={handleFinalSubmit} className="font-bold shadow-soft-md">
                    Authorize & Confirm Reservation
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1 lg:sticky lg:top-24">
            <BookingSummary
              basePrice={tour.price}
              adults={adults}
              children={children}
              selectedAddOns={selectedAddOns}
              tourTitle={tour.title}
              travelDate={travelDate}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
