import { reviewsData } from "../data/reviews";
import { Review } from "../types";
import { apiClient } from "./apiClient";

export const reviewService = {
  async getReviews(limit?: number, tourId?: string): Promise<Review[]> {
    try {
      const queryParams: any = {};
      if (tourId) queryParams.tourId = tourId;
      const reviews = await apiClient.get<Review[]>("/reviews", queryParams);
      return limit ? reviews.slice(0, limit) : reviews;
    } catch {
      let results = [...reviewsData];
      if (tourId) {
        results = results.filter((r) => r.tourId === tourId);
      }
      return limit ? results.slice(0, limit) : results;
    }
  },

  async addReview(review: { tourId?: string; rating: number; comment: string; authorName?: string }): Promise<Review> {
    try {
      return await apiClient.post<Review>("/reviews", review);
    } catch {
      const fallbackReview: Review = {
        id: `rev-${Date.now()}`,
        author: {
          name: review.authorName || "Traveller",
          country: "Global Nomad",
          avatar: "https://images.unsplash.com/photo-1534528741775?auto=format&fit=crop&w=150&q=80",
        },
        rating: review.rating,
        date: new Date().toISOString().split("T")[0],
        comment: review.comment,
        tourId: review.tourId,
      };
      return fallbackReview;
    }
  },
};
