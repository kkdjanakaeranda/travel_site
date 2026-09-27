import { hotelsData } from "../data/hotels";
import { Hotel } from "../types";

export interface HotelFilters {
  destination?: string;
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
}

export const hotelService = {
  async getHotels(filters?: HotelFilters): Promise<Hotel[]> {
    await new Promise((res) => setTimeout(res, 100));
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
  },

  async getHotelBySlug(slug: string): Promise<Hotel | null> {
    await new Promise((res) => setTimeout(res, 80));
    return hotelsData.find((h) => h.slug === slug) || null;
  },
};
