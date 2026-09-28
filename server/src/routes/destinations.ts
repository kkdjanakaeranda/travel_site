import { Router } from "express";
import prisma from "../db.js";

const router = Router();

// Get all destinations with query filters
router.get("/", async (req, res) => {
  try {
    const { featured, search, region, travelType } = req.query;

    const where: any = {};
    if (featured === "true") {
      where.featured = true;
    }
    if (region && typeof region === "string") {
      where.region = { contains: region, mode: "insensitive" };
    }
    if (search && typeof search === "string") {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { country: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    const destinations = await prisma.destination.findMany({
      where,
      orderBy: { rating: "desc" },
    });

    return res.json(destinations);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch destinations" });
  }
});

// Get destination by slug
router.get("/:slug", async (req, res) => {
  try {
    const { slug } = req.params;
    const destination = await prisma.destination.findFirst({
      where: {
        OR: [{ slug }, { id: slug }],
      },
      include: {
        tours: true,
        activities: true,
        hotels: true,
      },
    });

    if (!destination) {
      return res.status(404).json({ error: "Destination not found" });
    }

    return res.json(destination);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch destination" });
  }
});

export default router;
