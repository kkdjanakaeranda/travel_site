import { blogsData } from "../data/blogs";
import { Blog, BlogCategory } from "../types";
import { apiClient } from "./apiClient";

export const blogService = {
  async getBlogs(category?: BlogCategory | "All", searchQuery?: string): Promise<Blog[]> {
    try {
      const queryParams: any = {};
      if (category && category !== "All") queryParams.category = category;
      if (searchQuery) queryParams.search = searchQuery;
      return await apiClient.get<Blog[]>("/blogs", queryParams);
    } catch {
      let results = [...blogsData];
      if (category && category !== "All") {
        results = results.filter((b) => b.category === category);
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        results = results.filter(
          (b) =>
            b.title.toLowerCase().includes(q) ||
            b.excerpt.toLowerCase().includes(q) ||
            b.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return results;
    }
  },

  async getBlogBySlug(slug: string): Promise<Blog | null> {
    try {
      return await apiClient.get<Blog>(`/blogs/${slug}`);
    } catch {
      return blogsData.find((b) => b.slug === slug || b.id === slug) || null;
    }
  },

  async getRecentBlogs(limit: number = 3): Promise<Blog[]> {
    try {
      const all = await this.getBlogs();
      return all.slice(0, limit);
    } catch {
      return blogsData.slice(0, limit);
    }
  },
};
