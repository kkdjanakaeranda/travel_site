# WanderLuxe Expeditions — Luxury Travel & Tourism Platform

![React 18](https://img.shields.io/badge/React-18.3-blue.svg?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue.svg?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.0-purple.svg?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC.svg?logo=tailwind-css)
![Express](https://img.shields.io/badge/Express-4.21-lightgrey.svg?logo=express)
![Prisma](https://img.shields.io/badge/Prisma-5.22-darkblue.svg?logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-336791.svg?logo=postgresql)
![License](https://img.shields.io/badge/License-MIT-green.svg)

WanderLuxe Expeditions is a full-stack, enterprise-grade travel and tourism web platform designed for luxury travel curation, expedition bookings, and personalized itinerary management. Built with a modern Single Page Application (SPA) frontend in React and a robust Express + PostgreSQL REST API backend.

---

## Key Highlights & Features

* **Expedition & Destination Dossiers:** Rich destination showcases featuring cultural overviews, seasonal travel advisories, photo galleries, FAQs, and connected tours.
* **Faceted Search & Catalog Filtering:** Real-time multi-criteria filtering by destination, travel style, duration, difficulty, and price range with instant sorting.
* **Multi-Step Checkout & Booking Engine:**
  * Step 1: Flexible departure date picker and adult/child guest party selection (30% discounted children's fare).
  * Step 2: Traveler details validation via React Hook Form and Zod schemas.
  * Step 3: Curated add-ons (airport transfers, private guides, wellness packs, carbon offsets).
  * Step 4: 256-bit SSL simulated card payment gateway.
  * Instant voucher generation with official downloadable PDF/text tax receipts and cryptographic reference keys (`WL-YYYY-XXXXXXXX`).
* **Interactive Day-by-Day Custom Trip Planner:** Visual itinerary builder allowing travelers to add days, schedule time-slotted activities, and organize custom journeys.
* **Cross-Device Guest-to-User State Migration:** Anonymous visitors can save wishlists and create itinerary drafts; once they log in or register, their guest data automatically merges into their PostgreSQL database account.
* **Traveler Dashboard:** Unified hub for managing confirmed/cancelled reservations, reviewing saved wishlists, editing profile credentials, and configuring regional display currencies.
* **Security & Privacy by Design:**
  * JWT session tokens secured inside `httpOnly`, `SameSite=Lax/Strict`, `Secure` cookies (immune to XSS theft).
  * Server-side pricing recalculation eliminating client price tampering.
  * Zero sensitive customer PII stored in unencrypted browser storage (`localStorage`).
  * Parameterized SQL queries via Prisma ORM preventing SQL injection.

---

## Architecture & Technology Stack

```
travel_site/
├── src/                        # Frontend React Application
│   ├── components/             # Reusable UI Atoms & Domain Components
│   │   ├── common/             # Buttons, Inputs, Modals, Spinners, Fallback Images
│   │   ├── layout/             # Navbar, Footer, MainLayout, DashboardLayout
│   │   ├── sections/           # Hero, FeaturedTours, Testimonials, Categories
│   │   └── travel/             # BookingSummary, TourCard, SearchFilters
│   ├── pages/                  # Routed Views (Home, Tours, Booking, Dashboard, etc.)
│   ├── services/               # Typed API Integration Layer (apiClient, auth, tours, etc.)
│   ├── stores/                 # Zustand Reactive State (auth, wishlist, tripPlanner, toast)
│   ├── types/                  # TypeScript Interfaces & Domain Models
│   └── utils/                  # Formatters, SEO updater, Receipt voucher generator
├── server/                     # Backend Express REST API
│   ├── prisma/                 # Prisma Schema & Database Seeder (PostgreSQL)
│   └── src/
│       ├── middleware/         # Cookie Auth & RBAC Middleware
│       ├── routes/             # Modularized Route Handlers (auth, tours, bookings, etc.)
│       ├── config.ts           # Centralized Configuration & Environment Secrets
│       └── db.ts               # Prisma Client Singleton
└── SRS.md                      # Comprehensive IEEE 830 Software Requirements Specification
```

### Frontend
* **Core:** React 18, Vite, TypeScript
* **Routing:** React Router v6
* **Styling:** Tailwind CSS v3, Lucide React icons, Framer Motion animations
* **Forms & Validation:** React Hook Form + Zod
* **State Management:** Zustand reactive stores

### Backend
* **Runtime & Framework:** Node.js (ES Modules), Express 4, TypeScript
* **Database & ORM:** PostgreSQL, Prisma 5 ORM
* **Security:** `bcryptjs`, `jsonwebtoken`, `cookie-parser`, `cors`

---

## Getting Started

### Prerequisites
* **Node.js:** v18.0.0 or higher
* **npm:** v9.0.0 or higher
* **PostgreSQL:** Local PostgreSQL instance or Docker container (optional for offline demo mode)

### 1. Clone & Install Dependencies

```bash
# Clone the repository
git clone https://github.com/kkdjanakaeranda/travel_site.git
cd travel_site

# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### 2. Configure Environment Variables

Create `.env` in the root directory:
```env
VITE_APP_NAME=WanderLuxe
VITE_API_BASE_URL=http://localhost:5000/api
```

Create `.env` in the `server/` directory:
```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/travel_db?schema=public"
PORT=5000
JWT_SECRET="wanderluxe_super_secret_jwt_key_2026_production_grade"
CORS_ORIGIN="http://localhost:5173"
```

### 3. Database Setup & Seeding (Backend)

```bash
cd server

# Push the Prisma schema to PostgreSQL
npm run prisma:push

# Seed the database with Sri Lanka & global expedition packages
npm run prisma:seed

cd ..
```

### 4. Run Development Servers

Run the backend and frontend concurrently in two terminal tabs:

**Terminal 1 (Backend API):**
```bash
cd server
npm run dev
# Server starts at http://localhost:5000
```

**Terminal 2 (Frontend Client):**
```bash
npm run dev
# Client starts at http://localhost:5173
```

---

## Available NPM Scripts

### Frontend Scripts (Root Directory)
| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite local development server with HMR |
| `npm run build` | Compiles TypeScript and builds minified production bundle |
| `npm run preview` | Locally serves the production build |
| `npm run lint` | Runs ESLint analysis across the frontend codebase |

### Backend Scripts (`server/` Directory)
| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs Express server with `tsx watch` for auto-reloading |
| `npm run build` | Compiles TypeScript into JavaScript (`dist/`) |
| `npm start` | Executes compiled production server (`dist/index.js`) |
| `npm run prisma:push` | Synchronizes Prisma schema directly with PostgreSQL |
| `npm run prisma:seed` | Populates database with destinations, tours, hotels, and reviews |
| `npm run prisma:studio` | Launches visual Prisma Studio GUI in the browser |

---

## Security Invariants

1. **Cookie-Based Sessions:** Authentication JWT tokens are written directly to `httpOnly` secure cookies by Express, preventing JavaScript access and protecting against XSS attacks.
2. **Authoritative Server Pricing:** `POST /api/bookings` validates and recalculates all base prices and add-on rates directly against database records. Any client-sent price mismatch is ignored.
3. **Strict Resource Ownership:** User-scoped routes (`/api/bookings/my-bookings`, `/api/bookings/:id/cancel`, `/api/wishlist`, `/api/trips`) require verified user tokens matching target record IDs.
4. **Zero Persistent PII:** Client storage (`localStorage`) is scrubbed of plain-text customer PII (phone numbers, full names, travel dates). Transient in-memory state is utilized for offline resilience.

---

## Documentation & Standards

For in-depth architectural specifications, entity-relationship diagrams, and API contracts, please review:
* **[SRS.md](file:///c:/Users/DELL/projectsNew/travel_site/SRS.md)** — Complete IEEE 830-compliant Software Requirements Specification.
* **[AGENTS.md](file:///c:/Users/DELL/projectsNew/travel_site/AGENTS.md)** — Engineering rules, design system tokens, and subagent guidelines.

---

## License
Distributed under the **MIT License**. See `LICENSE` for more information.
