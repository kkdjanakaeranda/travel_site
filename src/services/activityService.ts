import { activitiesData } from "../data/activities";
import { Activity, ActivityCategory } from "../types";

export const activityService = {
  async getActivities(category?: ActivityCategory | "All", searchQuery?: string): Promise<Activity[]> {
    await new Promise((res) => setTimeout(res, 100));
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
  },

  async getActivityBySlug(slug: string): Promise<Activity | null> {
    await new Promise((res) => setTimeout(res, 80));
    return activitiesData.find((a) => a.slug === slug) || null;
  },
};
