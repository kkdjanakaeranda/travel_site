const fs = require("fs");
const path = require("path");

const searchModalCode = `import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, X, MapPin, Compass, Activity, ArrowRight } from "lucide-react";
import { searchService, GlobalSearchResults } from "../../services/searchService";
import { formatPrice } from "../../utils/formatters";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GlobalSearchResults | null>(null);
  const [loading, setLoading] = useState(false);

  const popularSearches = ["Sri Lanka", "Sigiriya", "Yala Safari", "Ella Blue Train", "Kyoto", "Amalfi Yacht", "Mirissa Whales"];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!query.trim()) {
      setResults(null);
      return;
    }
    const timer = setTimeout(async () => {
      setLoading(true);
      const res = await searchService.search(query);
      setResults(res);
      setLoading(false);
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 pt-16 sm:pt-20">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl bg-white rounded-3xl shadow-soft-xl border border-slate-100 overflow-hidden flex flex-col max-h-[85vh] animate-slide-up">
        <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tours, destinations, activities, hotels, guides..."
            className="w-full text-base text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
          />
          {query && (
            <button onClick={() => setQuery("")} className="text-slate-400 hover:text-slate-600 p-1">
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200"
          >
            Esc
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {!query && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Popular Searches</p>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-slate-100 hover:bg-teal-50 hover:text-[#0F766E] text-slate-700 transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {loading && (
            <div className="py-12 text-center text-xs text-slate-400 animate-pulse">
              Searching across thousands of journeys...
            </div>
          )}

          {results && !loading && (
            <div className="space-y-6">
              {results.totalMatches === 0 && (
                <div className="py-10 text-center">
                  <p className="text-sm font-semibold text-slate-800">No results found for "{query}"</p>
                  <p className="text-xs text-slate-500 mt-1">Try searching for "Sri Lanka", "Safari", "Beach", or "Japan"</p>
                </div>
              )}

              {results.tours.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-[#0F766E]" /> Tours & Expeditions ({results.tours.length})
                  </h4>
                  <div className="space-y-2">
                    {results.tours.map((t) => (
                      <Link
                        key={t.id}
                        to={\`/tours/\${t.slug}\`}
                        onClick={onClose}
                        className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <img src={t.images[0]} alt={t.title} className="w-12 h-12 rounded-xl object-cover" />
                          <div>
                            <p className="text-sm font-bold text-slate-900 group-hover:text-[#0F766E] transition-colors">{t.title}</p>
                            <p className="text-xs text-slate-500">{t.duration} • {t.location}</p>
                          </div>
                        </div>
                        <span className="text-sm font-bold text-[#0F766E]">{formatPrice(t.price)}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.destinations.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0284C7]" /> Destinations ({results.destinations.length})
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {results.destinations.map((d) => (
                      <Link
                        key={d.id}
                        to={\`/destinations/\${d.slug}\`}
                        onClick={onClose}
                        className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-slate-50 transition-colors group"
                      >
                        <img src={d.image} alt={d.name} className="w-10 h-10 rounded-xl object-cover" />
                        <div>
                          <p className="text-xs font-bold text-slate-900 group-hover:text-[#0284C7]">{d.name}</p>
                          <p className="text-[11px] text-slate-500">{d.country} • {d.tourCount} tours</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
`;

const filterPanelCode = `import React from "react";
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
              className={\`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors \${
                (filters.category || "All") === c
                  ? "bg-[#0F766E] text-white font-semibold"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700"
              }\`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between text-xs mb-2">
          <label className="font-bold uppercase tracking-wider text-slate-700">Max Budget</label>
          <span className="font-bold text-[#0F766E]">\${filters.maxPrice || 3000}</span>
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
          <span>\$300</span>
          <span>\$3,000+</span>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Activity Level</label>
        <div className="grid grid-cols-2 gap-1.5">
          {difficulties.map((diff) => (
            <button
              key={diff}
              onClick={() => onFilterChange({ ...filters, difficulty: diff })}
              className={\`px-3 py-2 rounded-xl text-xs font-medium text-center transition-colors \${
                (filters.difficulty || "All") === diff
                  ? "bg-teal-50 text-[#0F766E] border border-teal-300 font-semibold"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100"
              }\`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
`;

