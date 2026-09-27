import React from "react";
import { Filter, RotateCcw } from "lucide-react";
import { TourFilters, TourSortOption } from "../../services/tourService";
import { TourCategory, TourDifficulty } from "../../types";

interface FilterPanelProps {
  filters: TourFilters;
  sort: TourSortOption;
  onFilterChange: (filters: TourFilters) => void;
  onSortChange: (sort: TourSortOption) => void;
  onReset: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  sort,
  onFilterChange,
  onSortChange,
  onReset,
}) => {
  const categories: (TourCategory | "All")[] = ["All", "Adventure", "Cultural", "Wildlife", "Beach", "Wellness", "Photography"];
  const difficulties: (TourDifficulty | "All")[] = ["All", "Easy", "Moderate", "Challenging"];
  const destinations = ["All", "Sri Lanka", "Japan", "Indonesia", "Italy", "Maldives", "New Zealand", "Vietnam", "Thailand"];

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft-sm space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#0F766E]" /> Filter Journeys
        </h3>
        <button
          onClick={onReset}
          className="text-xs font-medium text-slate-500 hover:text-[#0F766E] flex items-center gap-1 transition-colors min-h-[44px]"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Sort Results By</label>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as TourSortOption)}
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 focus:border-[#0F766E] focus:outline-none"
        >
          <option value="recommended">Curator's Recommended</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Traveler Rating</option>
          <option value="duration">Longest Duration</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Destination Region</label>
        <select
          value={filters.destination || "All"}
          onChange={(e) => onFilterChange({ ...filters, destination: e.target.value })}
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 focus:border-[#0F766E] focus:outline-none"
        >
          {destinations.map((d) => (
            <option key={d} value={d}>{d === "All" ? "All Global Destinations" : d}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Experience Category</label>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => onFilterChange({ ...filters, category: c })}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                (filters.category || "All") === c
                  ? "bg-[#0F766E] text-white font-semibold"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between text-xs mb-2">
          <label className="font-bold uppercase tracking-wider text-slate-700">Max Budget</label>
          <span className="font-bold text-[#0F766E]">${filters.maxPrice || 3000}</span>
        </div>
        <input
          type="range"
          min="300"
          max="3000"
          step="50"
          value={filters.maxPrice || 3000}
          onChange={(e) => onFilterChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-[#0F766E]"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mt-1">
          <span>$300</span>
          <span>$3,000+</span>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Activity Level</label>
        <div className="grid grid-cols-2 gap-1.5">
          {difficulties.map((diff) => (
            <button
              key={diff}
              onClick={() => onFilterChange({ ...filters, difficulty: diff })}
              className={`px-3 py-2 rounded-xl text-xs font-medium text-center transition-colors ${
                (filters.difficulty || "All") === diff
                  ? "bg-teal-50 text-[#0F766E] border border-teal-300 font-semibold"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100"
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
