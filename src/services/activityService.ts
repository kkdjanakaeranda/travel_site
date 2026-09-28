import { activitiesData } from "../data/activities";
import { Activity, ActivityCategory } from "../types";
import { apiClient } from "./apiClient";

export const activityService = {
  async getActivities(category?: ActivityCategory | "All", searchQuery?: string): Promise<Activity[]> {
    try {
      const queryParams: any = {};
      if (category && category !== "All") queryParams.category = category;
      if (searchQuery) queryParams.search = searchQuery;
      return await apiClient.get<Activity[]>("/activities", queryParams);
    } catch {
      let results = [...activitiesData];
      if (category && category !== "All") {
        results = results.filter((a) => a.category === category);
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        results = results.filter(
          (a) => a.name.toLowerCase().includes(q) || a.location.toLowerCase().includes(q)
        );
      }
      return results;
    }
  },

  async getActivityBySlug(slug: string): Promise<Activity | null> {
    try {
      return await apiClient.get<Activity>(`/activities/${slug}`);
    } catch {
      return activitiesData.find((a) => a.slug === slug || a.id === slug) || null;
    }
  },
};
