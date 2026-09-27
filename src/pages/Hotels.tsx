import React, { useState, useEffect } from "react";
import { hotelService } from "../services/hotelService";
import { Hotel } from "../types";
import { HotelCard } from "../components/travel/HotelCard";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { EmptyState } from "../components/common/EmptyState";
import { updateSEO } from "../utils/seo";

export const Hotels: React.FC = () => {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDest, setSelectedDest] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  const destinations = ["All", "Sigiriya", "Ella", "Galle", "Yala", "Nuwara Eliya", "Mirissa", "Trincomalee", "Kyoto", "Bali", "Amalfi Coast", "Maldives"];
  const types = ["All", "Luxury Resort", "Boutique Hotel", "Eco Lodge", "Heritage Manor", "Villa"];

  useEffect(() => {
    updateSEO("Boutique Hotels & Eco Lodges | WanderLuxe", "Handpicked architectural retreats, colonial manors, and overwater pool villas.");
    const fetch = async () => {
      setLoading(true);
      const data = await hotelService.getHotels({
        destination: selectedDest,
        type: selectedType,
      });
      setHotels(data);
      setLoading(false);
    };
    fetch();
  }, [selectedDest, selectedType]);

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#F8FAFC]">
      <div className="bg-[#0F172A] text-white py-14 mb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] bg-teal-950/60 px-3.5 py-1 rounded-full border border-teal-800 inline-block mb-3">
            Handpicked Stays
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white mb-3">
            Boutique Hotels & Sanctuaries
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Historic colonial manors, clifftop villas, and jungle pavilions designed in harmony with their natural surroundings.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-soft-sm mb-10 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={selectedDest}
              onChange={(e) => setSelectedDest(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white focus:outline-none focus:border-[#0F766E]"
            >
              {destinations.map((d) => (
                <option key={d} value={d}>{d === "All" ? "All Locations" : d}</option>
              ))}
            </select>

            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white focus:outline-none focus:border-[#0F766E]"
            >
              {types.map((t) => (
                <option key={t} value={t}>{t === "All" ? "All Stay Types" : t}</option>
              ))}
            </select>
          </div>

          <p className="text-xs text-slate-500 font-medium">
            Showing <span className="text-slate-900 font-bold">{hotels.length}</span> verified properties
          </p>
        </div>

        {loading ? (
          <LoadingSpinner text="Searching properties..." />
        ) : hotels.length === 0 ? (
          <EmptyState
            title="No hotels found"
            description="No properties match your filter selection. Try selecting 'All Locations'."
            actionText="Reset Filters"
            onAction={() => { setSelectedDest("All"); setSelectedType("All"); }}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {hotels.map((h) => (
              <HotelCard key={h.id} hotel={h} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
