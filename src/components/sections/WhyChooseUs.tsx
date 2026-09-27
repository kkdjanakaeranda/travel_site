import React from "react";
import { ShieldCheck, Compass, Award, Headphones, Leaf, Sparkles } from "lucide-react";

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: Compass,
      title: "Handcrafted Itineraries",
      desc: "Designed by seasoned travel architects who have personally walked every trail, tested every train route, and verified every boutique lodge.",
    },
    {
      icon: Award,
      title: "Top Naturalist Guides",
      desc: "Our English, German, and French-speaking chauffeur guides and licensed wildlife trackers bring decades of authentic regional lore.",
    },
    {
      icon: Leaf,
      title: "100% Carbon-Offset Expeditions",
      desc: "We actively reforest indigenous wet-zone reserves in Sri Lanka and support community reef conservation projects with every journey booked.",
    },
    {
      icon: Headphones,
      title: "24/7 Dedicated Concierge",
      desc: "From private airport tarmac meet-and-greets to seamless restaurant reservations, our round-the-clock support guarantees pure peace of mind.",
    },
    {
      icon: ShieldCheck,
      title: "Transparent Fair-Pricing",
      desc: "Zero hidden surcharges. All national park safari permits, monument tickets, taxes, and luxury transit are clearly detailed upfront.",
    },
    {
      icon: Sparkles,
      title: "Small-Group & Private Intimacy",
      desc: "Strictly limited group sizes (maximum 12 travelers) or completely private chauffeured tours tailored exclusively to your rhythm.",
    },
  ];

  return (
    <section className="py-20 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] block mb-2">
            Why Discerning Travelers Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            Crafted for Meaningful Discoveries
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-3 leading-relaxed">
            We reject rushed, one-size-fits-all sightseeing in favor of deeply engaging, authentic travel encounters that enrich both our travelers and the communities we visit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <div
              key={i}
              className="p-8 rounded-3xl bg-[#F8FAFC] border border-slate-200/60 hover:bg-white hover:shadow-soft-lg hover:border-teal-200/60 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-teal-50 text-[#0F766E] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#0F766E] group-hover:text-white transition-all shadow-soft-sm">
                <p.icon className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{p.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
