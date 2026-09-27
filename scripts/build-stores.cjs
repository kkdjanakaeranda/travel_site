const fs = require("fs");
const path = require("path");

// 1. useToastStore.ts
const toastStoreCode = `import { create } from "zustand";

export interface ToastItem {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}

interface ToastStore {
  toasts: ToastItem[];
  addToast: (message: string, type?: "success" | "error" | "info") => void;
  removeToast: (id: string) => void;
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  addToast: (message, type = "success") => {
    const id = "toast-" + Date.now() + "-" + Math.random().toString(36).substr(2, 4);
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }));
    setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
    }, 4000);
  },
  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));
`;

// 2. useAuthStore.ts
const authStoreCode = `import { create } from "zustand";
import { User } from "../types";
import { authService } from "../services/authService";

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
  logout: () => Promise<void>;
  initAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  initAuth: async () => {
    try {
      const user = await authService.getCurrentUser();
      set({ user, isAuthenticated: !!user, isLoading: false });
    } catch {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },
  login: async (email, password) => {
    const { user } = await authService.login(email, password);
    set({ user, isAuthenticated: true });
  },
  register: async (name, email, password) => {
    const { user } = await authService.register(name, email, password);
    set({ user, isAuthenticated: true });
  },
  updateProfile: async (data) => {
    const updated = await authService.updateProfile("current", data);
    set({ user: updated });
  },
  logout: async () => {
    await authService.logout();
    set({ user: null, isAuthenticated: false });
  },
}));
`;

// 3. useWishlistStore.ts
const wishlistStoreCode = `import { create } from "zustand";

interface WishlistStore {
  tours: string[];
  destinations: string[];
  activities: string[];
  hotels: string[];
  toggleTour: (id: string) => boolean;
  toggleDestination: (id: string) => boolean;
  toggleActivity: (id: string) => boolean;
  toggleHotel: (id: string) => boolean;
  isTourInWishlist: (id: string) => boolean;
  isDestinationInWishlist: (id: string) => boolean;
  isActivityInWishlist: (id: string) => boolean;
  isHotelInWishlist: (id: string) => boolean;
  removeTour: (id: string) => void;
  removeDestination: (id: string) => void;
  removeActivity: (id: string) => void;
  removeHotel: (id: string) => void;
  totalWishlistCount: () => number;
}

const STORAGE_KEY = "wanderluxe_wishlist";

function loadSaved(): { tours: string[]; destinations: string[]; activities: string[]; hotels: string[] } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { tours: ["tour-1", "tour-2"], destinations: ["dest-1"], activities: ["act-1"], hotels: ["hotel-1"] };
    return JSON.parse(raw);
  } catch {
    return { tours: [], destinations: [], activities: [], hotels: [] };
  }
}

function save(state: { tours: string[]; destinations: string[]; activities: string[]; hotels: string[] }) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error("Failed to save wishlist", err);
  }
}

export const useWishlistStore = create<WishlistStore>((set, get) => {
  const initial = loadSaved();
  return {
    tours: initial.tours,
    destinations: initial.destinations,
    activities: initial.activities,
    hotels: initial.hotels,
    toggleTour: (id) => {
      const { tours } = get();
      const exists = tours.includes(id);
      const next = exists ? tours.filter((t) => t !== id) : [...tours, id];
      set({ tours: next });
      save({ ...get(), tours: next });
      return !exists;
    },
    toggleDestination: (id) => {
      const { destinations } = get();
      const exists = destinations.includes(id);
      const next = exists ? destinations.filter((d) => d !== id) : [...destinations, id];
      set({ destinations: next });
      save({ ...get(), destinations: next });
      return !exists;
    },
    toggleActivity: (id) => {
      const { activities } = get();
      const exists = activities.includes(id);
      const next = exists ? activities.filter((a) => a !== id) : [...activities, id];
      set({ activities: next });
      save({ ...get(), activities: next });
      return !exists;
    },
    toggleHotel: (id) => {
      const { hotels } = get();
      const exists = hotels.includes(id);
      const next = exists ? hotels.filter((h) => h !== id) : [...hotels, id];
      set({ hotels: next });
      save({ ...get(), hotels: next });
      return !exists;
    },
    isTourInWishlist: (id) => get().tours.includes(id),
    isDestinationInWishlist: (id) => get().destinations.includes(id),
    isActivityInWishlist: (id) => get().activities.includes(id),
    isHotelInWishlist: (id) => get().hotels.includes(id),
    removeTour: (id) => {
      const next = get().tours.filter((t) => t !== id);
      set({ tours: next });
      save({ ...get(), tours: next });
    },
    removeDestination: (id) => {
      const next = get().destinations.filter((d) => d !== id);
      set({ destinations: next });
      save({ ...get(), destinations: next });
    },
    removeActivity: (id) => {
      const next = get().activities.filter((a) => a !== id);
      set({ activities: next });
      save({ ...get(), activities: next });
    },
    removeHotel: (id) => {
      const next = get().hotels.filter((h) => h !== id);
      set({ hotels: next });
      save({ ...get(), hotels: next });
    },
    totalWishlistCount: () => {
      const state = get();
      return state.tours.length + state.destinations.length + state.activities.length + state.hotels.length;
    },
  };
});
`;

// 4. useTripPlannerStore.ts
const tripPlannerStoreCode = `import { create } from "zustand";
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
      title: \`Day \${nextDayNum}: Custom Exploration\`,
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
`;

fs.writeFileSync(path.resolve(__dirname, "../src/stores/useToastStore.ts"), toastStoreCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/stores/useAuthStore.ts"), authStoreCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/stores/useWishlistStore.ts"), wishlistStoreCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/stores/useTripPlannerStore.ts"), tripPlannerStoreCode, "utf8");

console.log("All Zustand stores created successfully in src/stores/!");
