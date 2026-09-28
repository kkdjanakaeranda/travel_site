import { Router } from "express";
import prisma from "../db.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { destination, type, maxPrice, search } = req.query;
    const where: any = {};

    if (destination && typeof destination === "string") {
      where.OR = [
        { destinationId: destination },
        { destinationName: { contains: destination, mode: "insensitive" } },
      ];
    }

    if (type && typeof type === "string" && type !== "All") {
      where.type = type;
    }

    if (maxPrice) {
      where.pricePerNight = { lte: parseFloat(maxPrice as string) };
    }

    if (search && typeof search === "string") {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { location: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    const hotels = await prisma.hotel.findMany({
      where,
      orderBy: { rating: "desc" },
    });

    return res.json(hotels);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch hotels" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const hotel = await prisma.hotel.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
    });

    if (!hotel) {
      return res.status(404).json({ error: "Hotel not found" });
    }

    return res.json(hotel);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch hotel" });
  }
});

export default router;
