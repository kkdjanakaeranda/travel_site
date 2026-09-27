import { reviewsData } from "../data/reviews";
import { Review } from "../types";

export const reviewService = {
  async getReviews(limit?: number): Promise<Review[]> {
    await new Promise((res) => setTimeout(res, 80));
    return limit ? reviewsData.slice(0, limit) : reviewsData;
  },
};
