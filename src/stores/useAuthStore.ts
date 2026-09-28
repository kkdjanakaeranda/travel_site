import { create } from "zustand";
import { User } from "../types";
import { authService } from "../services/authService";
import { useWishlistStore } from "./useWishlistStore";
import { useTripPlannerStore } from "./useTripPlannerStore";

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
      useWishlistStore.getState().loadWishlistForUser(user?.id || null);
      useTripPlannerStore.getState().loadPlanForUser(user?.id || null);
    } catch {
      set({ user: null, isAuthenticated: false, isLoading: false });
      useWishlistStore.getState().loadWishlistForUser(null);
      useTripPlannerStore.getState().loadPlanForUser(null);
    }
  },

  login: async (email, password) => {
    const { user } = await authService.login(email, password);
    set({ user, isAuthenticated: true });
    await Promise.all([
      useWishlistStore.getState().migrateGuestWishlistToUser(user.id),
      useTripPlannerStore.getState().migrateGuestPlanToUser(user.id),
    ]);
  },

  register: async (name, email, password) => {
    const { user } = await authService.register(name, email, password);
    set({ user, isAuthenticated: true });
    await Promise.all([
      useWishlistStore.getState().migrateGuestWishlistToUser(user.id),
      useTripPlannerStore.getState().migrateGuestPlanToUser(user.id),
    ]);
  },

  updateProfile: async (data) => {
    const updated = await authService.updateProfile("current", data);
    set({ user: updated });
  },

  logout: async () => {
    await authService.logout();
    set({ user: null, isAuthenticated: false });
    // Reset user-scoped data in memory so logged-out view never sees user favorites or private plans
    useWishlistStore.getState().loadWishlistForUser(null);
    useTripPlannerStore.getState().loadPlanForUser(null);
  },
}));
