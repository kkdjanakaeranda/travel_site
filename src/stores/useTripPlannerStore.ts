import { create } from "zustand";
import { TripPlan, TripPlannerItem } from "../types";
import { tripService } from "../services/tripService";

interface TripPlannerStore {
  currentUserId: string | null;
  plan: TripPlan;
  loadPlanForUser: (userId?: string | null) => void;
  setDestination: (destination: string) => void;
  setDates: (startDate: string, endDate: string) => void;
  addDay: () => void;
  removeDay: (dayNumber: number) => void;
  addItemToDay: (dayNumber: number, item: Omit<TripPlannerItem, "id">) => void;
  removeItemFromDay: (dayNumber: number, itemId: string) => void;
  resetPlan: () => void;
  migrateGuestPlanToUser: (userId: string) => Promise<void>;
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

const LEGACY_STORAGE_KEY = "wanderluxe_custom_trip_plan";

function getStorageKey(userId?: string | null): string {
  return userId ? `wanderluxe_trip_plan_${userId}` : "wanderluxe_trip_plan_guest";
}

function loadPlan(userId?: string | null): TripPlan {
  try {
    // Scrub unpartitioned legacy plan
    localStorage.removeItem(LEGACY_STORAGE_KEY);

    const key = getStorageKey(userId);
    const raw = localStorage.getItem(key);
    if (!raw) return createInitialPlan();
    const parsed = JSON.parse(raw);
    if (parsed.id === "plan-1" || parsed.title === "My Dream Sri Lanka Journey") {
      localStorage.removeItem(key);
      return createInitialPlan();
    }
    return parsed;
  } catch {
    return createInitialPlan();
  }
}

function savePlan(userId: string | null, plan: TripPlan) {
  try {
    const key = getStorageKey(userId);
    localStorage.setItem(key, JSON.stringify(plan));
    if (userId && !userId.startsWith("guest-")) {
      tripService.saveTripPlan(plan).catch(() => {});
    }
  } catch (err) {
    console.error("Failed to save plan", err);
  }
}

function getInitialUserId(): string | null {
  try {
    const rawAuth = localStorage.getItem("wanderluxe_auth_user");
    if (!rawAuth) return null;
    const user = JSON.parse(rawAuth);
    if (user && user.id && user.id !== "user-1") {
      return user.id;
    }
    return null;
  } catch {
    return null;
  }
}

const initialUserId = getInitialUserId();

export const useTripPlannerStore = create<TripPlannerStore>((set, get) => ({
  currentUserId: initialUserId,
  plan: loadPlan(initialUserId),

  loadPlanForUser: (userId = null) => {
    const localPlan = loadPlan(userId);
    set({ currentUserId: userId, plan: localPlan });

    if (userId && !userId.startsWith("guest-")) {
      tripService.getTripPlans().then((remotePlans) => {
        if (Array.isArray(remotePlans) && remotePlans.length > 0) {
          const latest = remotePlans[0];
          set({ plan: latest });
          const key = getStorageKey(userId);
          localStorage.setItem(key, JSON.stringify(latest));
        }
      }).catch(() => {});
    }
  },

  migrateGuestPlanToUser: async (userId: string) => {
    const guestPlan = loadPlan(null);
    const hasGuestWork =
      (guestPlan.days && guestPlan.days.some((d) => d.items.length > 0)) ||
      Boolean(guestPlan.startDate) ||
      guestPlan.destination !== "Sri Lanka";

    if (hasGuestWork) {
      const userPlan = { ...guestPlan, id: "plan-" + Date.now() };
      savePlan(userId, userPlan);
      try {
        localStorage.removeItem("wanderluxe_trip_plan_guest");
      } catch {}
    }
    get().loadPlanForUser(userId);
  },

  setDestination: (destination) => {
    const { currentUserId, plan } = get();
    const next = { ...plan, destination };
    set({ plan: next });
    savePlan(currentUserId, next);
  },

  setDates: (startDate, endDate) => {
    const { currentUserId, plan } = get();
    const next = { ...plan, startDate, endDate };
    set({ plan: next });
    savePlan(currentUserId, next);
  },

  addDay: () => {
    const { currentUserId, plan } = get();
    const nextDayNum = plan.days.length + 1;
    const newDay = {
      dayNumber: nextDayNum,
      title: `Day ${nextDayNum}: Custom Exploration`,
      items: [],
    };
    const next = { ...plan, days: [...plan.days, newDay] };
    set({ plan: next });
    savePlan(currentUserId, next);
  },

  removeDay: (dayNumber) => {
    const { currentUserId, plan } = get();
    if (plan.days.length <= 1) return;
    const filtered = plan.days
      .filter((d) => d.dayNumber !== dayNumber)
      .map((d, idx) => ({ ...d, dayNumber: idx + 1 }));
    const next = { ...plan, days: filtered };
    set({ plan: next });
    savePlan(currentUserId, next);
  },

  addItemToDay: (dayNumber, item) => {
    const { currentUserId, plan } = get();
    const newItem: TripPlannerItem = { ...item, id: "item-" + Date.now() };
    const nextDays = plan.days.map((d) => {
      if (d.dayNumber === dayNumber) {
        return { ...d, items: [...d.items, newItem] };
      }
      return d;
    });
    const next = { ...plan, days: nextDays };
    set({ plan: next });
    savePlan(currentUserId, next);
  },

  removeItemFromDay: (dayNumber, itemId) => {
    const { currentUserId, plan } = get();
    const nextDays = plan.days.map((d) => {
      if (d.dayNumber === dayNumber) {
        return { ...d, items: d.items.filter((i) => i.id !== itemId) };
      }
      return d;
    });
    const next = { ...plan, days: nextDays };
    set({ plan: next });
    savePlan(currentUserId, next);
  },

  resetPlan: () => {
    const { currentUserId } = get();
    const newPlan = createInitialPlan();
    set({ plan: newPlan });
    savePlan(currentUserId, newPlan);
  },
}));
