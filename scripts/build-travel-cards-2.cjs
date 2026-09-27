const fs = require("fs");
const path = require("path");

const activityCardCode = `import React from "react";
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
      added ? \`Added \${activity.name} to wishlist\` : \`Removed \${activity.name} from wishlist\`,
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
          <button
            onClick={() => addToast(\`Booked experience: \${activity.name}\`, "success")}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#0F766E] hover:bg-[#0D9488] text-white transition-colors min-h-[44px]"
          >
            Book Experience
          </button>
        </div>
      </div>
    </div>
  );
};
`;

const hotelCardCode = `import React from "react";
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
      added ? \`Saved \${hotel.name} to wishlist\` : \`Removed \${hotel.name} from wishlist\`,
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
          <button
            onClick={() => addToast(\`Booking request sent to \${hotel.name}\`, "success")}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#0F766E] hover:bg-[#0D9488] text-white transition-colors min-h-[44px]"
          >
            Check Dates
          </button>
        </div>
      </div>
    </div>
  );
};
`;

const blogCardCode = `import React from "react";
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

          <Link to={\`/blog/\${blog.slug}\`}>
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
            to={\`/blog/\${blog.slug}\`}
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
`;

const reviewCardCode = `import React from "react";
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
`;

fs.writeFileSync(path.resolve(__dirname, "../src/components/travel/ActivityCard.tsx"), activityCardCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/travel/HotelCard.tsx"), hotelCardCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/travel/BlogCard.tsx"), blogCardCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/travel/ReviewCard.tsx"), reviewCardCode, "utf8");

console.log("ActivityCard, HotelCard, BlogCard, ReviewCard generated!");
