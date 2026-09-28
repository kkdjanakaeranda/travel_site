import { Router } from "express";
import prisma from "../db.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { category, search, tag } = req.query;
    const where: any = {};

    if (category && typeof category === "string" && category !== "All") {
      where.category = category;
    }

    if (search && typeof search === "string") {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { excerpt: { contains: search, mode: "insensitive" } },
        { content: { contains: search, mode: "insensitive" } },
      ];
    }

    const blogs = await prisma.blog.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    const formatted = blogs.map((b) => ({
      id: b.id,
      title: b.title,
      slug: b.slug,
      excerpt: b.excerpt,
      content: b.content,
      category: b.category,
      image: b.image,
      author: {
        name: b.authorName,
        avatar: b.authorAvatar,
        role: b.authorRole,
      },
      date: b.date,
      readTime: b.readTime,
      tags: b.tags,
      tableOfContents: b.tableOfContents,
    }));

    return res.json(formatted);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch blogs" });
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const { slug } = req.params;
    const blog = await prisma.blog.findFirst({
      where: {
        OR: [{ slug }, { id: slug }],
      },
    });

    if (!blog) {
      return res.status(404).json({ error: "Article not found" });
    }

    return res.json({
      id: blog.id,
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt,
      content: blog.content,
      category: blog.category,
      image: blog.image,
      author: {
        name: blog.authorName,
        avatar: blog.authorAvatar,
        role: blog.authorRole,
      },
      date: blog.date,
      readTime: blog.readTime,
      tags: blog.tags,
      tableOfContents: blog.tableOfContents,
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch article" });
  }
});

export default router;
