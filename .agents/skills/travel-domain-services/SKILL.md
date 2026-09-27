---
name: travel-domain-services
description: Architectural standard and runbook for travel domain services, mock data generation, state management, and backend migration.
---

# Travel Domain Services & State Management Architecture

## Core Objectives
1. **Decoupled Architecture**: UI components never consume raw mock data directly; they consume async Service layers (`services/tourService.ts`, `services/bookingService.ts`, `services/authService.ts`, `services/destinationService.ts`, `services/hotelService.ts`, `services/activityService.ts`, `services/blogService.ts`).
2. **Realistic Travel Data**: Rich, verified travel datasets containing realistic pricing, durations, GPS coordinates, high-resolution imagery, day-by-day itineraries, inclusions/exclusions, and genuine reviews (featuring Sri Lanka and top global destinations).
3. **Filtering & Sorting Engine**: Comprehensive client-side multi-attribute query engine (price range, duration, category, rating, difficulty, countries/regions).
4. **Backend Ready**: Services return `Promise<T>`, include simulated network latencies (150-300ms) with cancellation support, error simulation flags, and clean interfaces ready for Supabase or REST API adapters.

## Local Persistence Stores
- **Wishlist**: `travel_wishlist` (synced with Zustand + localStorage)
- **Auth Session**: `travel_auth_user` (mock JWT token + user profile)
- **Bookings**: `travel_user_bookings` (persisted booking records)
- **Trip Planner**: `travel_custom_itineraries` (day-by-day user planned trips)
