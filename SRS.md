# Software Requirements Specification (SRS)
## WanderLuxe Expeditions — Modern Luxury Travel & Tourism Platform
**Document Version:** 2.0.0  
**Status:** Approved & Implemented  
**Date:** September 2026  
**Standards Compliance:** IEEE 830 / ISO/IEC/IEEE 29148  

---

### Table of Contents
1. [Introduction](#1-introduction)
   - 1.1 Purpose
   - 1.2 Scope of System
   - 1.3 Definitions, Acronyms, and Abbreviations
   - 1.4 Architectural Philosophy
2. [Overall Description](#2-overall-description)
   - 2.1 Product Perspective & Context
   - 2.2 System Architecture Diagram
   - 2.3 User Classes and Characteristics
   - 2.4 Operating Environment
   - 2.5 Design and Implementation Constraints
3. [System Features & Functional Requirements](#3-system-features--functional-requirements)
   - 3.1 Destination & Expedition Discovery
   - 3.2 Tour Catalog, Search & Faceted Filtering
   - 3.3 Multi-Step Reservation & Checkout Engine
   - 3.4 Interactive Custom Trip Planner
   - 3.5 Wishlist & Guest State Migration
   - 3.6 Reviews & Community Testimonials
   - 3.7 Travel Blog & Editorial Guides
   - 3.8 Authentication, Authorization & Session Management
   - 3.9 Traveler Dashboard & Account Management
   - 3.10 Concierge Inquiry & Contact Services
4. [External Interface Requirements](#4-external-interface-requirements)
   - 4.1 User Interfaces & Design System Tokens
   - 4.2 Hardware & Network Interfaces
   - 4.3 REST API Endpoints Specification
5. [Security, Compliance & Data Privacy](#5-security-compliance--data-privacy)
   - 5.1 Cookie-Based Authentication Model
   - 5.2 Protection Against OWASP Top 10
   - 5.3 Anti-Tampering Financial Integrity
   - 5.4 Client Storage Partitioning & PII Sanitization
6. [Data Model & Database Schema](#6-data-model--database-schema)
7. [Non-Functional Requirements](#7-non-functional-requirements)
   - 7.1 Performance & Latency
   - 7.2 Reliability & Fault Tolerance
   - 7.3 Accessibility & Internationalization
   - 7.4 Maintainability & Extensibility

---

## 1. Introduction

### 1.1 Purpose
This document specifies the official Software Requirements Specification (SRS) for **WanderLuxe Expeditions**, a full-stack, enterprise-grade travel and tourism web application. It serves as the definitive functional and architectural contract for engineers, product stakeholders, and QA teams.

### 1.2 Scope of System
WanderLuxe is an end-to-end luxury expedition discovery, booking, and itinerary management platform. The system facilitates:
* Browsing destinations, multi-day tours, eco-lodges, boutique hotels, and cultural experiences.
* Faceted search, real-time filtering, and sorting.
* A multi-step booking engine with cryptographic reservation identifiers and instant tax receipt voucher generation.
* An interactive day-by-day custom itinerary builder.
* User account management, booking cancellation workflows, profile personalization, and preference configuration.
* Robust cross-device synchronization bridging anonymous guest actions to authenticated profiles.

### 1.3 Definitions, Acronyms, and Abbreviations
* **SPA:** Single Page Application (React 18 + Vite).
* **JWT:** JSON Web Token (RFC 7519).
* **IDOR:** Insecure Direct Object References.
* **PII:** Personally Identifiable Information (passports, phone numbers, email addresses).
* **ORM:** Object-Relational Mapping (Prisma 5).
* **CORS:** Cross-Origin Resource Sharing.
* **XSS:** Cross-Site Scripting.

### 1.4 Architectural Philosophy
1. **Decoupled Architecture:** Strict separation between presentation and data access. UI components never query databases or mock data directly; all communication passes through typed domain services (`src/services/`).
2. **Dual-Mode Operational Resilience:** The platform operates natively connected to a PostgreSQL database via Express, while providing graceful, non-crashing in-memory fallbacks when running disconnected.
3. **Zero PII in Browser Storage:** Sensitive traveler information is never persisted in plaintext browser storage (`localStorage`).
4. **Strict Server-Side Truth:** Pricing, discounts, add-on costs, and user permissions are strictly validated and recalculated on the server.

---

## 2. Overall Description

### 2.1 Product Perspective & Context
WanderLuxe operates as a modern client-server architecture consisting of:
* **Frontend Client:** A responsive Vite-bundled React TypeScript SPA utilizing Tailwind CSS for styling and Zustand for reactive client state.
* **Backend API Server:** A Node.js and Express RESTful service enforcing authentication, input sanitization via Zod schemas, and business logic.
* **Database Layer:** PostgreSQL managed through Prisma ORM schema migrations and seeds.

### 2.2 System Architecture Diagram

```
+-------------------------------------------------------------------------+
|                         WanderLuxe Web Client                           |
|             (React 18 + Vite + TypeScript + Tailwind CSS)               |
+--------------------+---------------------+--------------------+---------+
                     |                     |                    |
             [HTTP Requests]       [Session State]       [Guest State]
          (credentials: include)      (Zustand)         (localStorage)
                     |                     |                    |
                     v                     v                    v
+--------------------+---------------------+--------------------+---------+
|                  Express 4 REST API Server (Node.js)                   |
|  - CORS & Cookie Parser Middleware                                      |
|  - JWT Authentication & RBAC (httpOnly secure cookie + Bearer)          |
|  - Zod Request Body Validation                                          |
|  - Server-Side Pricing Verification Engine                              |
+------------------------------------+------------------------------------+
                                     |
                             [Prisma Client]
                                     |
                                     v
+------------------------------------+------------------------------------+
|                    PostgreSQL Relational Database                       |
|   (Users, Destinations, Tours, Activities, Hotels, Blogs, Bookings)     |
+-------------------------------------------------------------------------+
```

### 2.3 User Classes and Characteristics
* **Anonymous Guest:** Browses destinations, reviews, and tours; builds guest wishlists; creates draft custom itineraries; completes checkout without pre-registration.
* **Registered Traveler:** Manages confirmed/cancelled reservations, downloads PDF/text receipts, synchronizes wishlists and itineraries across devices, edits personal profile.
* **Administrator:** Authorized to review system health, manage all catalog bookings, and audit platform activity.

### 2.4 Operating Environment
* **Web Browsers:** Modern evergreen browsers (Chrome 110+, Safari 16+, Firefox 110+, Edge 110+).
* **Client Runtime:** Node.js 18+ / 20+ for development and static CDN hosting for production distribution.
* **Server Runtime:** Node.js 18+ (ES modules) running on Linux or Windows Server.
* **Database:** PostgreSQL 14+ with connection pooling.

### 2.5 Design and Implementation Constraints
* All forms must validate inputs via **React Hook Form** paired with strict **Zod** schemas.
* Colors must adhere to the design system:
  * Primary: Deep Emerald (`#0F766E` / `teal-700`)
  * Secondary: Ocean Blue (`#0284C7` / `sky-600`)
  * Accent: Warm Amber (`#F59E0B` / `amber-500`)
  * Neutral Dark: Midnight Slate (`#0F172A`)
  * Background: Ice White (`#F8FAFC`)
* Interactive touch targets must meet WCAG standards ($\ge 44 \times 44\text{ px}$).

---

## 3. System Features & Functional Requirements

### 3.1 Destination & Expedition Discovery
* **FR-1.1:** System shall render featured destinations and tours on the Home landing page.
* **FR-1.2:** System shall provide dedicated destination pages displaying overview descriptions, photo galleries, seasonal travel advisories, top attractions, things to do, and curated FAQs.
* **FR-1.3:** Destination pages shall query and render child tours, boutique accommodations, and localized outdoor activities.

### 3.2 Tour Catalog, Search & Faceted Filtering
* **FR-2.1:** System shall provide a searchable catalog with real-time multi-criteria filtering:
  * Destination / Region
  * Category (e.g., Cultural, Wildlife Safari, Trekking, Coastal, Luxury Wellness)
  * Price Range ($0 to $10,000)
  * Duration (1–3 Days, 4–7 Days, 8–14 Days, 15+ Days)
  * Difficulty Level (Easy, Moderate, Challenging)
* **FR-2.2:** System shall support sorting by `featured`, `price-low`, `price-high`, `rating`, and `duration`.
* **FR-2.3:** Tour detail views shall display daily itinerary breakdowns, inclusions/exclusions, available departure dates, lead guides, customer reviews, and verified add-on options.

### 3.3 Multi-Step Reservation & Checkout Engine
* **FR-3.1:** System shall guide travelers through a 4-step booking workflow:
  1. *Step 1: Departure Date & Party Size:* Date picker and guest counters (Adults: $\ge 1$; Children: $\ge 0$ with 30% discounted fare).
  2. *Step 2: Lead Traveler Details:* Validated first name, last name, email, phone number, nationality, and optional dietary/special requirements.
  3. *Step 3: Curated Add-ons:* Optional selection of airport transfers, private photographic guides, carbon offsets, and luxury wellness packages.
  4. *Step 4: Payment Authorization:* 256-bit SSL simulated card payment gateway validating card number, MM/YY expiry, and CVC.
* **FR-3.2:** System shall generate a non-enumerable, high-entropy booking reference (format: `WL-YYYY-XXXXXXXX`).
* **FR-3.3:** Confirmation screen (`/booking/success`) shall display complete financial and itinerary summaries, and enable one-click downloading of official text/PDF vouchers.
* **FR-3.4:** System shall support direct URL recovery via query parameter (`/booking/success?ref=...`), ensuring page reloads never display empty states.

### 3.4 Interactive Custom Trip Planner
* **FR-4.1:** System shall provide a day-by-day expedition planner allowing travelers to assemble custom multi-day journeys.
* **FR-4.2:** Users shall be able to add days, edit day descriptions, add specific activities with designated timeslots, and reorder itinerary elements.
* **FR-4.3:** Changes shall persist to the database for authenticated users and into local storage drafts for anonymous guests.

### 3.5 Wishlist & Guest State Migration
* **FR-5.1:** Users and guests shall be able to toggle bookmarks for tours, destinations, hotels, and activities from any card or detail page.
* **FR-5.2:** When an anonymous guest registers or signs in, the system shall execute an automatic state migration:
  * Merge all guest-saved items into the authenticated user's database record.
  * Synchronize custom trip planner drafts into the user's trip collection.
  * Clear guest-specific browser storage keys.

### 3.6 Reviews & Community Testimonials
* **FR-6.1:** System shall display verified traveler reviews including star ratings (1–5), traveler country, date, and testimonial feedback.
* **FR-6.2:** Authenticated users shall be able to submit reviews via validated forms. The server shall enforce non-forgeable author metadata bound to the authenticated JWT session.

### 3.7 Travel Blog & Editorial Guides
* **FR-7.1:** System shall provide editorial travel guides categorized by theme (Destinations, Wildlife, Culture, Photography, Travel Tips).
* **FR-7.2:** Individual blog pages shall render author attribution, publication date, reading time estimates, table of contents, and related tours.

### 3.8 Authentication, Authorization & Session Management
* **FR-8.1:** System shall support user registration, login, logout, and password recovery.
* **FR-8.2:** Upon successful authentication, the backend shall dispatch an `httpOnly`, `SameSite=Lax/Strict`, `Secure` (production) cookie containing the signed session JWT.
* **FR-8.3:** Client shall initialize session state on startup by requesting `/api/auth/me` with `credentials: include`.
* **FR-8.4:** Role-Based Access Control (RBAC) shall distinguish standard `user` accounts from `admin` accounts.
* **FR-8.5:** Password reset requests shall return uniform, enumeration-safe confirmation messages.

### 3.9 Traveler Dashboard & Account Management
* **FR-9.1:** Dashboard Overview shall display key statistics (total journeys, confirmed reservations, saved wishlists, custom itinerary status).
* **FR-9.2:** Bookings tab shall list all past and upcoming reservations with real-time cancellation capability for confirmed trips.
* **FR-9.3:** Profile tab shall allow updating name, phone number, country, bio, and avatar.
* **FR-9.4:** Settings tab shall allow configuring display currency and email notification dispatches.

### 3.10 Concierge Inquiry & Contact Services
* **FR-10.1:** Contact page shall provide an inquiry form validated with Zod, pre-filling subjects when navigating from specific hotel or activity listings.
* **FR-10.2:** Inquiry submissions shall provide immediate user feedback via toast notifications without persisting sensitive customer PII to browser disk.

---

## 4. External Interface Requirements

### 4.1 User Interfaces & Design System Tokens
The platform follows a responsive mobile-first design system:
* **Typography:** Modern sans-serif body text paired with elegant serif/display headings for luxury travel branding.
* **Color Palette:**
  * Background: `#F8FAFC` (Slate-50)
  * Surface: `#FFFFFF`
  * Text Primary: `#0F172A` (Slate-900)
  * Text Secondary: `#475569` (Slate-600)
  * Primary Brand: `#0F766E` (Deep Emerald)
  * Primary Hover: `#115E59`
  * Secondary Brand: `#0284C7` (Ocean Blue)
  * Accent: `#F59E0B` (Warm Amber)
  * Destructive: `#E11D48` (Rose-600)

### 4.2 Hardware & Network Interfaces
* **Protocols:** HTTPS (port 443) in production; HTTP (port 5000/5173) in development.
* **Data Transport:** JSON payloads with `Content-Type: application/json`.
* **CORS Credentials:** Explicit origin whitelisting (`http://localhost:5173`, `http://localhost:3000`) with `credentials: true`.

### 4.3 REST API Endpoints Specification

| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | None | Create traveler account & set cookie |
| `POST` | `/api/auth/login` | None | Verify credentials & set cookie |
| `POST` | `/api/auth/logout` | None | Clear session cookie |
| `GET` | `/api/auth/me` | Required | Retrieve current session profile |
| `PUT` | `/api/auth/profile` | Required | Update personal profile details |
| `POST` | `/api/auth/forgot-password` | None | Dispatch enumeration-safe recovery |
| `GET` | `/api/destinations` | None | List destinations with tour counts |
| `GET` | `/api/destinations/:slug` | None | Destination detail with child relations |
| `GET` | `/api/tours` | None | Filtered, sorted tour package catalog |
| `GET` | `/api/tours/:idOrSlug` | None | Comprehensive tour dossier |
| `GET` | `/api/activities` | None | Discoverable regional activities |
| `GET` | `/api/hotels` | None | Accommodations & luxury resorts |
| `GET` | `/api/blogs` | None | Editorial articles & travel guides |
| `GET` | `/api/reviews` | None | Testimonials with average metrics |
| `POST` | `/api/reviews` | Required | Submit verified trip feedback |
| `GET` | `/api/bookings/my-bookings`| Required | List authenticated user reservations |
| `GET` | `/api/bookings/:id` | Conditional | Retrieve booking (owner, admin, or guest email) |
| `POST` | `/api/bookings` | Optional | Create verified reservation |
| `PATCH`| `/api/bookings/:id/cancel`| Required | Cancel existing confirmed booking |
| `GET` | `/api/wishlist` | Required | Fetch user wishlist items |
| `POST` | `/api/wishlist/toggle` | Required | Add/remove tour from user wishlist |
| `GET` | `/api/trips` | Required | Fetch custom multi-day trip plans |
| `POST` | `/api/trips` | Required | Save or update custom trip plan |
| `GET` | `/api/health` | None | Operational heartbeat & DB status |

---

## 5. Security, Compliance & Data Privacy

### 5.1 Cookie-Based Authentication Model
* Session tokens are signed using HMAC-SHA256 (`jsonwebtoken`) with a minimum 256-bit server secret.
* Cookies are configured with:
  * `httpOnly: true`: Blocks client-side JavaScript from reading the token, preventing token theft via XSS.
  * `sameSite: "lax"` (or `"strict"` in production): Mitigates Cross-Site Request Forgery (CSRF).
  * `secure: true` in production environments: Guarantees transmission strictly over encrypted TLS connections.
  * `maxAge: 7 days`: Automatically terminates stale sessions.

### 5.2 Protection Against OWASP Top 10
* **A01 Broken Access Control:** All user-scoped endpoints (`/bookings/my-bookings`, `/bookings/:id/cancel`, `/wishlist`, `/trips`) enforce ownership verification (`userId === req.user.id`).
* **A02 Cryptographic Failures:** Passwords hashed with `bcryptjs` using a minimum salt work factor of 10.
* **A03 Injection:** All database operations execute through Prisma ORM using parameterized SQL queries, immunizing against SQL injection.
* **A04 Insecure Design / Financial Tampering:** Base fares, guest multipliers, and add-on rates are calculated directly against database records on the server; client-provided total amounts are rejected.
* **A07 Identification and Authentication Failures:** User enumeration prevention implemented on password reset; booking lookups require cryptographic reference keys or matching guest emails.

### 5.3 Anti-Tampering Financial Integrity
The booking creation algorithm executes the following security invariant:
$$\text{Total Price} = (\text{Tour Price} \times \text{Adults}) + (\text{Tour Price} \times 0.70 \times \text{Children}) + \sum_{i \in \text{Verified AddOns}} \text{AddOn Price}_i$$
Any discrepancy between client calculations and server-verified rates defaults to the authoritative server valuation.

### 5.4 Client Storage Partitioning & PII Sanitization
* **Scrubbed Keys:** Legacy plain-text keys (`wanderluxe_auth_token`, `wanderluxe_user_bookings`, `wanderluxe_inquiries`) are purged from browser storage upon application boot.
* **Guest Keys:** Unauthenticated data is scoped to temporary keys (`wanderluxe_wishlist_guest`, `wanderluxe_trip_plan_guest`), and purged upon account registration or sign-in.
* **Settings Only:** Only non-sensitive visual preferences (display currency, notification toggles) persist in `wanderluxe_user_settings`.

---

## 6. Data Model & Database Schema

The entity-relationship model implemented in PostgreSQL via Prisma:

```mermaid
erDiagram
    USER ||--o{ BOOKING : places
    USER ||--o{ WISHLIST_ITEM : saves
    USER ||--o{ TRIP_PLAN : creates
    DESTINATION ||--o{ TOUR : contains
    DESTINATION ||--o{ ACTIVITY : hosts
    DESTINATION ||--o{ HOTEL : features
    TOUR ||--o{ BOOKING : reserved_in
    TOUR ||--o{ REVIEW : receives
    TOUR ||--o{ WISHLIST_ITEM : bookmarked_in

    USER {
        string id PK
        string name
        string email UK
        string password
        string role
        string phone
        string country
        string avatar
        datetime joinedDate
    }

    DESTINATION {
        string id PK
        string name
        string slug UK
        string country
        string region
        float rating
        int tourCount
        float startingPrice
    }

    TOUR {
        string id PK
        string title
        string slug UK
        string destinationId FK
        float price
        int durationDays
        float rating
        json availableDates
        json addOns
        json itinerary
    }

    BOOKING {
        string id PK
        string bookingNumber UK
        string userId FK
        string tourId FK
        string travelDate
        int adults
        int children
        string status
        float basePrice
        json addOns
        float totalAmount
        json travellerDetails
    }

    TRIP_PLAN {
        string id PK
        string userId FK
        string title
        string destination
        string startDate
        string endDate
        json days
    }
```

---

## 7. Non-Functional Requirements

### 7.1 Performance & Latency
* **Initial Page Load:** First Contentful Paint (FCP) $\le 1.2\text{ seconds}$ on 4G networks.
* **Time to Interactive (TTI):** $\le 2.0\text{ seconds}$.
* **API Response Time:** 95th percentile latency $\le 120\text{ ms}$ for catalog and discovery queries.

### 7.2 Reliability & Fault Tolerance
* **Dual-Mode Graceful Degradation:** When the Express backend is offline, the client seamlessly serves catalog listings, runs the booking wizard with in-memory persistence, and provides explanatory notifications rather than throwing fatal runtime exceptions.
* **Defensive Rendering:** All UI components implement nullish coalescing to prevent blank-screen rendering crashes.

### 7.3 Accessibility & Internationalization
* **Standards:** Full adherence to WCAG 2.1 Level AA.
* **Screen Reader Compatibility:** Semantic tags (`<main>`, `<nav>`, `<header>`, `<article>`), ARIA labels on all icon-only buttons, and explicit form input labels.
* **Keyboard Navigation:** Logical tab indices and visible focus indicators across all interactive elements.

### 7.4 Maintainability & Extensibility
* **Strict Type Safety:** Zero TypeScript errors allowed under strict compilation (`"strict": true`).
* **Modular Codebase:** Organized into feature-aligned folders:
  * `src/components/`: Reusable common atoms, layout wrappers, and travel-domain components.
  * `src/pages/`: Routed page views.
  * `src/services/`: Abstracted domain API service layer.
  * `src/stores/`: Zustand reactive state containers.
  * `src/utils/`: Formatting, SEO, and receipt generator utilities.
  * `server/src/routes/`: Modularized Express route handlers.
  * `server/src/middleware/`: Authentication and security filters.
