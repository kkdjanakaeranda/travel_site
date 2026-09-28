import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Send } from "lucide-react";
import { Button } from "../common/Button";
import { useToastStore } from "../../stores/useToastStore";

const newsletterSchema = z.object({
  email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
});

type NewsletterFormData = z.infer<typeof newsletterSchema>;

export const NewsletterSection: React.FC = () => {
  const { addToast } = useToastStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = () => {
    addToast("Welcome to the WanderLuxe Expeditions Society!", "success");
    reset();
  };

  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-14 border border-slate-200/80 shadow-soft-xl text-center relative overflow-hidden">
          <div className="w-16 h-16 rounded-2xl bg-teal-50 text-[#0F766E] flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight max-w-xl mx-auto">
            Receive The World's Finest Travel Dispatches
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-md mx-auto mt-3 mb-8 leading-relaxed">
            Join 45,000+ luxury travelers receiving our private collection of seasonal departures, secret itineraries, and culinary guides.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <div className="flex-1 text-left">
              <input
                type="email"
                placeholder="Your preferred email address"
                {...register("email")}
                className={`w-full rounded-2xl border bg-white px-5 py-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0F766E] focus:ring-2 focus:ring-teal-700/20 ${
                  errors.email ? "border-rose-400" : "border-slate-200"
                }`}
              />
              {errors.email && (
                <p className="text-[11px] text-rose-500 mt-1 pl-2">{errors.email.message}</p>
              )}
            </div>
            <Button type="submit" variant="primary" size="lg" className="font-bold shadow-soft-sm h-[50px] shrink-0">
              <Send className="w-4 h-4 mr-2" /> Join Society
            </Button>
          </form>
          <p className="text-[11px] text-slate-400 mt-4">We respect your inbox privacy. Unsubscribe anytime with 1-click.</p>
        </div>
      </div>
    </section>
  );
};