const itineraryTimelineCode = `import React, { useState } from "react";
import { ChevronDown, Utensils, Home, CheckCircle2 } from "lucide-react";
import { ItineraryDay } from "../../types";
import { cn } from "../../utils/cn";

export const ItineraryTimeline: React.FC<{ days: ItineraryDay[] }> = ({ days }) => {
  const [openDays, setOpenDays] = useState<number[]>([1]);

  const toggleDay = (dayNum: number) => {
    setOpenDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  };

  return (
    <div className="space-y-4">
      {days.map((item) => {
        const isOpen = openDays.includes(item.day);
        return (
          <div
            key={item.day}
            className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-soft-sm transition-all"
          >
            <button
              onClick={() => toggleDay(item.day)}
              className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-slate-50/80 transition-colors"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="w-10 h-10 rounded-xl bg-teal-50 text-[#0F766E] font-bold text-sm flex items-center justify-center shrink-0 border border-teal-200/60">
                  {item.day < 10 ? \`0\${item.day}\` : item.day}
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                    Day {item.day}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h4>
                </div>
              </div>
              <ChevronDown
                className={cn(
                  "w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0",
                  isOpen && "rotate-180 text-[#0F766E]"
                )}
              />
            </button>

            {isOpen && (
              <div className="px-5 pb-5 pt-1 text-xs text-slate-600 space-y-4 border-t border-slate-100">
                <p className="leading-relaxed text-slate-600 sm:text-sm">{item.description}</p>
                {item.activities && item.activities.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.activities.map((act, i) => (
                      <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-50/70 text-teal-800 text-[11px] font-medium">
                        <CheckCircle2 className="w-3 h-3 text-teal-600" /> {act}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap gap-4 pt-2 text-slate-500 border-t border-slate-100/80">
                  {item.accommodation && (
                    <span className="flex items-center gap-1.5">
                      <Home className="w-3.5 h-3.5 text-[#0F766E]" /> {item.accommodation}
                    </span>
                  )}
                  {item.meals && (
                    <span className="flex items-center gap-1.5">
                      <Utensils className="w-3.5 h-3.5 text-[#F59E0B]" /> {item.meals}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
`;

const bookingSummaryCode = `import React from "react";
import { formatPrice } from "../../utils/formatters";
import { TourAddOn } from "../../types";

interface BookingSummaryProps {
  basePrice: number;
  adults: number;
  children: number;
  selectedAddOns: TourAddOn[];
  tourTitle: string;
  travelDate: string;
  className?: string;
}

export const BookingSummary: React.FC<BookingSummaryProps> = ({
  basePrice,
  adults,
  children,
  selectedAddOns,
  tourTitle,
  travelDate,
  className,
}) => {
  const adultSubtotal = basePrice * adults;
  const childSubtotal = basePrice * 0.7 * children;
  const travellersSubtotal = adultSubtotal + childSubtotal;
  const addOnsTotal = selectedAddOns.reduce((sum, item) => sum + item.price, 0);
  const total = travellersSubtotal + addOnsTotal;

  return (
    <div className={className}>
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft-sm space-y-5">
        <h3 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
          Trip Fare Breakdown
        </h3>
        <div>
          <p className="text-xs font-semibold text-slate-800 line-clamp-1">{tourTitle}</p>
          <p className="text-xs text-slate-500 mt-0.5">Date: {travelDate || "Select date in step 1"}</p>
        </div>
        <div className="space-y-2.5 text-xs text-slate-600 border-t border-slate-100 pt-3">
          <div className="flex justify-between">
            <span>{adults} Adult(s) × {formatPrice(basePrice)}</span>
            <span className="font-semibold text-slate-800">{formatPrice(adultSubtotal)}</span>
          </div>
          {children > 0 && (
            <div className="flex justify-between">
              <span>{children} Child(ren) (30% off)</span>
              <span className="font-semibold text-slate-800">{formatPrice(childSubtotal)}</span>
            </div>
          )}
          {selectedAddOns.map((addon) => (
            <div key={addon.id} className="flex justify-between text-slate-500">
              <span className="line-clamp-1">{addon.name}</span>
              <span className="font-semibold text-slate-800">+{formatPrice(addon.price)}</span>
            </div>
          ))}
        </div>
        <div className="pt-4 border-t border-slate-200 flex items-baseline justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Investment</span>
            <p className="text-[10px] text-slate-400">All local taxes & park permits included</p>
          </div>
          <span className="text-2xl font-bold font-display text-[#0F766E]">
            {formatPrice(total)}
          </span>
        </div>
      </div>
    </div>
  );
};
`;

fs.writeFileSync(path.resolve(__dirname, "../src/components/travel/SearchModal.tsx"), searchModalCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/travel/FilterPanel.tsx"), filterPanelCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/travel/ItineraryTimeline.tsx"), itineraryTimelineCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/travel/BookingSummary.tsx"), bookingSummaryCode, "utf8");

console.log("Travel widgets (SearchModal, FilterPanel, ItineraryTimeline, BookingSummary) generated!");
