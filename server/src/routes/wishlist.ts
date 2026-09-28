import { Router } from "express";
import prisma from "../db.js";
import { requireAuth, AuthRequest } from "../middleware/auth.js";

const router = Router();

// Get user wishlist
router.get("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const items = await prisma.wishlistItem.findMany({
      where: { userId: req.user!.id },
      include: {
        tour: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return res.json(items.map((i) => i.tour));
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch wishlist" });
  }
});

// Toggle tour in wishlist
router.post("/toggle", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { tourId } = req.body;
    if (!tourId) {
      return res.status(400).json({ error: "tourId is required" });
    }

    const existing = await prisma.wishlistItem.findUnique({
      where: {
        userId_tourId: {
          userId: req.user!.id,
          tourId,
        },
      },
    });

    if (existing) {
      await prisma.wishlistItem.delete({
        where: { id: existing.id },
      });
      return res.json({ added: false, message: "Removed from wishlist" });
    } else {
      await prisma.wishlistItem.create({
        data: {
          userId: req.user!.id,
          tourId,
        },
      });
      return res.json({ added: true, message: "Added to wishlist" });
    }
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to toggle wishlist item" });
  }
});

export default router;
