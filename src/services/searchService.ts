import { toursData } from "../data/tours";
import { destinationsData } from "../data/destinations";
import { activitiesData } from "../data/activities";
import { hotelsData } from "../data/hotels";
import { blogsData } from "../data/blogs";
import { Activity, Blog, Destination, Hotel, Tour } from "../types";

export interface GlobalSearchResults {
  tours: Tour[];
  destinations: Destination[];
  activities: Activity[];
  hotels: Hotel[];
  blogs: Blog[];
  totalMatches: number;
}

export const searchService = {
  async search(query: string): Promise<GlobalSearchResults> {
    await new Promise((res) => setTimeout(res, 120));
    const q = query.trim().toLowerCase();
    if (!q) {
      return { tours: [], destinations: [], activities: [], hotels: [], blogs: [], totalMatches: 0 };
    }

    const tours = toursData
      .filter((t) => t.title.toLowerCase().includes(q) || t.location.toLowerCase().includes(q))
      .slice(0, 4);

    const destinations = destinationsData
      .filter((d) => d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q))
      .slice(0, 4);

    const activities = activitiesData
      .filter((a) => a.name.toLowerCase().includes(q) || a.location.toLowerCase().includes(q))
      .slice(0, 4);

    const hotels = hotelsData
      .filter((h) => h.name.toLowerCase().includes(q) || h.location.toLowerCase().includes(q))
      .slice(0, 4);

    const blogs = blogsData
      .filter((b) => b.title.toLowerCase().includes(q) || b.excerpt.toLowerCase().includes(q))
      .slice(0, 4);

    const totalMatches = tours.length + destinations.length + activities.length + hotels.length + blogs.length;

    return { tours, destinations, activities, hotels, blogs, totalMatches };
  },
};
