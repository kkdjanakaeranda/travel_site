import { hotelsData } from "../data/hotels";
import { Hotel } from "../types";
import { apiClient } from "./apiClient";

export interface HotelFilters {
  destination?: string;
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
}

export const hotelService = {
  async getHotels(filters?: HotelFilters): Promise<Hotel[]> {
    try {
      const queryParams: any = {};
      if (filters?.destination && filters.destination !== "All") queryParams.destination = filters.destination;
      if (filters?.type && filters.type !== "All") queryParams.type = filters.type;
      if (filters?.maxPrice !== undefined) queryParams.maxPrice = filters.maxPrice;

      return await apiClient.get<Hotel[]>("/hotels", queryParams);
    } catch {
      let results = [...hotelsData];
      if (filters) {
        if (filters.destination && filters.destination !== "All") {
          const dest = filters.destination.toLowerCase();
          results = results.filter(
            (h) => h.destinationName.toLowerCase().includes(dest) || h.location.toLowerCase().includes(dest)
          );
        }
        if (filters.type && filters.type !== "All") {
          results = results.filter((h) => h.type === filters.type);
        }
        if (filters.minPrice !== undefined) {
          results = results.filter((h) => h.pricePerNight >= filters.minPrice!);
        }
        if (filters.maxPrice !== undefined) {
          results = results.filter((h) => h.pricePerNight <= filters.maxPrice!);
        }
        if (filters.minRating !== undefined) {
          results = results.filter((h) => h.rating >= filters.minRating!);
        }
      }
      return results;
    }
  },

  async getHotelBySlug(slug: string): Promise<Hotel | null> {
    try {
      return await apiClient.get<Hotel>(`/hotels/${slug}`);
    } catch {
      return hotelsData.find((h) => h.slug === slug || h.id === slug) || null;
    }
  },
};
