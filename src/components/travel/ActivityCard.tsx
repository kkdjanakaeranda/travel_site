import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Clock, Heart } from "lucide-react";
import { Activity } from "../../types";
import { formatPrice } from "../../utils/formatters";
import { ImageWithFallback } from "../common/ImageWithFallback";
import { StarRating } from "../common/StarRating";
import { useWishlistStore } from "../../stores/useWishlistStore";
import { useToastStore } from "../../stores/useToastStore";
import { cn } from "../../utils/cn";

export const ActivityCard: React.FC<{ activity: Activity; className?: string }> = ({ activity, className }) => {
  const { toggleActivity, isActivityInWishlist } = useWishlistStore();
  const { addToast } = useToastStore();
  const isFav = isActivityInWishlist(activity.id);

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    const added = toggleActivity(activity.id);
    addToast(
      added ? `Added ${activity.name} to wishlist` : `Removed ${activity.name} from wishlist`,
      added ? "success" : "info"
    );
  };

  return (
    <div
      className={cn(
        "group relative flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-soft-sm hover:shadow-soft-xl hover:-translate-y-1 transition-all duration-300",
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <ImageWithFallback
          src={activity.image}
          alt={activity.name}
          className="group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/95 backdrop-blur-md text-[#0284C7] shadow-sm">
            {activity.category}
          </span>
        </div>
        <button
          onClick={handleFavorite}
          aria-label="Save activity to wishlist"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-700 hover:text-rose-500 hover:scale-110 active:scale-95 transition-all shadow-sm min-h-[44px] min-w-[44px]"
        >
          <Heart className={cn("w-4 h-4", isFav && "fill-rose-500 text-rose-500")} />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#0F766E]" /> {activity.duration}
            </span>
            <StarRating rating={activity.rating} reviewCount={activity.reviewCount} size="sm" />
          </div>
          <h3 className="text-base font-bold font-display text-slate-900 group-hover:text-[#0F766E] transition-colors line-clamp-1 mb-1">
            {activity.name}
          </h3>
          <p className="text-xs text-slate-400 flex items-center gap-1 mb-3">
            <MapPin className="w-3 h-3 text-[#0F766E]" /> {activity.location}
          </p>
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
            {activity.description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div>
            <span className="text-[11px] text-slate-400 block font-medium">Price</span>
            <span className="text-lg font-bold text-[#0F766E]">
              {formatPrice(activity.price)}
            </span>
          </div>
          <Link
            to={`/contact?subject=Activity%20Expedition%20Inquiry&activity=${encodeURIComponent(activity.name)}`}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#0F766E] hover:bg-[#0D9488] text-white transition-colors min-h-[44px] inline-flex items-center justify-center"
          >
            Inquire Event
          </Link>
        </div>
      </div>
    </div>
  );
};
