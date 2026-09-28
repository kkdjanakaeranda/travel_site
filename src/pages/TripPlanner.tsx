import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Calendar, MapPin, Plus, Trash2, Clock, Download, Compass } from "lucide-react";
import { useTripPlannerStore } from "../stores/useTripPlannerStore";
import { Button } from "../components/common/Button";
import { formatPrice } from "../utils/formatters";
import { useToastStore } from "../stores/useToastStore";
import { updateSEO } from "../utils/seo";

export const TripPlanner: React.FC = () => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  const { plan, addDay, removeDay, addItemToDay, removeItemFromDay } = useTripPlannerStore();
  const [activeDay, setActiveDay] = useState(1);
  const [newItemTitle, setNewItemTitle] = useState("");
  const [newItemLoc, setNewItemLoc] = useState("");
  const [newItemTime, setNewItemTime] = useState("09:00 AM");
  const [newItemCost, setNewItemCost] = useState<number>(30);
  const { addToast } = useToastStore();

  useEffect(() => {
    updateSEO("Custom Trip Planner | WanderLuxe", "Design your day-by-day travel itinerary with live budget estimation.");
  }, []);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemTitle.trim()) return;
    addItemToDay(activeDay, {
      type: "custom",
      title: newItemTitle,
      location: newItemLoc || plan.destination,
      time: newItemTime || "09:00 AM",
      cost: newItemCost || 0,
      notes: "Custom added experience",
    });
    setNewItemTitle("");
    setNewItemLoc("");
    addToast("Added event to your itinerary!", "success");
  };

  const handleRemoveDay = (dayNumber: number) => {
    removeDay(dayNumber);
    setActiveDay((curr) => {
      const remainingTotal = Math.max(1, plan.days.length - 1);
      if (curr >= dayNumber) {
        return Math.max(1, Math.min(curr - 1, remainingTotal));
      }
      return Math.min(curr, remainingTotal);
    });
  };

  const handleExportPlan = () => {
    let content = `WANDERLUXE EXPEDITION PLAN\n========================\nTitle: ${plan.title}\nDestination: ${plan.destination}\nTotal Days: ${plan.days.length}\nEstimated Budget: $${totalBudget}\n\n`;
    plan.days.forEach((d) => {
      content += `DAY ${d.dayNumber}: ${d.title}\n------------------------\n`;
      if (d.items.length === 0) {
        content += `(Free exploration day)\n\n`;
      } else {
        d.items.forEach((item) => {
          content += `• ${item.time || "Flexible"} - ${item.title} (${item.location || plan.destination}) - $${item.cost || 0}\n`;
        });
        content += `\n`;
      }
    });

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${plan.title.toLowerCase().replace(/\s+/g, "-")}-itinerary.txt`;
    link.click();
    URL.revokeObjectURL(url);
    addToast("Trip itinerary downloaded successfully!", "success");
  };

  const totalBudget = plan.days.reduce(
    (total, day) => total + day.items.reduce((sum, item) => sum + (item.cost || 0), 0),
    0
  );

  const plannerContent = (
    <div className={isDashboard ? "space-y-6" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"}>
      {isDashboard && (
        <div>
          <h2 className="text-xl font-bold font-display text-slate-900">Custom Trip Planner</h2>
          <p className="text-xs text-slate-500">Design your day-by-day travel itinerary with live budget estimation.</p>
        </div>
      )}
      <div className={`grid grid-cols-1 ${isDashboard ? "xl:grid-cols-3" : "lg:grid-cols-3"} gap-8 items-start`}>
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft-sm flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">{plan.title}</h3>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0F766E]" /> {plan.destination} • {plan.days.length} Days
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={() => addDay()} className="gap-1.5">
                <Plus className="w-3.5 h-3.5" /> Add Day
              </Button>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2">
              {plan.days.map((d) => (
                <button
                  key={d.dayNumber}
                  onClick={() => setActiveDay(d.dayNumber)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-bold shrink-0 transition-colors ${
                    activeDay === d.dayNumber
                      ? "bg-[#0F766E] text-white shadow-soft-sm"
                      : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  Day {d.dayNumber}
                </button>
              ))}
            </div>

            {plan.days
              .filter((d) => d.dayNumber === activeDay)
              .map((day) => (
                <div key={day.dayNumber} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft-sm space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                        Day {day.dayNumber} Itinerary
                      </span>
                      <h4 className="text-lg font-bold text-slate-900">{day.title}</h4>
                    </div>
                    {plan.days.length > 1 && (
                      <button
                        onClick={() => handleRemoveDay(day.dayNumber)}
                        className="text-xs text-rose-500 hover:text-rose-700 flex items-center gap-1 p-2"
                      >
                        <Trash2 className="w-4 h-4" /> Remove Day
                      </button>
                    )}
                  </div>

                  <div className="space-y-3">
                    {day.items.length === 0 ? (
                      <p className="text-xs text-slate-400 py-6 text-center italic">
                        No events added to this day yet. Add an activity below!
                      </p>
                    ) : (
                      day.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 group"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-xl bg-teal-100 text-[#0F766E] flex items-center justify-center text-xs font-bold">
                              <Clock className="w-4 h-4" />
                            </span>
                            <div>
                              <p className="text-sm font-bold text-slate-900">{item.title}</p>
                              <p className="text-xs text-slate-500">{item.time} • {item.location}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            {item.cost !== undefined && (
                              <span className="text-xs font-bold text-slate-800">{formatPrice(item.cost)}</span>
                            )}
                            <button
                              onClick={() => removeItemFromDay(day.dayNumber, item.id)}
                              className="text-slate-400 hover:text-rose-500 p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  <form onSubmit={handleAddItem} className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 items-end">
                    <div className="lg:col-span-2">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Activity Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sunrise Hot Air Ballooning"
                        value={newItemTitle}
                        onChange={(e) => setNewItemTitle(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:outline-none focus:border-[#0F766E]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Location</label>
                      <input
                        type="text"
                        placeholder="e.g. Sigiriya"
                        value={newItemLoc}
                        onChange={(e) => setNewItemLoc(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:outline-none focus:border-[#0F766E]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Time</label>
                        <input
                          type="text"
                          placeholder="09:00 AM"
                          value={newItemTime}
                          onChange={(e) => setNewItemTime(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-2.5 py-2 text-xs focus:outline-none focus:border-[#0F766E]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Cost ($)</label>
                        <input
                          type="number"
                          min="0"
                          placeholder="30"
                          value={newItemCost}
                          onChange={(e) => setNewItemCost(Number(e.target.value))}
                          className="w-full rounded-xl border border-slate-200 px-2.5 py-2 text-xs focus:outline-none focus:border-[#0F766E]"
                        />
                      </div>
                    </div>
                    <Button type="submit" variant="primary" size="sm" className="font-semibold w-full h-[38px] justify-center">
                      Add Event
                    </Button>
                  </form>
                </div>
              ))}
          </div>

          <div className="lg:col-span-1 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft-sm space-y-6">
            <h3 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
              Trip Budget Estimator
            </h3>
            <div className="space-y-3 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Total Days Planned:</span>
                <span className="font-bold text-slate-900">{plan.days.length} Days</span>
              </div>
              <div className="flex justify-between">
                <span>Scheduled Events:</span>
                <span className="font-bold text-slate-900">
                  {plan.days.reduce((s, d) => s + d.items.length, 0)} Items
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-slate-100">
                <span className="font-bold text-slate-800">Estimated Activities Total:</span>
                <span className="text-xl font-bold text-[#0F766E]">{formatPrice(totalBudget)}</span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <Link to="/tours">
                <Button variant="accent" className="w-full justify-center font-bold">
                  Browse Tours for This Destination
                </Button>
              </Link>
              <Button
                variant="outline"
                onClick={handleExportPlan}
                className="w-full justify-center gap-2"
              >
                <Download className="w-4 h-4" /> Export Trip Plan
              </Button>
            </div>
          </div>
        </div>
      </div>
  );

  if (isDashboard) {
    return plannerContent;
  }

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#F8FAFC]">
      <div className="bg-[#0F172A] text-white py-14 mb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] bg-teal-950/60 px-3.5 py-1 rounded-full border border-teal-800 inline-block mb-3">
            Interactive Journey Builder
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white mb-3">
            Build Your Bespoke Itinerary
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Select destinations, arrange day-by-day activities, and calculate estimated investments.
          </p>
        </div>
      </div>
      {plannerContent}
    </div>
  );
};
