import { Router } from "express";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import prisma from "../db.js";
import { optionalAuth, requireAuth, AuthRequest } from "../middleware/auth.js";

const router = Router();

function formatBooking(booking: any) {
  if (!booking) return booking;
  return {
    ...booking,
    travellers: {
      adults: booking.adults ?? 1,
      children: booking.children ?? 0,
    },
  };
}

// Get bookings for logged in user (or all bookings if admin)
router.get("/my-bookings", requireAuth, async (req: AuthRequest, res) => {
  try {
    const isAdmin = req.user?.role === "admin";
    const bookings = await prisma.booking.findMany({
      where: isAdmin ? {} : { userId: req.user!.id },
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    return res.json(bookings.map(formatBooking));
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch bookings" });
  }
});

// Get single booking with strict access control
router.get("/:id", optionalAuth, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const { email } = req.query;

    const booking = await prisma.booking.findFirst({
      where: {
        OR: [{ id }, { bookingNumber: id }],
      },
    });

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    // Access control:
    // 1. Authenticated user who owns the booking
    // 2. Authenticated admin
    // 3. Guest lookup providing the verified email associated with the booking
    const isOwner = req.user && req.user.id === booking.userId;
    const isAdmin = req.user && req.user.role === "admin";
    const travellerEmail = (booking.travellerDetails as any)?.email?.toLowerCase();
    const isGuestVerified = email && typeof email === "string" && email.toLowerCase() === travellerEmail;

    if (!isOwner && !isAdmin && !isGuestVerified) {
      return res.status(403).json({
        error: "Access denied. Please login or provide the verified email for this booking.",
      });
    }

    return res.json(formatBooking(booking));
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch booking" });
  }
});

// Create booking with strict server-side pricing & add-on verification
router.post("/", optionalAuth, async (req: AuthRequest, res) => {
  try {
    const {
      tourId,
      travelDate,
      travellers,
      addOns = [],
      travellerDetails,
    } = req.body;

    if (!tourId || !travelDate || !travellerDetails) {
      return res.status(400).json({ error: "Missing required booking fields." });
    }

    const tour = await prisma.tour.findUnique({
      where: { id: tourId },
    });

    if (!tour) {
      return res.status(404).json({ error: "Tour not found" });
    }

    // Determine user ID
    let userId = req.user ? req.user.id : null;
    if (!userId) {
      const guestEmail = (travellerDetails?.email || "guest@wanderluxe.travel").trim().toLowerCase();
      let user = await prisma.user.findUnique({ where: { email: guestEmail } });
      if (!user) {
        // Create guest account with cryptographically random hashed password
        const randomSecret = crypto.randomUUID();
        const hashedPassword = await bcrypt.hash(randomSecret, 10);
        user = await prisma.user.create({
          data: {
            name: `${travellerDetails?.firstName || "Guest"} ${travellerDetails?.lastName || "Traveller"}`.trim(),
            email: guestEmail,
            password: hashedPassword,
            phone: travellerDetails?.phone || null,
            country: travellerDetails?.country || null,
          },
        });
      }
      userId = user.id;
    }

    // Strict guest count validation
    const adultsCount = Math.max(1, Math.min(50, parseInt(travellers?.adults, 10) || 1));
    const childrenCount = Math.max(0, Math.min(50, parseInt(travellers?.children, 10) || 0));

    // Base fare calculated strictly from database tour price
    const basePrice = tour.price * adultsCount + tour.price * 0.7 * childrenCount;

    // Verify add-on prices strictly from catalog in database
    const catalogAddOns = (Array.isArray(tour.addOns) ? tour.addOns : []) as Array<{
      id: string;
      name: string;
      price: number;
      description?: string;
    }>;

    const verifiedAddOns = (Array.isArray(addOns) ? addOns : [])
      .map((reqAddOn: any) => {
        const matched = catalogAddOns.find((c) => c.id === reqAddOn.id);
        if (!matched) return null;
        return {
          id: matched.id,
          name: matched.name,
          price: Math.max(0, Number(matched.price) || 0),
          description: matched.description || "",
        };
      })
      .filter(Boolean) as Array<{ id: string; name: string; price: number; description: string }>;

    const addOnsTotal = verifiedAddOns.reduce((sum, item) => sum + item.price, 0);
    const totalAmount = Math.round((basePrice + addOnsTotal) * 100) / 100;

    // High-entropy, non-enumerable booking number (e.g. WL-2026-E4A1B9C2)
    const entropyHex = crypto.randomBytes(4).toString("hex").toUpperCase();
    const bookingNumber = `WL-${new Date().getFullYear()}-${entropyHex}`;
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
        travelDate: String(travelDate),
        bookingDate: todayStr,
        adults: adultsCount,
        children: childrenCount,
        status: "Confirmed",
        basePrice,
        addOns: verifiedAddOns,
        totalAmount,
        currency: tour.currency || "USD",
        travellerDetails,
      },
    });

    return res.status(201).json(formatBooking(booking));
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to create booking" });
  }
});

// Cancel booking
router.patch("/:id/cancel", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const isAdmin = req.user?.role === "admin";
    const booking = await prisma.booking.findFirst({
      where: isAdmin ? { id } : { id, userId: req.user!.id },
    });

    if (!booking) {
      return res.status(404).json({ error: "Booking not found or unauthorized" });
    }

    const updated = await prisma.booking.update({
      where: { id },
      data: { status: "Cancelled" },
    });

    return res.json(formatBooking(updated));
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to cancel booking" });
  }
});

export default router;
