import React from "react";
import { Mail, Send } from "lucide-react";
import { Button } from "../common/Button";
import { useToastStore } from "../../stores/useToastStore";

export const NewsletterSection: React.FC = () => {
  const { addToast } = useToastStore();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    addToast("Welcome to the WanderLuxe Expeditions Society!", "success");
    (e.target as HTMLFormElement).reset();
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

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              required
              placeholder="Your preferred email address"
              className="flex-1 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0F766E] focus:ring-2 focus:ring-teal-700/20"
            />
            <Button type="submit" variant="primary" size="lg" className="font-bold shadow-soft-sm">
              <Send className="w-4 h-4 mr-2" /> Join Society
            </Button>
          </form>
          <p className="text-[11px] text-slate-400 mt-4">We respect your inbox privacy. Unsubscribe anytime with 1-click.</p>
        </div>
      </div>
    </section>
  );
};
