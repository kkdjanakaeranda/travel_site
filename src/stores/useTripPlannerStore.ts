import { create } from "zustand";
import { TripPlan, TripPlannerItem } from "../types";

interface TripPlannerStore {
  plan: TripPlan;
  setDestination: (destination: string) => void;
  setDates: (startDate: string, endDate: string) => void;
  addDay: () => void;
  removeDay: (dayNumber: number) => void;
  addItemToDay: (dayNumber: number, item: Omit<TripPlannerItem, "id">) => void;
  removeItemFromDay: (dayNumber: number, itemId: string) => void;
  resetPlan: () => void;
}

const createInitialPlan = (): TripPlan => ({
  id: "plan-" + Date.now(),
  title: "My Custom Expedition",
  destination: "Sri Lanka",
  startDate: "",
  endDate: "",
  days: [
    {
      dayNumber: 1,
      title: "Day 1: Arrival & Exploration",
      items: [],
    },
  ],
});

const STORAGE_KEY = "wanderluxe_custom_trip_plan";

function loadPlan(): TripPlan {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialPlan();
    const parsed = JSON.parse(raw);
    // Scrub legacy hardcoded demo plan from local memory
    if (parsed.id === "plan-1" || parsed.title === "My Dream Sri Lanka Journey") {
      localStorage.removeItem(STORAGE_KEY);
      return createInitialPlan();
    }
    return parsed;
  } catch {
    return createInitialPlan();
  }
}

function savePlan(plan: TripPlan) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
  } catch (err) {
    console.error("Failed to save plan", err);
  }
}

export const useTripPlannerStore = create<TripPlannerStore>((set, get) => ({
  plan: loadPlan(),
  setDestination: (destination) => {
    const next = { ...get().plan, destination };
    set({ plan: next });
    savePlan(next);
  },
  setDates: (startDate, endDate) => {
    const next = { ...get().plan, startDate, endDate };
    set({ plan: next });
    savePlan(next);
  },
  addDay: () => {
    const { plan } = get();
    const nextDayNum = plan.days.length + 1;
    const newDay = {
      dayNumber: nextDayNum,
      title: `Day ${nextDayNum}: Custom Exploration`,
      items: [],
    };
    const next = { ...plan, days: [...plan.days, newDay] };
    set({ plan: next });
    savePlan(next);
  },
  removeDay: (dayNumber) => {
    const { plan } = get();
    if (plan.days.length <= 1) return;
    const filtered = plan.days
      .filter((d) => d.dayNumber !== dayNumber)
      .map((d, idx) => ({ ...d, dayNumber: idx + 1 }));
    const next = { ...plan, days: filtered };
    set({ plan: next });
    savePlan(next);
  },
  addItemToDay: (dayNumber, item) => {
    const { plan } = get();
    const newItem: TripPlannerItem = { ...item, id: "item-" + Date.now() };
    const nextDays = plan.days.map((d) => {
      if (d.dayNumber === dayNumber) {
        return { ...d, items: [...d.items, newItem] };
      }
      return d;
    });
    const next = { ...plan, days: nextDays };
    set({ plan: next });
    savePlan(next);
  },
  removeItemFromDay: (dayNumber, itemId) => {
    const { plan } = get();
    const nextDays = plan.days.map((d) => {
      if (d.dayNumber === dayNumber) {
        return { ...d, items: d.items.filter((i) => i.id !== itemId) };
      }
      return d;
    });
    const next = { ...plan, days: nextDays };
    set({ plan: next });
    savePlan(next);
  },
  resetPlan: () => {
    const newPlan = createInitialPlan();
    set({ plan: newPlan });
    savePlan(newPlan);
  },
}));
