import { Router } from "express";
import prisma from "../db.js";
import { optionalAuth, requireAuth, AuthRequest } from "../middleware/auth.js";

const router = Router();

// Get bookings for logged in user
router.get("/my-bookings", requireAuth, async (req: AuthRequest, res) => {
  try {
    const bookings = await prisma.booking.findMany({
      where: { userId: req.user!.id },
      orderBy: { createdAt: "desc" },
    });
    return res.json(bookings);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch bookings" });
  }
});

// Get single booking
router.get("/:id", optionalAuth, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const booking = await prisma.booking.findFirst({
      where: {
        OR: [{ id }, { bookingNumber: id }],
      },
    });

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    return res.json(booking);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch booking" });
  }
});

// Create booking
router.post("/", optionalAuth, async (req: AuthRequest, res) => {
  try {
    const {
      tourId,
      travelDate,
      travellers,
      addOns = [],
      travellerDetails,
    } = req.body;

    const tour = await prisma.tour.findUnique({
      where: { id: tourId },
    });

    if (!tour) {
      return res.status(404).json({ error: "Tour not found" });
    }

    // Determine user ID
    let userId = req.user ? req.user.id : null;
    if (!userId) {
      // Find or create user by guest email
      const guestEmail = travellerDetails?.email || "guest@wanderluxe.travel";
      let user = await prisma.user.findUnique({ where: { email: guestEmail } });
      if (!user) {
        user = await prisma.user.create({
          data: {
            name: `${travellerDetails?.firstName || "Guest"} ${travellerDetails?.lastName || "Traveller"}`.trim(),
            email: guestEmail,
            password: "guest_checkout_password",
            phone: travellerDetails?.phone,
            country: travellerDetails?.country,
          },
        });
      }
      userId = user.id;
    }

    const adultsCount = travellers?.adults || 1;
    const childrenCount = travellers?.children || 0;
    const basePrice = tour.price * adultsCount + tour.price * 0.7 * childrenCount;
    const addOnsTotal = addOns.reduce((sum: number, addOn: any) => sum + (addOn.price || 0), 0);
    const totalAmount = basePrice + addOnsTotal;

    const bookingNumber = `WL-${Math.floor(100000 + Math.random() * 900000)}`;
    const todayStr = new Date().toISOString().split("T")[0];

    const booking = await prisma.booking.create({
      data: {
        bookingNumber,
        userId,
        tourId: tour.id,
        tourTitle: tour.title,
        tourImage: Array.isArray(tour.images) && (tour.images as string[]).length > 0 ? (tour.images as string[])[0] : "",
        location: tour.location,
        duration: tour.duration,
        travelDate,
        bookingDate: todayStr,
        adults: adultsCount,
        children: childrenCount,
        status: "Confirmed",
        basePrice,
        addOns,
        totalAmount,
        currency: tour.currency || "USD",
        travellerDetails,
      },
    });

    return res.status(201).json(booking);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to create booking" });
  }
});

// Cancel booking
router.patch("/:id/cancel", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const booking = await prisma.booking.findFirst({
      where: {
        id,
        userId: req.user!.id,
      },
    });

    if (!booking) {
      return res.status(404).json({ error: "Booking not found or unauthorized" });
    }

    const updated = await prisma.booking.update({
      where: { id },
      data: { status: "Cancelled" },
    });

    return res.json(updated);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to cancel booking" });
  }
});

export default router;
