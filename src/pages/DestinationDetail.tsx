import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  Calendar,
  CheckCircle2,
  Compass,
  ArrowRight,
  HelpCircle,
  Sparkles,
} from "lucide-react";
import { destinationService } from "../services/destinationService";
import { tourService } from "../services/tourService";
import { hotelService } from "../services/hotelService";
import { Destination, Tour, Hotel } from "../types";
import { TourCard } from "../components/travel/TourCard";
import { HotelCard } from "../components/travel/HotelCard";
import { Button } from "../components/common/Button";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { ImageWithFallback } from "../components/common/ImageWithFallback";
import { formatPrice } from "../utils/formatters";
import { updateSEO } from "../utils/seo";

export const DestinationDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [destination, setDestination] = useState<Destination | null>(null);
  const [tours, setTours] = useState<Tour[]>([]);
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      if (!slug) return;
      setLoading(true);
      const dest = await destinationService.getDestinationBySlug(slug);
      setDestination(dest);
      if (dest) {
        updateSEO(`${dest.name} Travel Guide | WanderLuxe`, dest.shortDescription);
        const [relatedTours, relatedHotels] = await Promise.all([
          tourService.getTours({ destination: dest.name }),
          hotelService.getHotels({ destination: dest.name }),
        ]);
        setTours(relatedTours.length > 0 ? relatedTours : await tourService.getFeaturedTours());
        setHotels(relatedHotels);
      }
      setLoading(false);
    };
    fetch();
  }, [slug]);

  if (loading) return <LoadingSpinner text="Unveiling destination details..." className="min-h-screen" />;
  if (!destination) {
    return (
      <div className="py-32 text-center">
        <h2 className="text-2xl font-bold">Destination Not Found</h2>
        <Link to="/destinations" className="mt-4 inline-block text-[#0F766E] font-semibold">
          Return to All Destinations
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Hero Showcase */}
      <div className="relative h-[65vh] min-h-[480px] overflow-hidden">
        <ImageWithFallback src={destination.image} alt={destination.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/50" />

        <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-12 text-white">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-3 w-fit">
            <MapPin className="w-3.5 h-3.5 text-amber-300" /> {destination.country} • {destination.region}
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-display tracking-tight text-white mb-4">
            {destination.name}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            {destination.shortDescription}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        {/* Overview & Best Time */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold font-display text-slate-900">Destination Overview</h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{destination.description}</p>

            {/* Top Attractions */}
            <div className="pt-4">
              <h3 className="text-lg font-bold text-slate-900 mb-3">Top Highlights & Attractions</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {destination.topAttractions.map((att, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-2xl bg-white border border-slate-200/80">
                    <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-slate-800">{att}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Info Box */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-soft-sm space-y-6">
            <h3 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
              Travel Logistics
            </h3>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#0F766E]" /> Best Season to Visit
              </span>
              <p className="text-sm font-semibold text-slate-800">{destination.bestTimeToVisit}</p>
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Starting Package Rate
              </span>
              <p className="text-2xl font-bold font-display text-[#0F766E]">
                {formatPrice(destination.startingPrice)}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <Link to="/trip-planner">
                <Button variant="accent" className="w-full justify-center">
                  Add to Custom Itinerary
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Curated Tours to this Destination */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] block mb-1">
                Expeditions
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
                Recommended Tours for {destination.name}
              </h2>
            </div>
            <Link to="/tours">
              <Button variant="outline" size="sm">View All Tours</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tours.slice(0, 3).map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>

        {/* Boutique Stays & Sanctuaries in this Destination */}
        {hotels.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] block mb-1">
                  Sanctuaries
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
                  Boutique Hotels & Retreats in {destination.name}
                </h2>
              </div>
              <Link to="/hotels">
                <Button variant="outline" size="sm">View All Hotels</Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {hotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))}
            </div>
          </div>
        )}

        {/* Frequently Asked Questions */}
        {destination.faqs && destination.faqs.length > 0 && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-soft-sm">
            <h3 className="text-xl font-bold font-display text-slate-900 mb-6 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#0F766E]" /> Frequently Asked Questions
            </h3>
            <div className="space-y-4">
              {destination.faqs.map((faq, i) => (
                <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <h4 className="text-sm font-bold text-slate-900 mb-1">{faq.question}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
