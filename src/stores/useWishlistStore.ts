import { create } from "zustand";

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
