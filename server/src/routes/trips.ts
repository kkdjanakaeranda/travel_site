import { Router } from "express";
import prisma from "../db.js";
import { requireAuth, AuthRequest } from "../middleware/auth.js";

const router = Router();

// Get custom trip plans
router.get("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const plans = await prisma.tripPlan.findMany({
      where: { userId: req.user!.id },
      orderBy: { updatedAt: "desc" },
    });
    return res.json(plans);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch trip plans" });
  }
});

// Save or update custom trip plan
router.post("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { id, title, destination, startDate, endDate, days } = req.body;
    const userId = req.user!.id;

    if (id) {
      const existing = await prisma.tripPlan.findFirst({
        where: { id, userId },
      });
      if (existing) {
        const updated = await prisma.tripPlan.update({
          where: { id },
          data: {
            title,
            destination,
            startDate,
            endDate,
            days: days || [],
          },
        });
        return res.json(updated);
      }
    }

    const created = await prisma.tripPlan.create({
      data: {
        userId,
        title: title || "My Custom Itinerary",
        destination: destination || "Sri Lanka",
        startDate: startDate || new Date().toISOString().split("T")[0],
        endDate: endDate || new Date().toISOString().split("T")[0],
        days: days || [],
      },
    });

    return res.status(201).json(created);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to save trip plan" });
  }
});

// Delete custom trip plan
router.delete("/:id", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    await prisma.tripPlan.deleteMany({
      where: { id, userId: req.user!.id },
    });
    return res.json({ success: true, message: "Trip plan deleted" });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to delete trip plan" });
  }
});

export default router;
