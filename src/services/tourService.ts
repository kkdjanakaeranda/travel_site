import { toursData } from "../data/tours";
import { Tour, TourCategory, TourDifficulty } from "../types";
import { apiClient } from "./apiClient";

export interface TourFilters {
  destination?: string;
  minPrice?: number;
  maxPrice?: number;
  duration?: string;
  category?: TourCategory | "All";
  difficulty?: TourDifficulty | "All";
  minRating?: number;
  searchQuery?: string;
}

export type TourSortOption = "recommended" | "price-asc" | "price-desc" | "rating" | "duration";

export const tourService = {
  async getTours(filters?: TourFilters, sort?: TourSortOption): Promise<Tour[]> {
    try {
      const queryParams: any = {};
      if (filters?.searchQuery) queryParams.search = filters.searchQuery;
      if (filters?.destination && filters.destination !== "All") queryParams.destination = filters.destination;
      if (filters?.category && filters.category !== "All") queryParams.category = filters.category;
      if (filters?.difficulty && filters.difficulty !== "All") queryParams.difficulty = filters.difficulty;
      if (filters?.minPrice !== undefined) queryParams.minPrice = filters.minPrice;
      if (filters?.maxPrice !== undefined) queryParams.maxPrice = filters.maxPrice;
      if (filters?.minRating !== undefined) queryParams.minRating = filters.minRating;
      if (sort) {
        if (sort === "price-asc") queryParams.sort = "price-low";
        else if (sort === "price-desc") queryParams.sort = "price-high";
        else if (sort === "duration") queryParams.sort = "duration-long";
        else if (sort === "rating") queryParams.sort = "rating";
      }

      return await apiClient.get<Tour[]>("/tours", queryParams);
    } catch {
      // Graceful offline fallback
      let results = [...toursData];
      if (filters) {
        if (filters.destination && filters.destination !== "All") {
          const destLower = filters.destination.toLowerCase();
          results = results.filter(
            (t) =>
              t.destinationName.toLowerCase().includes(destLower) ||
              t.country.toLowerCase().includes(destLower) ||
              t.location.toLowerCase().includes(destLower)
          );
        }
        if (filters.category && filters.category !== "All") {
          results = results.filter((t) => t.category === filters.category);
        }
        if (filters.difficulty && filters.difficulty !== "All") {
          results = results.filter((t) => t.difficulty === filters.difficulty);
        }
        if (filters.minPrice !== undefined) {
          results = results.filter((t) => t.price >= filters.minPrice!);
        }
        if (filters.maxPrice !== undefined) {
          results = results.filter((t) => t.price <= filters.maxPrice!);
        }
        if (filters.minRating !== undefined) {
          results = results.filter((t) => t.rating >= filters.minRating!);
        }
        if (filters.searchQuery) {
          const query = filters.searchQuery.toLowerCase();
          results = results.filter(
            (t) =>
              t.title.toLowerCase().includes(query) ||
              t.shortDescription.toLowerCase().includes(query) ||
              t.location.toLowerCase().includes(query)
          );
        }
      }

      if (sort) {
        switch (sort) {
          case "price-asc":
            results.sort((a, b) => a.price - b.price);
            break;
          case "price-desc":
            results.sort((a, b) => b.price - a.price);
            break;
          case "rating":
            results.sort((a, b) => b.rating - a.rating);
            break;
          case "duration":
            results.sort((a, b) => b.durationDays - a.durationDays);
            break;
          case "recommended":
          default:
            results.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating - a.rating);
            break;
        }
      }

      return results;
    }
  },

  async getTourBySlug(slug: string): Promise<Tour | null> {
    try {
      return await apiClient.get<Tour>(`/tours/${slug}`);
    } catch {
      const tour = toursData.find((t) => t.slug === slug || t.id === slug);
      return tour || null;
    }
  },

  async getTourById(id: string): Promise<Tour | null> {
    return this.getTourBySlug(id);
  },

  async getFeaturedTours(): Promise<Tour[]> {
    try {
      return await apiClient.get<Tour[]>("/tours/featured");
    } catch {
      return toursData.filter((t) => t.featured).slice(0, 6);
    }
  },

  async getRelatedTours(destinationId: string, currentTourId: string): Promise<Tour[]> {
    try {
      const all = await this.getTours({ destination: destinationId });
      const related = all.filter((t) => t.id !== currentTourId);
      if (related.length >= 3) return related.slice(0, 3);
      return (await this.getTours()).filter((t) => t.id !== currentTourId).slice(0, 3);
    } catch {
      const related = toursData.filter(
        (t) => (t.destinationId === destinationId || t.country === "Sri Lanka") && t.id !== currentTourId
      );
      return related.slice(0, 3);
    }
  },
};
