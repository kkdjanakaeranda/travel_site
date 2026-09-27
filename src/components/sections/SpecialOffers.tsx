import React from "react";
import { Link } from "react-router-dom";
import { Tag, ArrowRight, Clock } from "lucide-react";
import { Tour } from "../../types";
import { formatPrice } from "../../utils/formatters";
import { ImageWithFallback } from "../common/ImageWithFallback";
import { Button } from "../common/Button";

export const SpecialOffers: React.FC<{ tours: Tour[] }> = ({ tours }) => {
  const offerTours = tours.filter((t) => t.specialOffer).slice(0, 2);
  if (offerTours.length === 0) return null;

  return (
    <section className="py-20 bg-gradient-to-br from-teal-900 via-[#0F766E] to-sky-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-300 flex items-center gap-1.5 mb-2">
              <Tag className="w-4 h-4" /> Limited Season Deals
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight">
              Exclusive Curated Journeys
            </h2>
          </div>
          <Link to="/tours">
            <Button variant="accent" size="sm">
              View All Offers
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {offerTours.map((tour) => (
            <div
              key={tour.id}
              className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/20 flex flex-col sm:flex-row gap-6 items-center hover:bg-white/15 transition-all shadow-soft-xl"
            >
              <div className="w-full sm:w-1/2 aspect-[4/3] rounded-2xl overflow-hidden shrink-0">
                <ImageWithFallback src={tour.images[0]} alt={tour.title} className="w-full h-full object-cover" />
              </div>

              <div className="flex-1 flex flex-col justify-between text-left space-y-4">
                <div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F59E0B] text-slate-900 inline-block mb-2">
                    Save {tour.specialOffer?.discountPercent}% Off
                  </span>
                  <h3 className="text-xl font-bold font-display text-white line-clamp-2 leading-snug">
                    {tour.title}
                  </h3>
                  <p className="text-xs text-slate-200 mt-2 line-clamp-2">
                    {tour.shortDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <div>
                    <span className="text-xs line-through text-slate-300 mr-2">
                      {formatPrice(tour.specialOffer?.originalPrice || tour.price * 1.2)}
                    </span>
                    <span className="text-2xl font-bold text-amber-300">
                      {formatPrice(tour.price)}
                    </span>
                  </div>
                  <Link to={`/tours/${tour.slug}`}>
                    <Button variant="primary" size="sm" className="bg-white text-[#0F766E] hover:bg-slate-100 font-bold">
                      Book Deal
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
