import { destinationsData } from "../data/destinations";
import { Destination } from "../types";

export interface DestinationFilters {
  country?: string;
  region?: string;
  travelType?: string;
  searchQuery?: string;
}

export const destinationService = {
  async getDestinations(filters?: DestinationFilters): Promise<Destination[]> {
    await new Promise((res) => setTimeout(res, 100));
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
  },

  async getDestinationBySlug(slug: string): Promise<Destination | null> {
    await new Promise((res) => setTimeout(res, 90));
    return destinationsData.find((d) => d.slug === slug) || null;
  },

  async getFeaturedDestinations(): Promise<Destination[]> {
    await new Promise((res) => setTimeout(res, 80));
    return destinationsData.filter((d) => d.featured).slice(0, 8);
  },
};
