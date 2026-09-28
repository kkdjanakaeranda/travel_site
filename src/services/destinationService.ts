import { destinationsData } from "../data/destinations";
import { Destination } from "../types";
import { apiClient } from "./apiClient";

export interface DestinationFilters {
  country?: string;
  region?: string;
  travelType?: string;
  searchQuery?: string;
}

export const destinationService = {
  async getDestinations(filters?: DestinationFilters): Promise<Destination[]> {
    try {
      const queryParams: any = {};
      if (filters?.searchQuery) queryParams.search = filters.searchQuery;
      if (filters?.region) queryParams.region = filters.region;
      if (filters?.travelType) queryParams.travelType = filters.travelType;

      return await apiClient.get<Destination[]>("/destinations", queryParams);
    } catch {
      let results = [...destinationsData];
      if (filters) {
        if (filters.country && filters.country !== "All") {
          results = results.filter((d) => d.country.toLowerCase() === filters.country!.toLowerCase());
        }
        if (filters.travelType && filters.travelType !== "All") {
          results = results.filter((d) =>
            d.travelType.some((t) => t.toLowerCase() === filters.travelType!.toLowerCase())
          );
        }
        if (filters.searchQuery) {
          const q = filters.searchQuery.toLowerCase();
          results = results.filter(
            (d) =>
              d.name.toLowerCase().includes(q) ||
              d.country.toLowerCase().includes(q) ||
              d.description.toLowerCase().includes(q)
          );
        }
      }
      return results;
    }
  },

  async getDestinationBySlug(slug: string): Promise<Destination | null> {
    try {
      return await apiClient.get<Destination>(`/destinations/${slug}`);
    } catch {
      return destinationsData.find((d) => d.slug === slug || d.id === slug) || null;
    }
  },

  async getFeaturedDestinations(): Promise<Destination[]> {
    try {
      return await apiClient.get<Destination[]>("/destinations", { featured: "true" });
    } catch {
      return destinationsData.filter((d) => d.featured).slice(0, 8);
    }
  },
};
