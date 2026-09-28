import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { Button } from "../components/common/Button";
import { Input } from "../components/common/Input";
import { useToastStore } from "../stores/useToastStore";
import { updateSEO } from "../utils/seo";

const contactSchema = z.object({
  name: z.string().min(2, "Full name is required"),
  email: z.string().min(1, "Email is required").email("Valid email address is required"),
  phone: z.string().optional(),
  subject: z.string().default("Trip Inquiry"),
  message: z.string().min(10, "Please provide at least 10 characters describing your inquiry"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export const Contact: React.FC = () => {
  const [searchParams] = useSearchParams();
  const querySubject = searchParams.get("subject") || "Trip Inquiry";
  const hotelParam = searchParams.get("hotel");
  const activityParam = searchParams.get("activity");

  const defaultMessage = hotelParam
    ? `I would like to inquire about room availability and reservations for ${hotelParam}.`
    : activityParam
    ? `I am interested in scheduling and booking the ${activityParam} experience.`
    : "";

  const [submittedName, setSubmittedName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { addToast } = useToastStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: querySubject,
      message: defaultMessage,
    },
  });

  useEffect(() => {
    updateSEO("Contact Our Concierge | WanderLuxe", "Connect with our Colombo headquarters and global journey planners.");
  }, []);

  const onSubmit = (data: ContactFormData) => {
    try {
      const existingRaw = localStorage.getItem("wanderluxe_inquiries");
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem("wanderluxe_inquiries", JSON.stringify([{ ...data, timestamp: new Date().toISOString() }, ...existing]));
    } catch {
      // Safe fallback
    }

    setSubmittedName(data.name);
    setSubmitted(true);
    addToast("Your inquiry has been received! Our concierge will respond within 4 business hours.", "success");
    reset();
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#F8FAFC]">
      <div className="bg-[#0F172A] text-white py-14 mb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] bg-teal-950/60 px-3.5 py-1 rounded-full border border-teal-800 inline-block mb-3">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white mb-3">
            Contact Our Concierge Team
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Have questions regarding itineraries, private charters, or custom bookings? We are here to guide you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-soft-sm space-y-6">
              <h3 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
                Headquarters & Offices
              </h3>

              <div className="space-y-5 text-xs sm:text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Colombo Flagship Office</span>
                    <p className="text-slate-500 mt-0.5">Level 12, West Tower, World Trade Center, Colombo 01, Sri Lanka</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Phone & WhatsApp Hotline</span>
                    <p className="text-slate-500 mt-0.5">+94 11 234 5678 / +94 77 123 4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Electronic Inquiries</span>
                    <p className="text-slate-500 mt-0.5">concierge@wanderluxe.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Operating Hours</span>
                    <p className="text-slate-500 mt-0.5">Monday - Saturday: 8:00 AM - 8:00 PM (IST)</p>
                    <p className="text-xs text-[#0F766E] font-semibold mt-1">24/7 Emergency Line for In-Country Travelers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-soft-sm">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-teal-50 text-[#0F766E] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Inquiry Dispatched!</h3>
                  <p className="text-sm text-slate-500 max-w-md mx-auto">
                    Thank you, {submittedName}. Our senior travel designer has received your message and will provide customized guidance shortly.
                  </p>
                  <Button variant="outline" onClick={() => setSubmitted(false)} className="mt-4">
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Send Us an Inquiry</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Full Name"
                      placeholder="Jane Doe"
                      {...register("name")}
                      error={errors.name?.message}
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="jane@example.com"
                      {...register("email")}
                      error={errors.email?.message}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Phone Number"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      {...register("phone")}
                      error={errors.phone?.message}
                    />
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        Topic of Inquiry
                      </label>
                      <select
                        {...register("subject")}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0F766E]"
                      >
                        <option value="Trip Inquiry">Custom Itinerary Planning</option>
                        <option value="Booking Modification">Existing Booking Question</option>
                        <option value="Private Charter">Private Group / Family Charter</option>
                        <option value="Partnership">Media or Sustainability Partnership</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                      Tell Us About Your Travel Dreams
                    </label>
                    <textarea
                      rows={5}
                      placeholder="Which destinations interest you? What dates and group size? Any special dietary or adventure preferences?"
                      {...register("message")}
                      className={`w-full rounded-xl border bg-white p-4 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F766E] ${
                        errors.message ? "border-rose-400" : "border-slate-200"
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-rose-500 mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full justify-center font-bold">
                    <Send className="w-4 h-4 mr-2" /> Submit Expedition Inquiry
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
