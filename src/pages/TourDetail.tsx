import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  Clock,
  MapPin,
  Users,
  Compass,
  Check,
  X,
  Heart,
  Calendar,
  Shield,
  HelpCircle,
} from "lucide-react";
import { tourService } from "../services/tourService";
import { Tour } from "../types";
import { ItineraryTimeline } from "../components/travel/ItineraryTimeline";
import { TourCard } from "../components/travel/TourCard";
import { StarRating } from "../components/common/StarRating";
import { Button } from "../components/common/Button";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { ImageWithFallback } from "../components/common/ImageWithFallback";
import { formatPrice } from "../utils/formatters";
import { useWishlistStore } from "../stores/useWishlistStore";
import { useToastStore } from "../stores/useToastStore";
import { updateSEO } from "../utils/seo";

export const TourDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [tour, setTour] = useState<Tour | null>(null);
  const [relatedTours, setRelatedTours] = useState<Tour[]>([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedDate, setSelectedDate] = useState("");
  const [loading, setLoading] = useState(true);

  const { toggleTour, isTourInWishlist } = useWishlistStore();
  const { addToast } = useToastStore();
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      if (!slug) return;
      setLoading(true);
      const data = await tourService.getTourBySlug(slug);
      setTour(data);
      if (data) {
        updateSEO(`${data.title} | WanderLuxe`, data.shortDescription);
        if (data.availableDates && data.availableDates.length > 0) {
          setSelectedDate(data.availableDates[0]);
        }
        const rel = await tourService.getRelatedTours(data.destinationId, data.id);
        setRelatedTours(rel);
      }
      setLoading(false);
    };
    fetch();
  }, [slug]);

  if (loading) return <LoadingSpinner text="Preparing journey itinerary..." className="min-h-screen" />;
  if (!tour) {
    return (
      <div className="py-32 text-center">
        <h2 className="text-2xl font-bold">Tour Not Found</h2>
        <Link to="/tours" className="mt-4 inline-block text-[#0F766E] font-semibold">
          Return to Tour Catalog
        </Link>
      </div>
    );
  }

  const isFav = isTourInWishlist(tour.id);

  const handleBookNow = () => {
    navigate(`/booking/${tour.id}?date=${selectedDate}`);
  };

  return (
    <div className="pt-24 pb-24 bg-[#F8FAFC]">
      {/* Breadcrumb & Title Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Link to="/" className="hover:text-[#0F766E]">Home</Link>
            <span>/</span>
            <Link to="/tours" className="hover:text-[#0F766E]">Tours</Link>
            <span>/</span>
            <span className="text-slate-800 font-medium truncate max-w-xs">{tour.title}</span>
          </div>

          <button
            onClick={() => {
              const added = toggleTour(tour.id);
              addToast(added ? "Added tour to wishlist" : "Removed tour from wishlist", added ? "success" : "info");
            }}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:text-rose-500 shadow-soft-sm"
          >
            <Heart className={`w-4 h-4 ${isFav ? "fill-rose-500 text-rose-500" : ""}`} />
            <span>{isFav ? "Saved to Wishlist" : "Save to Wishlist"}</span>
          </button>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-slate-900 tracking-tight leading-tight">
          {tour.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-3 text-xs sm:text-sm text-slate-600">
          <span className="flex items-center gap-1.5 font-medium">
            <MapPin className="w-4 h-4 text-[#0F766E]" /> {tour.location}
          </span>
          <StarRating rating={tour.rating} reviewCount={tour.reviewCount} />
          <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0F766E] font-semibold text-xs border border-teal-200">
            {tour.category}
          </span>
        </div>
      </div>

      {/* Gallery Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-3 aspect-[16/9] rounded-3xl overflow-hidden shadow-soft-md bg-slate-900">
            <ImageWithFallback
              src={tour.images[selectedImage] || tour.images[0]}
              alt={tour.title}
              className="w-full h-full object-cover transition-all duration-300"
            />
          </div>
          <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible">
            {tour.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`relative aspect-[4/3] w-24 lg:w-full rounded-2xl overflow-hidden border-2 transition-all shrink-0 ${
                  selectedImage === idx ? "border-[#0F766E] ring-2 ring-teal-500/20" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <ImageWithFallback src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content & Sticky Booking Widget */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Left Details */}
          <div className="lg:col-span-2 space-y-12">
            {/* Quick Metadata Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft-sm">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#0F766E]" /> Duration
                </span>
                <p className="text-sm font-bold text-slate-800">{tour.duration}</p>
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#0F766E]" /> Max Group
                </span>
                <p className="text-sm font-bold text-slate-800">{tour.maxGroupSize} Guests</p>
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5 text-[#0F766E]" /> Difficulty
                </span>
                <p className="text-sm font-bold text-slate-800">{tour.difficulty}</p>
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-[#0F766E]" /> Language
                </span>
                <p className="text-sm font-bold text-slate-800">{tour.languages.join(", ")}</p>
              </div>
            </div>

            {/* Overview */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-display text-slate-900">About This Journey</h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{tour.description}</p>
            </div>

            {/* Highlights */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-display text-slate-900">Key Expedition Highlights</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tour.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/80">
                    <Check className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-slate-800">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Day by Day Itinerary */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold font-display text-slate-900">Detailed Daily Itinerary</h3>
                <span className="text-xs font-semibold text-slate-500">{tour.itinerary.length} Days Planned</span>
              </div>
              <ItineraryTimeline days={tour.itinerary} />
            </div>

            {/* Included & Excluded */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-display text-slate-900">What’s Included & Excluded</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Included */}
                <div className="bg-white rounded-3xl p-6 border border-teal-200/80 shadow-soft-sm space-y-3">
                  <h4 className="text-sm font-bold text-[#0F766E] uppercase tracking-wider">Inclusions</h4>
                  <ul className="space-y-2.5">
                    {tour.included.map((item, i) => (
                      <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Excluded */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft-sm space-y-3">
                  <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Exclusions</h4>
                  <ul className="space-y-2.5">
                    {tour.excluded.map((item, i) => (
                      <li key={i} className="text-xs text-slate-500 flex items-start gap-2">
                        <X className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sticky Booking Box */}
          <div className="lg:col-span-1 lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-soft-xl space-y-6">
              <div>
                <span className="text-xs text-slate-400 font-medium block">Price per adult</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold font-display text-slate-900">
                    {formatPrice(tour.price)}
                  </span>
                  <span className="text-xs text-slate-500">all inclusive</span>
                </div>
              </div>

              {/* Date Selector */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Select Departure Date
                </label>
                <div className="space-y-2">
                  {tour.availableDates.map((date) => (
                    <label
                      key={date}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer text-xs transition-colors ${
                        selectedDate === date
                          ? "border-[#0F766E] bg-teal-50/50 text-[#0F766E] font-bold"
                          : "border-slate-200 hover:bg-slate-50 text-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        <span>{date}</span>
                      </div>
                      <input
                        type="radio"
                        name="tourDate"
                        checked={selectedDate === date}
                        onChange={() => setSelectedDate(date)}
                        className="accent-[#0F766E]"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Book CTA */}
              <div className="pt-2">
                <Button variant="accent" size="lg" onClick={handleBookNow} className="w-full justify-center shadow-soft-md font-bold">
                  Book This Journey
                </Button>
                <p className="text-[11px] text-slate-400 text-center mt-2.5">
                  Instant confirmation • Free cancellation up to 30 days prior
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Expeditions */}
        {relatedTours.length > 0 && (
          <div className="pt-20 border-t border-slate-200/80 mt-20">
            <h3 className="text-2xl font-bold font-display text-slate-900 mb-8">
              Similar Expeditions You May Admire
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedTours.map((t) => (
                <TourCard key={t.id} tour={t} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
