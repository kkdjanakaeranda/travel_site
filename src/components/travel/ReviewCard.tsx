import React from "react";
import { Quote } from "lucide-react";
import { Review } from "../../types";
import { StarRating } from "../common/StarRating";
import { cn } from "../../utils/cn";

export const ReviewCard: React.FC<{ review: Review; className?: string }> = ({ review, className }) => {
  return (
    <div
      className={cn(
        "flex flex-col justify-between bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-soft-sm hover:shadow-soft-md transition-all",
        className
      )}
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <StarRating rating={review.rating} showText={false} size="sm" />
          <Quote className="w-6 h-6 text-teal-600/30" />
        </div>
        <p className="text-sm text-slate-600 leading-relaxed italic mb-6">
          "{review.comment}"
        </p>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
        <img
          src={review.author.avatar}
          alt={review.author.name}
          className="w-10 h-10 rounded-full object-cover border-2 border-teal-100"
        />
        <div>
          <h4 className="text-sm font-bold text-slate-900">{review.author.name}</h4>
          <p className="text-xs text-slate-400">{review.author.country}</p>
        </div>
      </div>
    </div>
  );
};
