# WanderLuxe Backend API Server

High-performance, secure REST API service for WanderLuxe Expeditions built with **Node.js**, **Express 4**, **TypeScript**, and **Prisma ORM** backed by **PostgreSQL**.

---

## Architecture Overview

* **Framework:** Express 4 (ES Modules, TypeScript `tsc`)
* **ORM & Database:** Prisma 5 with PostgreSQL 14+
* **Session Security:** Signed JWTs dispatched inside secure, `httpOnly`, `SameSite=Lax/Strict` cookies with fallback Bearer token support.
* **Input Validation:** Strict runtime request payload validation using **Zod**.
* **Financial Integrity:** Server-side price calculation and add-on verification against the database.

---

## Directory Structure

```
server/
├── prisma/
│   ├── schema.prisma       # Relational models (User, Destination, Tour, Booking, etc.)
│   └── seed.ts             # Comprehensive Sri Lanka & global expedition seed dataset
├── src/
│   ├── middleware/
│   │   └── auth.ts         # requireAuth and optionalAuth (Cookie + Bearer extraction)
│   ├── routes/             # Feature-aligned Express routers
│   │   ├── activities.ts   # GET /api/activities
│   │   ├── auth.ts         # POST /register, /login, /logout, GET /me, PUT /profile
│   │   ├── blogs.ts        # GET /api/blogs
│   │   ├── bookings.ts     # GET /my-bookings, GET /:id, POST /, PATCH /:id/cancel
│   │   ├── destinations.ts # GET /api/destinations
│   │   ├── hotels.ts       # GET /api/hotels
│   │   ├── reviews.ts      # GET /api/reviews, POST /api/reviews
│   │   ├── tours.ts        # GET /api/tours, /featured, /deals, /:idOrSlug
│   │   ├── trips.ts        # GET /api/trips, POST /api/trips
│   │   └── wishlist.ts     # GET /api/wishlist, POST /api/wishlist/toggle
│   ├── config.ts           # Centralized environment configuration
│   ├── db.ts               # PrismaClient database connection singleton
│   └── index.ts            # Server entry point, CORS, cookie-parser, request logger
├── .env.example            # Environment variables template
├── package.json            # Scripts & dependencies
└── tsconfig.json           # Strict TypeScript configuration
```

---

## Environment Variables

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

| Variable | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `DATABASE_URL` | String | `postgresql://...` | PostgreSQL connection string |
| `PORT` | Number | `5000` | Port the Express server listens on |
| `JWT_SECRET` | String | *Required* | Minimum 256-bit secret for signing HMAC-SHA256 JWTs |
| `CORS_ORIGIN` | String | `http://localhost:5173` | Allowed frontend origin for CORS credentials |
| `NODE_ENV` | String | `development` | When set to `production`, enables `Secure` cookie flag |

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Push Database Schema to PostgreSQL
Ensure PostgreSQL is running, then execute:
```bash
npm run prisma:push
```

### 3. Seed Catalog Data
Populates destinations, multi-day tours, boutique hotels, activities, and reviews:
```bash
npm run prisma:seed
```

### 4. Start Development Server
Runs `tsx watch` with hot-reloading:
```bash
npm run dev
# Server listening at http://localhost:5000
```

### 5. Inspect Data via Prisma Studio (Optional)
Launches visual database browser:
```bash
npm run prisma:studio
# Studio available at http://localhost:5555
```

---

## Authentication & Security Details

### Cookie-Based Auth Flow
1. **Client signs in:** `POST /api/auth/login` with `{ email, password }`.
2. **Server responds:**
   * Generates JWT with 7-day expiration.
   * Sets response header:
     ```http
     Set-Cookie: token=<jwt>; HttpOnly; SameSite=Lax; Path=/; Max-Age=604800
     ```
   * Also returns `{ token, user }` in JSON body for non-browser/testing clients.
3. **Subsequent requests:**
   * Browser automatically transmits the `token` cookie when `credentials: "include"` is set.
   * `auth.ts` middleware extracts the token from `req.cookies.token` (or `Authorization: Bearer <token>`).
4. **Client logs out:** `POST /api/auth/logout` clears the cookie via `res.clearCookie("token")`.

---

## API Reference Highlights

### Health Check
```http
GET /api/health
```
Response:
```json
{
  "status": "ok",
  "service": "WanderLuxe Travel Platform API",
  "database": "PostgreSQL",
  "timestamp": "2026-09-28T10:00:00.000Z"
}
```

### Create Reservation
```http
POST /api/bookings
Content-Type: application/json
```
```json
{
  "tourId": "tour-sri-lanka-signature",
  "travelDate": "2026-11-15",
  "travellers": { "adults": 2, "children": 1 },
  "addOns": [{ "id": "addon-airport-vip", "price": 120 }],
  "travellerDetails": {
    "firstName": "Alexander",
    "lastName": "Vance",
    "email": "alexander@example.com",
    "phone": "+1 555 123 4567",
    "country": "United States"
  }
}
```
*Note: The server ignores client-calculated total amounts and recalculates all fares from the database.*

---

## Production Deployment Checklist

* [ ] Set `NODE_ENV="production"` in your hosting environment (Render, Railway, Heroku, or Linux VPS).
* [ ] Provide a cryptographically random `JWT_SECRET` (e.g. `openssl rand -hex 32`).
* [ ] Configure `CORS_ORIGIN` to match your production domain (e.g., `https://wanderluxe.travel`).
* [ ] Run `npm run build` to compile TypeScript to `dist/`.
* [ ] Start using process manager (e.g., PM2 or Docker container): `npm start`.
