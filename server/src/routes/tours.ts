import { Router } from "express";
import { Prisma } from "@prisma/client";
import prisma from "../db.js";

const router = Router();

// Get featured tours
router.get("/featured", async (req, res) => {
  try {
    const tours = await prisma.tour.findMany({
      where: { featured: true },
      take: 6,
      orderBy: { rating: "desc" },
    });
    return res.json(tours);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch featured tours" });
  }
});

// Get special offers
router.get("/special-offers", async (req, res) => {
  try {
    const tours = await prisma.tour.findMany({
      where: {
        specialOffer: {
          not: Prisma.DbNull,
        },
      },
      take: 6,
    });
    return res.json(tours);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch special offers" });
  }
});

// Get all tours with query filtering
router.get("/", async (req, res) => {
  try {
    const {
      search,
      destination,
      category,
      difficulty,
      minPrice,
      maxPrice,
      minDuration,
      maxDuration,
      minRating,
      sort,
    } = req.query;

    const where: any = {};

    if (search && typeof search === "string") {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { location: { contains: search, mode: "insensitive" } },
        { country: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    if (destination && typeof destination === "string") {
      where.OR = [
        { destinationId: destination },
        { destinationName: { contains: destination, mode: "insensitive" } },
      ];
    }

    if (category && typeof category === "string" && category !== "All") {
      where.category = category;
    }

    if (difficulty && typeof difficulty === "string" && difficulty !== "All") {
      where.difficulty = difficulty;
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice as string);
      if (maxPrice) where.price.lte = parseFloat(maxPrice as string);
    }

    if (minDuration || maxDuration) {
      where.durationDays = {};
      if (minDuration) where.durationDays.gte = parseInt(minDuration as string, 10);
      if (maxDuration) where.durationDays.lte = parseInt(maxDuration as string, 10);
    }

    if (minRating) {
      where.rating = { gte: parseFloat(minRating as string) };
    }

    let orderBy: any = { rating: "desc" };
    if (sort === "price-low") orderBy = { price: "asc" };
    else if (sort === "price-high") orderBy = { price: "desc" };
    else if (sort === "duration-short") orderBy = { durationDays: "asc" };
    else if (sort === "duration-long") orderBy = { durationDays: "desc" };
    else if (sort === "rating") orderBy = { rating: "desc" };

    const tours = await prisma.tour.findMany({
      where,
      orderBy,
    });

    return res.json(tours);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch tours" });
  }
});

// Get tour by slug or ID
router.get("/:slug", async (req, res) => {
  try {
    const { slug } = req.params;
    const tour = await prisma.tour.findFirst({
      where: {
        OR: [{ slug }, { id: slug }],
      },
      include: {
        reviews: true,
      },
    });

    if (!tour) {
      return res.status(404).json({ error: "Tour not found" });
    }

    return res.json(tour);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch tour" });
  }
});

export default router;
