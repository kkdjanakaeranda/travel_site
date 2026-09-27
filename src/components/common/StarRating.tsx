import React from "react";
import { Star } from "lucide-react";
import { cn } from "../../utils/cn";

interface StarRatingProps {
  rating: number;
  maxStars?: number;
  reviewCount?: number;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxStars = 5,
  reviewCount,
  showText = true,
  size = "md",
  className,
}) => {
  const iconSizes = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  return (
    <div className={cn("inline-flex items-center gap-1.5", className)}>
      <div className="flex items-center text-amber-400">
        {Array.from({ length: maxStars }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              iconSizes[size],
              i < Math.floor(rating) ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"
            )}
          />
        ))}
      </div>
      {showText && (
        <span className="text-xs font-semibold text-slate-700">
          {rating.toFixed(1)}
          {reviewCount !== undefined && <span className="font-normal text-slate-500 ml-1">({reviewCount})</span>}
        </span>
      )}
    </div>
  );
};
