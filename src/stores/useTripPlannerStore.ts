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

const defaultPlan: TripPlan = {
  id: "plan-1",
  title: "My Dream Sri Lanka Journey",
  destination: "Sri Lanka",
  startDate: "2026-11-15",
  endDate: "2026-11-22",
  days: [
    {
      dayNumber: 1,
      title: "Arrival & Sigiriya Ancient Citadel",
      items: [
        { id: "item-1", type: "destination", title: "Sigiriya Lion Rock Sunrise Climb", location: "Sigiriya", time: "06:30 AM", cost: 35, notes: "Wear solid hiking footwear" },
        { id: "item-2", type: "activity", title: "Habarana Village Cooking Class", location: "Habarana", time: "12:30 PM", cost: 48, notes: "Clay-pot vegetable curry lunch" },
      ],
    },
    {
      dayNumber: 2,
      title: "Scenic Train & Misty Ella Mountains",
      items: [
        { id: "item-3", type: "activity", title: "Scenic Mountain Train from Kandy to Ella", location: "Peradeniya Station", time: "08:45 AM", cost: 20, notes: "Sit on left side for tea views" },
        { id: "item-4", type: "destination", title: "Nine Arch Bridge Sunset Walk", location: "Ella", time: "04:30 PM", cost: 0, notes: "Great photography spot" },
      ],
    },
    {
      dayNumber: 3,
      title: "Wild Leopards in Yala & South Coast",
      items: [
        { id: "item-5", type: "tour", title: "Private 4x4 Leopard Safari", location: "Yala National Park", time: "02:00 PM", cost: 135, notes: "Keep camera ready with zoom lens" },
      ],
    },
  ],
};

const STORAGE_KEY = "wanderluxe_custom_trip_plan";

function loadPlan(): TripPlan {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultPlan;
    return JSON.parse(raw);
  } catch {
    return defaultPlan;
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
    set({ plan: defaultPlan });
    savePlan(defaultPlan);
  },
}));
