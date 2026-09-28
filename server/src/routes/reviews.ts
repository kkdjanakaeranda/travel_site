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

    if (!comment || typeof comment !== "string" || comment.trim().length < 5) {
      return res.status(400).json({ error: "Please provide a review comment of at least 5 characters." });
    }

    const validRating = Math.min(5, Math.max(1, Math.round(Number(rating) || 5)));
    const cleanComment = comment.trim().slice(0, 1000);

    const authorName = (req.user ? req.user.name : req.body.authorName || "Traveller").trim().slice(0, 80);
    const authorCountry = (req.body.authorCountry || "Global Nomad").trim().slice(0, 60);
    const authorAvatar = req.user
      ? `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(authorName)}`
      : "https://images.unsplash.com/photo-1534528741775?auto=format&fit=crop&w=150&q=80";

    let tourTitle = undefined;
    if (tourId) {
      const tour = await prisma.tour.findUnique({ where: { id: tourId } });
      if (tour) {
        tourTitle = tour.title;
      }
    }

    const todayStr = new Date().toISOString().split("T")[0];

    const review = await prisma.review.create({
      data: {
        authorName,
        authorCountry,
        authorAvatar,
        rating: validRating,
        date: todayStr,
        comment: cleanComment,
        tourTitle,
        tourId: tourId || null,
      },
    });

    // Update aggregate rating on Tour model if tourId provided
    if (tourId) {
      const allReviews = await prisma.review.findMany({ where: { tourId } });
      if (allReviews.length > 0) {
        const totalRating = allReviews.reduce((sum, r) => sum + r.rating, 0);
        const avg = Math.round((totalRating / allReviews.length) * 10) / 10;
        await prisma.tour.update({
          where: { id: tourId },
          data: {
            rating: avg,
            reviewCount: allReviews.length,
          },
        }).catch(() => {});
      }
    }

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
