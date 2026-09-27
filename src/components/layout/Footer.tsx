import React from "react";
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
