import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Heart, Check } from "lucide-react";
import { Hotel } from "../../types";
import { formatPrice } from "../../utils/formatters";
import { ImageWithFallback } from "../common/ImageWithFallback";
import { StarRating } from "../common/StarRating";
import { useWishlistStore } from "../../stores/useWishlistStore";
import { useToastStore } from "../../stores/useToastStore";
import { cn } from "../../utils/cn";

export const HotelCard: React.FC<{ hotel: Hotel; className?: string }> = ({ hotel, className }) => {
  const { toggleHotel, isHotelInWishlist } = useWishlistStore();
  const { addToast } = useToastStore();
  const isFav = isHotelInWishlist(hotel.id);

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    const added = toggleHotel(hotel.id);
    addToast(
      added ? `Saved ${hotel.name} to wishlist` : `Removed ${hotel.name} from wishlist`,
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
      <div className="relative aspect-[16/10] overflow-hidden">
        <ImageWithFallback
          src={hotel.image}
          alt={hotel.name}
          className="group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/95 backdrop-blur-md text-[#0F766E] shadow-sm">
            {hotel.type}
          </span>
        </div>
        <button
          onClick={handleFavorite}
          aria-label="Save hotel to wishlist"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-700 hover:text-rose-500 hover:scale-110 active:scale-95 transition-all shadow-sm min-h-[44px] min-w-[44px]"
        >
          <Heart className={cn("w-4 h-4", isFav && "fill-rose-500 text-rose-500")} />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <StarRating rating={hotel.rating} reviewCount={hotel.reviewCount} size="sm" />
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#0F766E]" /> {hotel.destinationName}
            </span>
          </div>

          <h3 className="text-base font-bold font-display text-slate-900 group-hover:text-[#0F766E] transition-colors line-clamp-1 mb-1">
            {hotel.name}
          </h3>
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
            {hotel.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {hotel.facilities.slice(0, 3).map((f, i) => (
              <span key={i} className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 text-[11px] flex items-center gap-1">
                <Check className="w-3 h-3 text-teal-600" /> {f}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div>
            <span className="text-[11px] text-slate-400 block font-medium">Nightly rate</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-slate-900">
                {formatPrice(hotel.pricePerNight)}
              </span>
              <span className="text-xs text-slate-400">/ night</span>
            </div>
          </div>
          <Link
            to={`/contact?subject=Boutique%20Hotel%20Inquiry&hotel=${encodeURIComponent(hotel.name)}`}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#0F766E] hover:bg-[#0D9488] text-white transition-colors min-h-[44px] inline-flex items-center justify-center"
          >
            Inquire Stay
          </Link>
        </div>
      </div>
    </div>
  );
};
