import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import destinationsRouter from "./routes/destinations.js";
import toursRouter from "./routes/tours.js";
import activitiesRouter from "./routes/activities.js";
import hotelsRouter from "./routes/hotels.js";
import blogsRouter from "./routes/blogs.js";
import reviewsRouter from "./routes/reviews.js";
import bookingsRouter from "./routes/bookings.js";
import authRouter from "./routes/auth.js";
import wishlistRouter from "./routes/wishlist.js";
import tripsRouter from "./routes/trips.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";

// Middleware
app.use(
  cors({
    origin: [CORS_ORIGIN, "http://localhost:3000", "http://127.0.0.1:5173"],
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));

// Request Logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`[API] ${req.method} ${req.originalUrl} - ${res.statusCode} (${duration}ms)`);
  });
  next();
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "WanderLuxe Travel Platform API",
    database: "PostgreSQL",
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use("/api/destinations", destinationsRouter);
app.use("/api/tours", toursRouter);
app.use("/api/activities", activitiesRouter);
app.use("/api/hotels", hotelsRouter);
app.use("/api/blogs", blogsRouter);
app.use("/api/reviews", reviewsRouter);
app.use("/api/bookings", bookingsRouter);
app.use("/api/auth", authRouter);
app.use("/api/wishlist", wishlistRouter);
app.use("/api/trips", tripsRouter);

// Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error("[API Error]", err);
  res.status(500).json({ error: err.message || "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`🚀 WanderLuxe PostgreSQL API Server running at http://localhost:${PORT}`);
  console.log(`📡 Health Check: http://localhost:${PORT}/api/health`);
});
