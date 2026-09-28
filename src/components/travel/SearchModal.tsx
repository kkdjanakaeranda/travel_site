import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, X, MapPin, Compass, Activity, Hotel, BookOpen, ArrowRight } from "lucide-react";
import { searchService, GlobalSearchResults } from "../../services/searchService";
import { formatPrice } from "../../utils/formatters";
import { ImageWithFallback } from "../common/ImageWithFallback";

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
                        to={`/tours/${t.slug}`}
                        onClick={onClose}
                        className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                            <ImageWithFallback src={t.images[0]} alt={t.title} className="w-full h-full object-cover" />
                          </div>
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
                        to={`/destinations/${d.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-slate-50 transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0">
                          <ImageWithFallback src={d.image} alt={d.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900 group-hover:text-[#0284C7]">{d.name}</p>
                          <p className="text-[11px] text-slate-500">{d.country} • {d.tourCount} tours</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.activities.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-[#F59E0B]" /> Activities ({results.activities.length})
                  </h4>
                  <div className="space-y-2">
                    {results.activities.map((a) => (
                      <Link
                        key={a.id}
                        to="/activities"
                        onClick={onClose}
                        className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-slate-50 transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0">
                            <ImageWithFallback src={a.image} alt={a.name} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-900 group-hover:text-[#F59E0B] transition-colors">{a.name}</p>
                            <p className="text-[11px] text-slate-500">{a.location} • {a.duration}</p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-[#0F766E]">{formatPrice(a.price)}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.hotels.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                    <Hotel className="w-3.5 h-3.5 text-[#0F766E]" /> Boutique Stays ({results.hotels.length})
                  </h4>
                  <div className="space-y-2">
                    {results.hotels.map((h) => (
                      <Link
                        key={h.id}
                        to="/hotels"
                        onClick={onClose}
                        className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-slate-50 transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0">
                            <ImageWithFallback src={h.image} alt={h.name} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-900 group-hover:text-[#0F766E] transition-colors">{h.name}</p>
                            <p className="text-[11px] text-slate-500">{h.location} • {h.type}</p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-[#0F766E]">{formatPrice(h.pricePerNight)}/night</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.blogs.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-slate-600" /> Articles & Guides ({results.blogs.length})
                  </h4>
                  <div className="space-y-2">
                    {results.blogs.map((b) => (
                      <Link
                        key={b.id}
                        to={`/blog/${b.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-slate-50 transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0">
                          <ImageWithFallback src={b.image} alt={b.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="overflow-hidden">
                          <p className="text-xs font-bold text-slate-900 group-hover:text-[#0F766E] truncate">{b.title}</p>
                          <p className="text-[11px] text-slate-500">{b.category} • {b.readTime}</p>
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
