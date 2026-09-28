import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Compass, Award, ShieldCheck, HeartHandshake, ArrowRight, Star } from "lucide-react";
import { Button } from "../components/common/Button";
import { ImageWithFallback } from "../components/common/ImageWithFallback";
import { updateSEO } from "../utils/seo";

export const About: React.FC = () => {
  useEffect(() => {
    updateSEO("About Us & Conservation Philosophy | WanderLuxe", "Learn about our heritage, travel values, and Sri Lanka roots.");
  }, []);

  const stats = [
    { num: "10+", label: "Years Experience" },
    { num: "50K+", label: "Happy Travelers" },
    { num: "100+", label: "Curated Destinations" },
    { num: "4.9/5", label: "Average Rating" },
  ];

  const team = [
    { name: "Roshan De Silva", role: "Founder & Lead Expedition Architect", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80", bio: "Former wildlife ranger with 18 years exploring Sri Lanka's central highlands and deep marine shelves." },
    { name: "Ananya Senanayake", role: "Head of Cultural Curation", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80", bio: "Archaeology scholar specializing in ancient hydraulic civilizations and colonial fort conservation." },
    { name: "Dr. Rohan Perera", role: "Resident Marine Biologist", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80", bio: "Leading researcher on blue whale migratory acoustics off the southern continental shelf." },
    { name: "Elena Rostova", role: "Director of International Sanctuaries", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80", bio: "Architectural writer and luxury eco-lodge specialist spanning Kyoto, Bali, and the Amalfi Coast." }
  ];

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#F8FAFC]">
      {/* Hero */}
      <div className="bg-[#0F172A] text-white py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] bg-teal-950/60 px-3.5 py-1 rounded-full border border-teal-800 inline-block mb-3">
            Our Story & Values
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-display tracking-tight text-white mb-4">
            Travel Designed for Meaning
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Founded in Colombo with a vision to transcend generic tourism: connecting discerning travelers with genuine, respectful, and transformative travel journeys.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E]">Where It Began</span>
            <h2 className="text-3xl font-bold font-display text-slate-900">
              From Secret Cloud Forests to Global Sanctuaries
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              WanderLuxe started a decade ago with a simple mission: to show travelers Sri Lanka as seen through the eyes of local naturalists, tea growers, and archaeologists. We wanted our guests to hike forgotten trails around Sigiriya, ride the blue train with local storytellers, and sleep in eco-lodges designed by tropical modernists.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Today, that same ethos powers our journeys across Japan, Bali, the Amalfi Coast, and the Maldives: authenticity, deep cultural respect, and uncompromising luxury.
            </p>
          </div>
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-soft-xl">
            <ImageWithFallback src="https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1200&q=80" alt="Ceylon hill country" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Statistics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-white rounded-3xl p-8 border border-slate-200/80 shadow-soft-sm text-center">
          {stats.map((s, i) => (
            <div key={i} className="p-4">
              <span className="text-4xl sm:text-5xl font-extrabold font-display text-[#0F766E] block mb-1">
                {s.num}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Core Values */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">Our Core Principles</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-soft-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#0F766E] flex items-center justify-center font-bold">1</div>
              <h4 className="text-base font-bold text-slate-900">Radical Environmental Stewardship</h4>
              <p className="text-xs text-slate-600 leading-relaxed">We commit 3% of every expedition fee directly to indigenous reforestation and sea turtle hatcheries.</p>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-soft-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#0F766E] flex items-center justify-center font-bold">2</div>
              <h4 className="text-base font-bold text-slate-900">Local Community Empowerment</h4>
              <p className="text-xs text-slate-600 leading-relaxed">Every chauffeur, naturalist, and host is fairly compensated, creating sustainable livelihoods in rural districts.</p>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-soft-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#0F766E] flex items-center justify-center font-bold">3</div>
              <h4 className="text-base font-bold text-slate-900">Uncompromising Curation</h4>
              <p className="text-xs text-slate-600 leading-relaxed">We never recommend a hotel, trail, or restaurant that our team has not personally visited and audited.</p>
            </div>
          </div>
        </div>

        {/* Leadership Team */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">Our Expedition Architects</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m, i) => (
              <div key={i} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft-sm text-center space-y-3">
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto border-4 border-teal-50 shadow-soft-sm">
                  <ImageWithFallback src={m.img} alt={m.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="text-base font-bold text-slate-900">{m.name}</h4>
                <p className="text-xs font-semibold text-[#0F766E]">{m.role}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="bg-[#0F766E] text-white rounded-3xl p-8 sm:p-14 text-center space-y-6">
          <h3 className="text-3xl sm:text-4xl font-extrabold font-display">Ready for Your Next Great Odyssey?</h3>
          <p className="text-teal-100 text-sm sm:text-base max-w-xl mx-auto">
            Speak with our travel architects or start designing your bespoke itinerary online today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/tours">
              <Button variant="accent" size="lg" className="font-bold">Explore Our Tours</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white/30 font-bold">
                Contact Concierge
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
