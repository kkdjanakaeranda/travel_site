import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Calendar, Clock, Share2, Facebook, Twitter, Linkedin, ArrowLeft } from "lucide-react";
import { blogService } from "../services/blogService";
import { Blog } from "../types";
import { formatDate } from "../utils/formatters";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { ImageWithFallback } from "../components/common/ImageWithFallback";
import { NewsletterSection } from "../components/sections/NewsletterSection";
import { useToastStore } from "../stores/useToastStore";
import { updateSEO } from "../utils/seo";

export const BlogDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToastStore();

  useEffect(() => {
    const fetch = async () => {
      if (!slug) return;
      setLoading(true);
      const data = await blogService.getBlogBySlug(slug);
      setBlog(data);
      if (data) {
        updateSEO(`${data.title} | WanderLuxe Magazine`, data.excerpt);
      }
      setLoading(false);
    };
    fetch();
  }, [slug]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    addToast("Article link copied to clipboard!", "success");
  };

  if (loading) return <LoadingSpinner text="Loading article..." className="min-h-screen" />;
  if (!blog) {
    return (
      <div className="py-32 text-center">
        <h2 className="text-2xl font-bold">Article Not Found</h2>
        <Link to="/blog" className="mt-4 inline-block text-[#0F766E] font-semibold">
          Return to Magazine
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 bg-[#F8FAFC]">
      {/* Header Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] hover:underline mb-6">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to All Articles
        </Link>

        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-[#0F766E] border border-teal-200 block w-fit mb-3">
          {blog.category}
        </span>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-slate-900 tracking-tight leading-tight mb-4">
          {blog.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-slate-200/80 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
              <ImageWithFallback src={blog.author.avatar} alt={blog.author.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="font-bold text-slate-900">{blog.author.name}</p>
              <p className="text-slate-400">{blog.author.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {formatDate(blog.date)}</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {blog.readTime}</span>
            <button onClick={handleShare} className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 min-h-[44px]">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Image */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="aspect-[16/9] rounded-3xl overflow-hidden shadow-soft-md">
          <ImageWithFallback src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Article Prose Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-soft-sm space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
          <p className="text-base sm:text-lg text-slate-900 font-medium italic border-l-4 border-[#0F766E] pl-4 my-4">
            "{blog.excerpt}"
          </p>
          <div className="space-y-4">
            {blog.content.split("\n\n").map((para, i) => {
              if (para.startsWith("## ")) {
                return <h2 key={i} className="text-2xl font-bold font-display text-slate-900 mt-8 mb-3">{para.replace("## ", "")}</h2>;
              }
              if (para.startsWith("### ")) {
                return <h3 key={i} className="text-lg font-bold text-slate-900 mt-6 mb-2">{para.replace("### ", "")}</h3>;
              }
              return <p key={i} className="text-slate-600 leading-relaxed">{para}</p>;
            })}
          </div>

          <div className="pt-8 border-t border-slate-100 flex flex-wrap gap-2">
            {blog.tags.map((tag, idx) => (
              <span key={idx} className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-16">
        <NewsletterSection />
      </div>
    </div>
  );
};
