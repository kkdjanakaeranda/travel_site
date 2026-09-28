import { Booking, TourAddOn, TravellerDetails } from "../types";
import { apiClient } from "./apiClient";

const STORAGE_KEY = "wanderluxe_user_bookings";

// Scrub any legacy plain-text booking PII from browser localStorage
try {
  localStorage.removeItem(STORAGE_KEY);
} catch {
  // Storage unavailable
}

// In-memory transient fallback (never persists PII to local disk)
let inMemoryBookings: Booking[] = [];

function normalizeBooking(b: any): Booking {
  if (!b) return b;
  return {
    ...b,
    travellers: b.travellers || {
      adults: Number(b.adults) || 1,
      children: Number(b.children) || 0,
    },
  };
}

function getStoredBookings(): Booking[] {
  return inMemoryBookings;
}

function saveBookings(bookings: Booking[]) {
  inMemoryBookings = bookings;
}

export interface CreateBookingPayload {
  userId: string;
  tourId: string;
  tourTitle: string;
  tourImage: string;
  location: string;
  duration: string;
  travelDate: string;
  travellers: { adults: number; children: number };
  basePrice: number;
  addOns: TourAddOn[];
  totalAmount: number;
  currency: string;
  travellerDetails: TravellerDetails;
}

export const bookingService = {
  async createBooking(payload: CreateBookingPayload): Promise<Booking> {
    try {
      const created = await apiClient.post<Booking>("/bookings", payload);
      const normalized = normalizeBooking(created);
      const current = getStoredBookings();
      saveBookings([normalized, ...current]);
      return normalized;
    } catch {
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const newBooking: Booking = {
        ...payload,
        id: "bkg-" + Date.now(),
        bookingNumber: "WL-2026-" + randomSuffix,
        bookingDate: new Date().toISOString().split("T")[0],
        status: "Confirmed",
      };

      const current = getStoredBookings();
      const updated = [newBooking, ...current];
      saveBookings(updated);
      return newBooking;
    }
  },

  async getUserBookings(userId?: string, isAdmin?: boolean): Promise<Booking[]> {
    if (!userId) return [];
    try {
      const bookings = await apiClient.get<Booking[]>("/bookings/my-bookings");
      if (Array.isArray(bookings)) {
        const normalized = bookings.map(normalizeBooking);
        if (isAdmin) {
          return normalized;
        }
        return normalized.filter((b) => b.userId === userId || !b.userId);
      }
      return [];
    } catch {
      const all = getStoredBookings();
      if (isAdmin) return all;
      return all.filter((b) => b.userId === userId);
    }
  },

  async getBookingById(id: string, guestEmail?: string): Promise<Booking | null> {
    try {
      const endpoint = guestEmail
        ? `/bookings/${id}?email=${encodeURIComponent(guestEmail)}`
        : `/bookings/${id}`;
      const found = await apiClient.get<Booking>(endpoint);
      return normalizeBooking(found);
    } catch {
      const all = getStoredBookings();
      const match = all.find((b) => b.id === id || b.bookingNumber === id) || null;
      return normalizeBooking(match);
    }
  },

  async cancelBooking(bookingId: string): Promise<Booking> {
    try {
      const updated = await apiClient.patch<Booking>(`/bookings/${bookingId}/cancel`);
      const normalized = normalizeBooking(updated);
      const all = getStoredBookings();
      const idx = all.findIndex((b) => b.id === bookingId);
      if (idx !== -1) {
        all[idx].status = "Cancelled";
        saveBookings(all);
      }
      return normalized;
    } catch {
      const all = getStoredBookings();
      const target = all.find((b) => b.id === bookingId);
      if (!target) throw new Error("Booking not found");
      target.status = "Cancelled";
      saveBookings(all);
      return target;
    }
  },
};
