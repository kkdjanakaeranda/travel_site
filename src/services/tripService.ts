import { apiClient } from "./apiClient";
import { TripPlan } from "../types";

export const tripService = {
  async getTripPlans(): Promise<TripPlan[]> {
    try {
      return await apiClient.get<TripPlan[]>("/trips");
    } catch {
      return [];
    }
  },

  async saveTripPlan(plan: TripPlan): Promise<TripPlan | null> {
    try {
      return await apiClient.post<TripPlan>("/trips", plan);
    } catch {
      return null;
    }
  },

  async deleteTripPlan(id: string): Promise<boolean> {
    try {
      await apiClient.delete(`/trips/${id}`);
      return true;
    } catch {
      return false;
    }
  },
};
