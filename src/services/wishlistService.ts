import { apiClient } from "./apiClient";
import { Tour } from "../types";

export const wishlistService = {
  async getWishlist(): Promise<Tour[]> {
    try {
      return await apiClient.get<Tour[]>("/wishlist");
    } catch {
      return [];
    }
  },

  async toggleTour(tourId: string): Promise<boolean | null> {
    try {
      const res = await apiClient.post<{ added: boolean; message: string }>("/wishlist/toggle", {
        tourId,
      });
      return res.added;
    } catch {
      return null;
    }
  },
};
