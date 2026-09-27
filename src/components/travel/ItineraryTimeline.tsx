import React, { useState } from "react";
import { ChevronDown, Utensils, Home, CheckCircle2 } from "lucide-react";
import { ItineraryDay } from "../../types";
import { cn } from "../../utils/cn";

export const ItineraryTimeline: React.FC<{ days: ItineraryDay[] }> = ({ days }) => {
  const [openDays, setOpenDays] = useState<number[]>([1]);

  const toggleDay = (dayNum: number) => {
    setOpenDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  };

  return (
    <div className="space-y-4">
      {days.map((item) => {
        const isOpen = openDays.includes(item.day);
        return (
          <div
            key={item.day}
            className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-soft-sm transition-all"
          >
            <button
              onClick={() => toggleDay(item.day)}
              className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-slate-50/80 transition-colors"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="w-10 h-10 rounded-xl bg-teal-50 text-[#0F766E] font-bold text-sm flex items-center justify-center shrink-0 border border-teal-200/60">
                  {item.day < 10 ? `0${item.day}` : item.day}
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
                    Day {item.day}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h4>
                </div>
              </div>
              <ChevronDown
                className={cn(
                  "w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0",
                  isOpen && "rotate-180 text-[#0F766E]"
                )}
              />
            </button>

            {isOpen && (
              <div className="px-5 pb-5 pt-1 text-xs text-slate-600 space-y-4 border-t border-slate-100">
                <p className="leading-relaxed text-slate-600 sm:text-sm">{item.description}</p>
                {item.activities && item.activities.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.activities.map((act, i) => (
                      <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-50/70 text-teal-800 text-[11px] font-medium">
                        <CheckCircle2 className="w-3 h-3 text-teal-600" /> {act}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap gap-4 pt-2 text-slate-500 border-t border-slate-100/80">
                  {item.accommodation && (
                    <span className="flex items-center gap-1.5">
                      <Home className="w-3.5 h-3.5 text-[#0F766E]" /> {item.accommodation}
                    </span>
                  )}
                  {item.meals && (
                    <span className="flex items-center gap-1.5">
                      <Utensils className="w-3.5 h-3.5 text-[#F59E0B]" /> {item.meals}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
