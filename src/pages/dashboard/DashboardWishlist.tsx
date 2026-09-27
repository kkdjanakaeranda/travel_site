import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, Trash2, ArrowRight } from "lucide-react";
import { useWishlistStore } from "../../stores/useWishlistStore";
import { tourService } from "../../services/tourService";
import { destinationService } from "../../services/destinationService";
import { Tour, Destination } from "../../types";
import { TourCard } from "../../components/travel/TourCard";
import { DestinationCard } from "../../components/travel/DestinationCard";
import { EmptyState } from "../../components/common/EmptyState";
import { LoadingSpinner } from "../../components/common/LoadingSpinner";

export const DashboardWishlist: React.FC = () => {
  const { tours: tourIds, destinations: destIds, totalWishlistCount } = useWishlistStore();
  const [tours, setTours] = useState<Tour[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const allTours = await tourService.getTours();
      const allDests = await destinationService.getDestinations();
      setTours(allTours.filter((t) => tourIds.includes(t.id)));
      setDestinations(allDests.filter((d) => destIds.includes(d.id)));
      setLoading(false);
    };
    fetch();
  }, [tourIds, destIds]);

  if (loading) return <LoadingSpinner text="Gathering your saved sanctuaries..." />;

  if (totalWishlistCount() === 0) {
    return (
      <EmptyState
        title="You haven't saved any trips yet."
        description="Click the heart icon on any tour or destination to save it here for future consideration."
        actionText="Explore Tours"
        onAction={() => window.location.assign("/tours")}
      />
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-bold font-display text-slate-900">Saved Wishlist</h2>
        <p className="text-xs text-slate-500">Your curated bucket list of journeys and sanctuaries.</p>
      </div>

      {tours.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-900">Saved Expeditions ({tours.length})</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {tours.map((t) => (
              <TourCard key={t.id} tour={t} />
            ))}
          </div>
        </div>
      )}

      {destinations.length > 0 && (
        <div className="space-y-4 pt-6 border-t border-slate-200">
          <h3 className="text-base font-bold text-slate-900">Saved Destinations ({destinations.length})</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {destinations.map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
