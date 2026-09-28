import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, MapPin, Calendar, Users, Compass, ShieldCheck, Star } from "lucide-react";
import { Button } from "../common/Button";

export const Hero: React.FC = () => {
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [travellers, setTravellers] = useState("2 Travellers");
  const [tourType, setTourType] = useState("All Categories");

  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.append("dest", destination);
    if (tourType && tourType !== "All Categories") params.append("cat", tourType);
    if (date) params.append("date", date);
    if (travellers) params.append("travellers", travellers);
    navigate(`/tours?${params.toString()}`);
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=85"
          alt="Breathtaking tropical island seascape"
          className="w-full h-full object-cover scale-105 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-black/40 to-black/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white flex flex-col items-center">
        {/* Top Tagline */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-6 animate-fade-in">
          <Compass className="w-4 h-4 text-amber-400" />
          <span>Explore The World With Ceylon & Global Specialists</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-display tracking-tight max-w-4xl leading-[1.1] mb-6 drop-shadow-md">
          Discover Your Next <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-teal-200">Great Adventure</span>
        </h1>

        {/* Supporting Text */}
        <p className="text-base sm:text-xl text-slate-200 max-w-2xl font-normal leading-relaxed mb-10 drop-shadow">
          Explore breathtaking destinations, unforgettable experiences and carefully designed journeys across ancient citadels, misty tea trails, and wild ocean shores.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <Link to="/tours">
            <Button variant="accent" size="lg" className="shadow-soft-lg font-bold">
              Explore Tours
            </Button>
          </Link>
          <Link to="/trip-planner">
            <Button variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-md font-bold">
              Plan My Trip
            </Button>
          </Link>
        </div>

        {/* Integrated Large Search Box */}
        <div className="w-full max-w-5xl bg-white rounded-3xl p-4 sm:p-5 shadow-soft-xl border border-slate-100 text-slate-800">
          <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-center">
            {/* Destination */}
            <div className="p-2 sm:p-3 text-left border-b sm:border-b-0 sm:border-r border-slate-100">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#0F766E]" /> Destination
              </label>
              <input
                type="text"
                placeholder="Where to? (e.g. Sri Lanka, Ella)"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
              />
            </div>

            {/* Travel Date */}
            <div className="p-2 sm:p-3 text-left border-b sm:border-b-0 sm:border-r border-slate-100">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#0F766E]" /> Travel Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full text-sm font-semibold text-slate-900 focus:outline-none bg-transparent"
              />
            </div>

            {/* Travellers */}
            <div className="p-2 sm:p-3 text-left border-b sm:border-b-0 sm:border-r border-slate-100">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-[#0F766E]" /> Travellers
              </label>
              <select
                value={travellers}
                onChange={(e) => setTravellers(e.target.value)}
                className="w-full text-sm font-semibold text-slate-900 focus:outline-none bg-transparent"
              >
                <option value="1 Traveller">1 Solo Traveler</option>
                <option value="2 Travellers">2 Travellers (Couple)</option>
                <option value="3-4 Travellers">3-4 Travellers (Small Group)</option>
                <option value="5+ Travellers">5+ Travellers (Family/Private)</option>
              </select>
            </div>

            {/* Tour Type */}
            <div className="p-2 sm:p-3 text-left border-b lg:border-b-0 lg:border-r border-slate-100">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-[#0F766E]" /> Tour Type
              </label>
              <select
                value={tourType}
                onChange={(e) => setTourType(e.target.value)}
                className="w-full text-sm font-semibold text-slate-900 focus:outline-none bg-transparent"
              >
                <option value="All Categories">All Experience Types</option>
                <option value="Adventure">Adventure Expeditions</option>
                <option value="Cultural">Cultural & Heritage</option>
                <option value="Wildlife">Wildlife & Safaris</option>
                <option value="Beach">Coastal & Surfing</option>
                <option value="Wellness">Wellness & Yoga</option>
              </select>
            </div>

            {/* Search Button */}
            <div className="p-2">
              <Button type="submit" variant="primary" size="lg" className="w-full justify-center shadow-soft-md gap-2">
                <Search className="w-4 h-4" />
                <span>Search</span>
              </Button>
            </div>
          </form>
        </div>

        {/* Floating Verified Trust Badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-200">
          <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span className="font-semibold text-white">500+ Curated Destinations</span>
          </div>
          <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
            <Users className="w-4 h-4 text-teal-400" />
            <span className="font-semibold text-white">10K+ Happy Travelers</span>
          </div>
          <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-white">4.9 / 5 Average Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
};
