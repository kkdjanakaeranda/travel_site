const fs = require("fs");
const path = require("path");

const destinationCardCode = `import React from "react";
import { Link } from "react-router-dom";
import { MapPin, ArrowRight, Heart } from "lucide-react";
import { Destination } from "../../types";
import { formatPrice } from "../../utils/formatters";
import { ImageWithFallback } from "../common/ImageWithFallback";
import { useWishlistStore } from "../../stores/useWishlistStore";
import { useToastStore } from "../../stores/useToastStore";
import { cn } from "../../utils/cn";

export const DestinationCard: React.FC<{ destination: Destination; className?: string }> = ({
  destination,
  className,
}) => {
  const { toggleDestination, isDestinationInWishlist } = useWishlistStore();
  const { addToast } = useToastStore();
  const isFav = isDestinationInWishlist(destination.id);

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleDestination(destination.id);
    addToast(
      added ? \`Added \${destination.name} to wishlist\` : \`Removed \${destination.name} from wishlist\`,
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
          src={destination.image}
          alt={destination.name}
          className="group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-md text-slate-800 shadow-sm flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#0F766E]" /> {destination.country}
          </span>
        </div>
        <button
          onClick={handleFavorite}
          aria-label="Save destination to wishlist"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-700 hover:text-rose-500 hover:scale-110 active:scale-95 transition-all shadow-sm min-h-[44px] min-w-[44px]"
        >
          <Heart className={cn("w-4 h-4", isFav && "fill-rose-500 text-rose-500")} />
        </button>
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <p className="text-xs font-medium text-amber-300 uppercase tracking-wider mb-1">
            {destination.tourCount} Curated Tours
          </p>
          <h3 className="text-xl font-bold font-display text-white group-hover:text-amber-300 transition-colors line-clamp-1">
            {destination.name}
          </h3>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <p className="text-xs text-slate-500 line-clamp-2 mb-4 leading-relaxed">
          {destination.shortDescription}
        </p>
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div>
            <span className="text-[11px] text-slate-400 block font-medium">Starting from</span>
            <span className="text-lg font-bold text-[#0F766E]">
              {formatPrice(destination.startingPrice)}
            </span>
          </div>
          <Link
            to={\`/destinations/\${destination.slug}\`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:text-[#0D9488] min-h-[44px] px-2"
          >
            <span>Explore</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
`;

const tourCardCode = `import React from "react";
import { Link } from "react-router-dom";
import { Clock, MapPin, Heart, ArrowRight } from "lucide-react";
import { Tour } from "../../types";
import { formatPrice } from "../../utils/formatters";
import { ImageWithFallback } from "../common/ImageWithFallback";
import { StarRating } from "../common/StarRating";
import { useWishlistStore } from "../../stores/useWishlistStore";
import { useToastStore } from "../../stores/useToastStore";
import { cn } from "../../utils/cn";

export const TourCard: React.FC<{ tour: Tour; className?: string }> = ({ tour, className }) => {
  const { toggleTour, isTourInWishlist } = useWishlistStore();
  const { addToast } = useToastStore();
  const isFav = isTourInWishlist(tour.id);

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleTour(tour.id);
    addToast(
      added ? \`Saved "\${tour.title}" to wishlist\` : \`Removed "\${tour.title}" from wishlist\`,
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
          src={tour.images[0]}
          alt={tour.title}
          className="group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 flex flex-col gap-1.5">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/95 backdrop-blur-md text-[#0F766E] shadow-sm">
            {tour.category}
          </span>
          {tour.specialOffer && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F59E0B] text-slate-900 shadow-sm">
              {tour.specialOffer.badgeText}
            </span>
          )}
        </div>
        <button
          onClick={handleFavorite}
          aria-label="Add tour to wishlist"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-700 hover:text-rose-500 hover:scale-110 active:scale-95 transition-all shadow-sm min-h-[44px] min-w-[44px]"
        >
          <Heart className={cn("w-4 h-4", isFav && "fill-rose-500 text-rose-500")} />
        </button>
        <div className="absolute bottom-3 left-4">
          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-black/60 backdrop-blur-md text-white flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-400" /> {tour.duration}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs text-slate-500 flex items-center gap-1 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#0F766E] shrink-0" /> {tour.destinationName}
            </span>
            <StarRating rating={tour.rating} reviewCount={tour.reviewCount} size="sm" />
          </div>
          <Link to={\`/tours/\${tour.slug}\`}>
            <h3 className="text-base font-bold font-display text-slate-900 group-hover:text-[#0F766E] transition-colors line-clamp-1 mb-2">
              {tour.title}
            </h3>
          </Link>
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
            {tour.shortDescription}
          </p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div>
            <span className="text-[11px] text-slate-400 block font-medium">From</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-slate-900">
                {formatPrice(tour.price)}
              </span>
              <span className="text-xs text-slate-400">/ person</span>
            </div>
          </div>
          <Link
            to={\`/tours/\${tour.slug}\`}
            className="inline-flex items-center gap-1 text-xs font-semibold bg-teal-50 hover:bg-teal-100 text-[#0F766E] px-3.5 py-2 rounded-xl transition-colors min-h-[44px]"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
`;

fs.writeFileSync(path.resolve(__dirname, "../src/components/travel/DestinationCard.tsx"), destinationCardCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/travel/TourCard.tsx"), tourCardCode, "utf8");
console.log("DestinationCard and TourCard generated!");
