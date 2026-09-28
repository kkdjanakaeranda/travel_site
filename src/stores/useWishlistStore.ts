import { create } from "zustand";
import { wishlistService } from "../services/wishlistService";

export interface WishlistData {
  tours: string[];
  destinations: string[];
  activities: string[];
  hotels: string[];
}

interface WishlistStore extends WishlistData {
  currentUserId: string | null;
  loadWishlistForUser: (userId?: string | null) => void;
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
  clearWishlist: () => void;
  totalWishlistCount: () => number;
  migrateGuestWishlistToUser: (userId: string) => Promise<void>;
}

const LEGACY_STORAGE_KEY = "wanderluxe_wishlist";

function getStorageKey(userId?: string | null): string {
  return userId ? `wanderluxe_wishlist_${userId}` : "wanderluxe_wishlist_guest";
}

function loadSaved(userId?: string | null): WishlistData {
  try {
    // Scrub legacy unpartitioned shared wishlist from local memory
    localStorage.removeItem(LEGACY_STORAGE_KEY);

    const key = getStorageKey(userId);
    const raw = localStorage.getItem(key);
    if (!raw) return { tours: [], destinations: [], activities: [], hotels: [] };
    const parsed = JSON.parse(raw);
    return {
      tours: Array.isArray(parsed.tours) ? parsed.tours : [],
      destinations: Array.isArray(parsed.destinations) ? parsed.destinations : [],
      activities: Array.isArray(parsed.activities) ? parsed.activities : [],
      hotels: Array.isArray(parsed.hotels) ? parsed.hotels : [],
    };
  } catch {
    return { tours: [], destinations: [], activities: [], hotels: [] };
  }
}

function save(userId: string | null, state: WishlistData) {
  try {
    const key = getStorageKey(userId);
    localStorage.setItem(
      key,
      JSON.stringify({
        tours: state.tours,
        destinations: state.destinations,
        activities: state.activities,
        hotels: state.hotels,
      })
    );
  } catch (err) {
    console.error("Failed to save wishlist", err);
  }
}

// Discover current initial user from session if available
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
const initialData = loadSaved(initialUserId);

export const useWishlistStore = create<WishlistStore>((set, get) => ({
  currentUserId: initialUserId,
  tours: initialData.tours,
  destinations: initialData.destinations,
  activities: initialData.activities,
  hotels: initialData.hotels,

  loadWishlistForUser: (userId = null) => {
    const data = loadSaved(userId);
    set({
      currentUserId: userId,
      tours: data.tours,
      destinations: data.destinations,
      activities: data.activities,
      hotels: data.hotels,
    });

    if (userId) {
      wishlistService.getWishlist().then((backendTours) => {
        if (Array.isArray(backendTours) && backendTours.length > 0) {
          const backendIds = backendTours.map((t) => t.id);
          const currentTours = get().tours;
          const merged = Array.from(new Set([...currentTours, ...backendIds]));
          set({ tours: merged });
          save(userId, { ...get(), tours: merged });
        }
      }).catch(() => {});
    }
  },

  migrateGuestWishlistToUser: async (userId: string) => {
    const guestData = loadSaved(null);
    const hasGuestItems =
      guestData.tours.length > 0 ||
      guestData.destinations.length > 0 ||
      guestData.activities.length > 0 ||
      guestData.hotels.length > 0;

    if (hasGuestItems) {
      const userData = loadSaved(userId);
      const merged: WishlistData = {
        tours: Array.from(new Set([...userData.tours, ...guestData.tours])),
        destinations: Array.from(new Set([...userData.destinations, ...guestData.destinations])),
        activities: Array.from(new Set([...userData.activities, ...guestData.activities])),
        hotels: Array.from(new Set([...userData.hotels, ...guestData.hotels])),
      };
      save(userId, merged);
      for (const tourId of guestData.tours) {
        if (!userData.tours.includes(tourId)) {
          wishlistService.toggleTour(tourId).catch(() => {});
        }
      }
      try {
        localStorage.removeItem("wanderluxe_wishlist_guest");
      } catch {}
    }

    get().loadWishlistForUser(userId);
  },

  toggleTour: (id) => {
    const { tours, currentUserId } = get();
    const exists = tours.includes(id);
    const next = exists ? tours.filter((t) => t !== id) : [...tours, id];
    set({ tours: next });
    save(currentUserId, { ...get(), tours: next });

    if (currentUserId) {
      wishlistService.toggleTour(id).catch(() => {});
    }

    return !exists;
  },

  toggleDestination: (id) => {
    const { destinations, currentUserId } = get();
    const exists = destinations.includes(id);
    const next = exists ? destinations.filter((d) => d !== id) : [...destinations, id];
    set({ destinations: next });
    save(currentUserId, { ...get(), destinations: next });
    return !exists;
  },

  toggleActivity: (id) => {
    const { activities, currentUserId } = get();
    const exists = activities.includes(id);
    const next = exists ? activities.filter((a) => a !== id) : [...activities, id];
    set({ activities: next });
    save(currentUserId, { ...get(), activities: next });
    return !exists;
  },

  toggleHotel: (id) => {
    const { hotels, currentUserId } = get();
    const exists = hotels.includes(id);
    const next = exists ? hotels.filter((h) => h !== id) : [...hotels, id];
    set({ hotels: next });
    save(currentUserId, { ...get(), hotels: next });
    return !exists;
  },

  isTourInWishlist: (id) => get().tours.includes(id),
  isDestinationInWishlist: (id) => get().destinations.includes(id),
  isActivityInWishlist: (id) => get().activities.includes(id),
  isHotelInWishlist: (id) => get().hotels.includes(id),

  removeTour: (id) => {
    const { currentUserId } = get();
    const next = get().tours.filter((t) => t !== id);
    set({ tours: next });
    save(currentUserId, { ...get(), tours: next });
  },

  removeDestination: (id) => {
    const { currentUserId } = get();
    const next = get().destinations.filter((d) => d !== id);
    set({ destinations: next });
    save(currentUserId, { ...get(), destinations: next });
  },

  removeActivity: (id) => {
    const { currentUserId } = get();
    const next = get().activities.filter((a) => a !== id);
    set({ activities: next });
    save(currentUserId, { ...get(), activities: next });
  },

  removeHotel: (id) => {
    const { currentUserId } = get();
    const next = get().hotels.filter((h) => h !== id);
    set({ hotels: next });
    save(currentUserId, { ...get(), hotels: next });
  },

  clearWishlist: () => {
    const { currentUserId } = get();
    const empty = { tours: [], destinations: [], activities: [], hotels: [] };
    set(empty);
    save(currentUserId, { ...get(), ...empty });
  },

  totalWishlistCount: () => {
    const state = get();
    return state.tours.length + state.destinations.length + state.activities.length + state.hotels.length;
  },
}));
