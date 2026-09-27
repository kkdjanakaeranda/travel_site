import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Compass, Sparkles, MapPin, Award } from "lucide-react";
import { Hero } from "../components/sections/Hero";
import { WhyChooseUs } from "../components/sections/WhyChooseUs";
import { SpecialOffers } from "../components/sections/SpecialOffers";
import { NewsletterSection } from "../components/sections/NewsletterSection";
import { DestinationCard } from "../components/travel/DestinationCard";
import { TourCard } from "../components/travel/TourCard";
import { ReviewCard } from "../components/travel/ReviewCard";
import { BlogCard } from "../components/travel/BlogCard";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { Button } from "../components/common/Button";
import { destinationService } from "../services/destinationService";
import { tourService } from "../services/tourService";
import { reviewService } from "../services/reviewService";
import { blogService } from "../services/blogService";
import { Destination, Tour, Review, Blog } from "../types";
import { updateSEO } from "../utils/seo";

export const Home: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [featuredTours, setFeaturedTours] = useState<Tour[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [recentBlogs, setRecentBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    updateSEO(
      "Discover Your Next Great Adventure | WanderLuxe",
      "Explore curated luxury expeditions, private wildlife safaris, and cultural odysseys across Sri Lanka and worldwide."
    );

    const loadHomeData = async () => {
      try {
        const [dests, tours, revs, blogs] = await Promise.all([
          destinationService.getFeaturedDestinations(),
          tourService.getFeaturedTours(),
          reviewService.getReviews(3),
          blogService.getRecentBlogs(3),
        ]);
        setDestinations(dests);
        setFeaturedTours(tours);
        setReviews(revs);
        setRecentBlogs(blogs);
      } catch (err) {
        console.error("Failed loading homepage data", err);
      } finally {
        setLoading(false);
      }
    };

    loadHomeData();
  }, []);

  if (loading) {
    return <LoadingSpinner text="Curating extraordinary travel journeys..." className="min-h-screen" />;
  }

  return (
    <div className="space-y-0">
      {/* 1. Full Screen Hero Section */}
      <Hero />

      {/* 2. Popular Destinations Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] block mb-2">
              Inspiring Sanctuaries
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
              Popular Global Destinations
            </h2>
          </div>
          <Link to="/destinations">
            <Button variant="outline" size="sm" className="gap-2">
              <span>View All 15+ Destinations</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {destinations.slice(0, 4).map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </section>

      {/* 3. Featured Tours & Expeditions */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] block mb-2">
                Handcrafted Journeys
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
                Featured Expeditions & Packages
              </h2>
            </div>
            <Link to="/tours">
              <Button variant="primary" size="sm" className="gap-2">
                <span>Browse All 20+ Tours</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTours.slice(0, 6).map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <WhyChooseUs />

      {/* 5. Experience Categories Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] block mb-2">
            Curate by Passion
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            Travel by Experience
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-3">
            Choose what moves you: from serene mountaintop meditation to roaring wildlife game drives and reef surfing.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { name: "Wildlife", count: "8 Tours", icon: "🐘", link: "/tours?cat=Wildlife" },
            { name: "Adventure", count: "12 Tours", icon: "⛰️", link: "/tours?cat=Adventure" },
            { name: "Cultural", count: "10 Tours", icon: "🏛️", link: "/tours?cat=Cultural" },
            { name: "Beach & Surf", count: "9 Tours", icon: "🏄‍♂️", link: "/tours?cat=Beach" },
            { name: "Wellness", count: "6 Tours", icon: "🧘‍♀️", link: "/tours?cat=Wellness" },
            { name: "Photography", count: "7 Tours", icon: "📸", link: "/tours?cat=Photography" },
          ].map((exp, i) => (
            <Link
              key={i}
              to={exp.link}
              className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm hover:shadow-soft-md hover:border-[#0F766E] hover:-translate-y-1 transition-all text-center group"
            >
              <span className="text-3xl block mb-3 group-hover:scale-110 transition-transform">{exp.icon}</span>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#0F766E] transition-colors">{exp.name}</h3>
              <p className="text-[11px] text-slate-400 mt-1">{exp.count}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Special Offers Section */}
      <SpecialOffers tours={featuredTours} />

      {/* 7. Travel Testimonials Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] block mb-2">
            Verified Experiences
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            Memories Shared by Our Travelers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <ReviewCard key={rev.id} review={rev} />
          ))}
        </div>
      </section>

      {/* 8. Travel Inspiration & Blog Dispatches */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] block mb-2">
                Curator Dispatches
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
                Stories from the Field
              </h2>
            </div>
            <Link to="/blog">
              <Button variant="outline" size="sm" className="gap-2">
                <span>View All Articles</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentBlogs.map((b) => (
              <BlogCard key={b.id} blog={b} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Newsletter Section */}
      <NewsletterSection />
    </div>
  );
};
