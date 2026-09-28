import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Compass, MapPin, Activity as ActivityIcon, Hotel as HotelIcon } from "lucide-react";
import { useWishlistStore } from "../../stores/useWishlistStore";
import { tourService } from "../../services/tourService";
import { destinationService } from "../../services/destinationService";
import { activityService } from "../../services/activityService";
import { hotelService } from "../../services/hotelService";
import { Tour, Destination, Activity, Hotel } from "../../types";
import { TourCard } from "../../components/travel/TourCard";
import { DestinationCard } from "../../components/travel/DestinationCard";
import { ActivityCard } from "../../components/travel/ActivityCard";
import { HotelCard } from "../../components/travel/HotelCard";
import { EmptyState } from "../../components/common/EmptyState";
import { LoadingSpinner } from "../../components/common/LoadingSpinner";

export const DashboardWishlist: React.FC = () => {
  const { tours: tourIds, destinations: destIds, activities: actIds, hotels: hotelIds, totalWishlistCount } = useWishlistStore();
  const [tours, setTours] = useState<Tour[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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
        console.error("Failed to fetch wishlist items", err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [tourIds, destIds, actIds, hotelIds]);

  if (loading) return <LoadingSpinner text="Gathering your saved sanctuaries..." />;

  if (totalWishlistCount() === 0) {
    return (
      <EmptyState
        title="You haven't saved any trips yet."
        description="Click the heart icon on any tour, destination, activity, or hotel to save it here for future consideration."
        actionText="Explore Tours"
        onAction={() => navigate("/tours")}
      />
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-bold font-display text-slate-900">Saved Wishlist</h2>
        <p className="text-xs text-slate-500">Your curated bucket list of journeys, stays, and experiences.</p>
      </div>

      {tours.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#0F766E]" /> Saved Expeditions ({tours.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {tours.map((t) => (
              <TourCard key={t.id} tour={t} />
            ))}
          </div>
        </div>
      )}

      {destinations.length > 0 && (
        <div className="space-y-4 pt-6 border-t border-slate-200">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#0284C7]" /> Saved Destinations ({destinations.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {destinations.map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
        </div>
      )}

      {activities.length > 0 && (
        <div className="space-y-4 pt-6 border-t border-slate-200">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <ActivityIcon className="w-4 h-4 text-[#F59E0B]" /> Saved Activities ({activities.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {activities.map((a) => (
              <ActivityCard key={a.id} activity={a} />
            ))}
          </div>
        </div>
      )}

      {hotels.length > 0 && (
        <div className="space-y-4 pt-6 border-t border-slate-200">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <HotelIcon className="w-4 h-4 text-[#0F766E]" /> Saved Boutique Hotels ({hotels.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {hotels.map((h) => (
              <HotelCard key={h.id} hotel={h} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
