import { Router } from "express";
import prisma from "../db.js";
import { optionalAuth, AuthRequest } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { tourId } = req.query;
    const where: any = {};
    if (tourId && typeof tourId === "string") {
      where.tourId = tourId;
    }

    const reviews = await prisma.review.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    const formatted = reviews.map((r) => ({
      id: r.id,
      author: {
        name: r.authorName,
        country: r.authorCountry,
        avatar: r.authorAvatar,
      },
      rating: r.rating,
      date: r.date,
      comment: r.comment,
      tourTitle: r.tourTitle || undefined,
      tourId: r.tourId || undefined,
    }));

    return res.json(formatted);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch reviews" });
  }
});

router.post("/", optionalAuth, async (req: AuthRequest, res) => {
  try {
    const { tourId, rating, comment } = req.body;
    const authorName = req.user ? req.user.name : req.body.authorName || "Traveller";
    const authorCountry = req.body.authorCountry || "Global Nomad";
    const authorAvatar = req.user
      ? `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(authorName)}`
      : "https://images.unsplash.com/photo-1534528741775?auto=format&fit=crop&w=150&q=80";

    let tourTitle = undefined;
    if (tourId) {
      const tour = await prisma.tour.findUnique({ where: { id: tourId } });
      if (tour) tourTitle = tour.title;
    }

    const todayStr = new Date().toISOString().split("T")[0];

    const review = await prisma.review.create({
      data: {
        authorName,
        authorCountry,
        authorAvatar,
        rating: Number(rating) || 5,
        date: todayStr,
        comment,
        tourTitle,
        tourId: tourId || null,
      },
    });

    return res.status(201).json({
      id: review.id,
      author: {
        name: review.authorName,
        country: review.authorCountry,
        avatar: review.authorAvatar,
      },
      rating: review.rating,
      date: review.date,
      comment: review.comment,
      tourTitle: review.tourTitle || undefined,
      tourId: review.tourId || undefined,
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to create review" });
  }
});

export default router;
