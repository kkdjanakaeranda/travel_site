import React, { useState, useEffect } from "react";
import { blogService } from "../services/blogService";
import type { Blog as BlogItem, BlogCategory } from "../types";
import { BlogCard } from "../components/travel/BlogCard";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { EmptyState } from "../components/common/EmptyState";
import { Search } from "lucide-react";
import { updateSEO } from "../utils/seo";

export const Blog: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCat, setSelectedCat] = useState<BlogCategory | "All">("All");
  const [search, setSearch] = useState("");

  const categories: (BlogCategory | "All")[] = [
    "All", "Travel Guides", "Destinations", "Adventure", "Food", "Culture", "Travel Tips", "Photography"
  ];

  useEffect(() => {
    updateSEO("Travel Magazine & Field Dispatches | WanderLuxe", "Insider guides, culinary discoveries, and packing strategies.");
    const fetch = async () => {
      setLoading(true);
      const data = await blogService.getBlogs(selectedCat, search);
      setBlogs(data);
      setLoading(false);
    };
    fetch();
  }, [selectedCat, search]);

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#F8FAFC]">
      <div className="bg-[#0F172A] text-white py-14 mb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] bg-teal-950/60 px-3.5 py-1 rounded-full border border-teal-800 inline-block mb-3">
            Travel Magazine
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white mb-3">
            WanderLuxe Field Dispatches
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Expert insights, secret itineraries, photography advice, and culinary reflections from resident explorers.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-soft-sm mb-10 space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search articles by title, region, or topic..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#0F766E]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCat(c)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                  selectedCat === c ? "bg-[#0F766E] text-white font-semibold" : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <LoadingSpinner text="Fetching dispatches..." />
        ) : blogs.length === 0 ? (
          <EmptyState
            title="No articles found"
            description="No magazine dispatches match your search keywords or topic. Try resetting your search or choosing another category."
            actionText="Reset Filters"
            onAction={() => {
              setSelectedCat("All");
              setSearch("");
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((b) => (
              <BlogCard key={b.id} blog={b} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
