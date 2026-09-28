import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { tourService, TourFilters, TourSortOption } from "../services/tourService";
import { Tour } from "../types";
import { TourCard } from "../components/travel/TourCard";
import { FilterPanel } from "../components/travel/FilterPanel";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { EmptyState } from "../components/common/EmptyState";
import { updateSEO } from "../utils/seo";

export const Tours: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<TourSortOption>("recommended");
  const [filters, setFilters] = useState<TourFilters>({
    category: (searchParams.get("cat") as any) || "All",
    destination: searchParams.get("dest") || "All",
    maxPrice: 3000,
  });

  useEffect(() => {
    updateSEO("Curated Expeditions & Tours | WanderLuxe", "Discover handcrafted multi-day luxury tours, train journeys, and wildlife safaris.");
  }, []);

  // Synchronize filters when URL query parameters change
  useEffect(() => {
    const cat = (searchParams.get("cat") as any) || "All";
    const dest = searchParams.get("dest") || "All";
    setFilters((prev) => ({
      ...prev,
      category: cat,
      destination: dest,
    }));
  }, [searchParams]);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const data = await tourService.getTours({ ...filters, searchQuery: search }, sort);
      setTours(data);
      setLoading(false);
    };
    fetch();
  }, [filters, sort, search]);

  const handleReset = () => {
    setFilters({ category: "All", destination: "All", maxPrice: 3000, difficulty: "All" });
    setSort("recommended");
    setSearch("");
    setSearchParams({});
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#F8FAFC]">
      {/* Page Header */}
      <div className="bg-[#0F172A] text-white py-14 mb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] bg-teal-950/60 px-3.5 py-1 rounded-full border border-teal-800 inline-block mb-3">
            Handcrafted Expeditions
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white mb-3">
            Find Your Perfect Journey
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Select from our catalog of verified departures, small-group adventures, and private chauffeured expeditions.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Input Bar */}
        <div className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-soft-sm mb-8 flex items-center gap-3">
          <Search className="w-5 h-5 text-slate-400 shrink-0 ml-2" />
          <input
            type="text"
            placeholder="Search tours by keywords, highlights, cities (e.g. Yala, Ella, Sigiriya)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Left Filter Sidebar */}
          <div className="lg:col-span-1">
            <FilterPanel
              filters={filters}
              sort={sort}
              onFilterChange={setFilters}
              onSortChange={setSort}
              onReset={handleReset}
            />
          </div>

          {/* Right Tour Results Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-xs font-semibold text-slate-500">
                Showing <span className="text-slate-900 font-bold">{tours.length}</span> curated journeys
              </p>
            </div>

            {loading ? (
              <LoadingSpinner text="Filtering expeditions..." />
            ) : tours.length === 0 ? (
              <EmptyState
                title="No tours match your criteria"
                description="Try loosening your budget filters, selecting another category, or resetting your search."
                actionText="Reset All Filters"
                onAction={handleReset}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {tours.map((t) => (
                  <TourCard key={t.id} tour={t} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
