import React, { useState, useEffect } from "react";
import { Search, MapPin, SlidersHorizontal } from "lucide-react";
import { destinationService } from "../services/destinationService";
import { Destination } from "../types";
import { DestinationCard } from "../components/travel/DestinationCard";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { EmptyState } from "../components/common/EmptyState";
import { updateSEO } from "../utils/seo";

export const Destinations: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [search, setSearch] = useState("");

  const countries = ["All", "Sri Lanka", "Japan", "Indonesia", "Italy", "Maldives", "New Zealand", "Vietnam", "Thailand"];
  const travelTypes = ["All", "Culture", "Nature", "Adventure", "Beaches", "Wildlife", "Wellness"];

  useEffect(() => {
    updateSEO("Explore Destinations | WanderLuxe", "Discover unforgettable destinations from Sri Lanka's cultural triangle to alpine New Zealand.");
    const fetch = async () => {
      setLoading(true);
      const data = await destinationService.getDestinations({
        country: selectedCountry,
        travelType: selectedType,
        searchQuery: search,
      });
      setDestinations(data);
      setLoading(false);
    };
    fetch();
  }, [selectedCountry, selectedType, search]);

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#F8FAFC]">
      {/* Header Banner */}
      <div className="bg-[#0F172A] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] bg-teal-950/60 px-3.5 py-1 rounded-full border border-teal-800 inline-block mb-3">
            Worldwide & Sri Lanka Destinations
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-display tracking-tight text-white mb-4">
            Discover Your Next Horizon
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            From misty tea valleys and ancient granite citadels to turquoise Indian Ocean atolls, explore our handpicked sanctuary portfolio.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters and Search Bar */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-soft-sm mb-10 flex flex-col md:flex-row items-center gap-4 justify-between">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search destination name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F766E]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white focus:outline-none focus:border-[#0F766E]"
            >
              {countries.map((c) => (
                <option key={c} value={c}>{c === "All" ? "All Countries" : c}</option>
              ))}
            </select>

            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white focus:outline-none focus:border-[#0F766E]"
            >
              {travelTypes.map((t) => (
                <option key={t} value={t}>{t === "All" ? "All Travel Styles" : t}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Grid */}
        {loading ? (
          <LoadingSpinner text="Locating sanctuaries..." />
        ) : destinations.length === 0 ? (
          <EmptyState
            title="No destinations found"
            description="Try selecting a different country filter or clear your search keywords."
            actionText="Reset Filters"
            onAction={() => { setSelectedCountry("All"); setSelectedType("All"); setSearch(""); }}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {destinations.map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
