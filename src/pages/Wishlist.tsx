import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, Compass, MapPin, Activity as ActivityIcon, Hotel as HotelIcon } from "lucide-react";
import { useWishlistStore } from "../stores/useWishlistStore";
import { tourService } from "../services/tourService";
import { destinationService } from "../services/destinationService";
import { activityService } from "../services/activityService";
import { hotelService } from "../services/hotelService";
import { Tour, Destination, Activity, Hotel } from "../types";
import { TourCard } from "../components/travel/TourCard";
import { DestinationCard } from "../components/travel/DestinationCard";
import { ActivityCard } from "../components/travel/ActivityCard";
import { HotelCard } from "../components/travel/HotelCard";
import { EmptyState } from "../components/common/EmptyState";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { updateSEO } from "../utils/seo";

export const Wishlist: React.FC = () => {
  const navigate = useNavigate();
  const { tours: tourIds, destinations: destIds, activities: actIds, hotels: hotelIds, totalWishlistCount } = useWishlistStore();
  const [tours, setTours] = useState<Tour[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    updateSEO("Saved Wishlist | WanderLuxe", "View and manage your curated bucket list of tours, destinations, activities, and stays.");
  }, []);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const [allTours, allDests, allActs, allHotels] = await Promise.all([
          tourService.getTours(),
          destinationService.getDestinations(),
          activityService.getActivities(),
          hotelService.getHotels(),
        ]);
        setTours(allTours.filter((t) => tourIds.includes(t.id)));
        setDestinations(allDests.filter((d) => destIds.includes(d.id)));
        setActivities(allActs.filter((a) => actIds.includes(a.id)));
        setHotels(allHotels.filter((h) => hotelIds.includes(h.id)));
      } catch (err) {
        console.error("Failed to load wishlist items", err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [tourIds, destIds, actIds, hotelIds]);

  if (loading) return <LoadingSpinner text="Gathering your saved wishlist..." className="min-h-screen" />;

  const count = totalWishlistCount();

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-[#0F172A] text-white py-14 mb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F59E0B] bg-amber-950/60 px-3.5 py-1 rounded-full border border-amber-800 inline-block mb-3">
            Personal Collection
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white mb-3">
            Your Saved Wishlist
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            {count === 0
              ? "You haven't saved any experiences yet. Click the heart icon on any tour, destination, or hotel to keep track of it."
              : `You have saved ${count} extraordinary experiences for your future expeditions.`}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {count === 0 ? (
          <EmptyState
            title="Your Wishlist is Empty"
            description="Explore our handpicked collection of journeys, stays, and activities to curate your bespoke bucket list."
            actionText="Browse Expeditions"
            onAction={() => navigate("/tours")}
          />
        ) : (
          <div className="space-y-12">
            {/* Tours */}
            {tours.length > 0 && (
              <section className="space-y-6">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-200">
                  <Compass className="w-5 h-5 text-[#0F766E]" />
                  <h2 className="text-xl font-bold font-display text-slate-900">
                    Saved Tours & Expeditions ({tours.length})
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {tours.map((t) => (
                    <TourCard key={t.id} tour={t} />
                  ))}
                </div>
              </section>
            )}

            {/* Destinations */}
            {destinations.length > 0 && (
              <section className="space-y-6">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-200">
                  <MapPin className="w-5 h-5 text-[#0284C7]" />
                  <h2 className="text-xl font-bold font-display text-slate-900">
                    Saved Destinations ({destinations.length})
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {destinations.map((d) => (
                    <DestinationCard key={d.id} destination={d} />
                  ))}
                </div>
              </section>
            )}

            {/* Activities */}
            {activities.length > 0 && (
              <section className="space-y-6">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-200">
                  <ActivityIcon className="w-5 h-5 text-[#F59E0B]" />
                  <h2 className="text-xl font-bold font-display text-slate-900">
                    Saved Activities & Day Trips ({activities.length})
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {activities.map((a) => (
                    <ActivityCard key={a.id} activity={a} />
                  ))}
                </div>
              </section>
            )}

            {/* Hotels */}
            {hotels.length > 0 && (
              <section className="space-y-6">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-200">
                  <HotelIcon className="w-5 h-5 text-[#0F766E]" />
                  <h2 className="text-xl font-bold font-display text-slate-900">
                    Saved Boutique Hotels & Lodges ({hotels.length})
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {hotels.map((h) => (
                    <HotelCard key={h.id} hotel={h} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
