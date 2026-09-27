import { blogsData } from "../data/blogs";
import { Blog, BlogCategory } from "../types";

export const blogService = {
  async getBlogs(category?: BlogCategory | "All", searchQuery?: string): Promise<Blog[]> {
    await new Promise((res) => setTimeout(res, 100));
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
  },

  async getBlogBySlug(slug: string): Promise<Blog | null> {
    await new Promise((res) => setTimeout(res, 80));
    return blogsData.find((b) => b.slug === slug) || null;
  },

  async getRecentBlogs(limit: number = 3): Promise<Blog[]> {
    await new Promise((res) => setTimeout(res, 80));
    return blogsData.slice(0, limit);
  },
};
