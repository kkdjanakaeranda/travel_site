import { Router } from "express";
import prisma from "../db.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { category, destination, search } = req.query;
    const where: any = {};

    if (category && typeof category === "string" && category !== "All") {
      where.category = category;
    }

    if (destination && typeof destination === "string") {
      where.OR = [
        { destinationId: destination },
        { destinationName: { contains: destination, mode: "insensitive" } },
      ];
    }

    if (search && typeof search === "string") {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { location: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    const activities = await prisma.activity.findMany({
      where,
      orderBy: { rating: "desc" },
    });

    return res.json(activities);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch activities" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const activity = await prisma.activity.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
    });

    if (!activity) {
      return res.status(404).json({ error: "Activity not found" });
    }

    return res.json(activity);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch activity" });
  }
});

export default router;
