import dotenv from "dotenv";

dotenv.config();

export const JWT_SECRET =
  process.env.JWT_SECRET ||
  (process.env.NODE_ENV === "production"
    ? (() => {
        throw new Error("FATAL: JWT_SECRET must be explicitly defined in production environment variables.");
      })()
    : "travel_platform_secure_jwt_secret_key_2026");

export const PORT = Number(process.env.PORT) || 5000;
export const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";
