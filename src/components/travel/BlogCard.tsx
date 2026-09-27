import React from "react";
import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Blog } from "../../types";
import { formatDate } from "../../utils/formatters";
import { ImageWithFallback } from "../common/ImageWithFallback";
import { cn } from "../../utils/cn";

export const BlogCard: React.FC<{ blog: Blog; className?: string }> = ({ blog, className }) => {
  return (
    <article
      className={cn(
        "group relative flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-soft-sm hover:shadow-soft-xl hover:-translate-y-1 transition-all duration-300",
        className
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <ImageWithFallback
          src={blog.image}
          alt={blog.title}
          className="group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/95 backdrop-blur-md text-[#0F766E] shadow-sm">
            {blog.category}
          </span>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> {formatDate(blog.date)}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {blog.readTime}
            </span>
          </div>

          <Link to={`/blog/${blog.slug}`}>
            <h3 className="text-lg font-bold font-display text-slate-900 group-hover:text-[#0F766E] transition-colors line-clamp-2 mb-2 leading-snug">
              {blog.title}
            </h3>
          </Link>

          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
            {blog.excerpt}
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2.5">
            <img
              src={blog.author.avatar}
              alt={blog.author.name}
              className="w-7 h-7 rounded-full object-cover"
            />
            <span className="text-xs font-semibold text-slate-700">{blog.author.name}</span>
          </div>

          <Link
            to={`/blog/${blog.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:text-[#0D9488] min-h-[44px]"
          >
            <span>Read Article</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};
