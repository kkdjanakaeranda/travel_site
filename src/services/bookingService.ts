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
      // Also cache in localStorage for instant offline access
      const current = getStoredBookings();
      saveBookings([created, ...current]);
      return created;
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

  async getUserBookings(userId?: string): Promise<Booking[]> {
    if (!userId) return [];
    try {
      const bookings = await apiClient.get<Booking[]>("/bookings/my-bookings");
      if (Array.isArray(bookings)) {
        return bookings.filter((b) => b.userId === userId || !b.userId);
      }
      return [];
    } catch {
      const all = getStoredBookings();
      return all.filter((b) => b.userId === userId);
    }
  },

  async getBookingById(id: string, guestEmail?: string): Promise<Booking | null> {
    try {
      const endpoint = guestEmail
        ? `/bookings/${id}?email=${encodeURIComponent(guestEmail)}`
        : `/bookings/${id}`;
      return await apiClient.get<Booking>(endpoint);
    } catch {
      const all = getStoredBookings();
      return all.find((b) => b.id === id || b.bookingNumber === id) || null;
    }
  },

  async cancelBooking(bookingId: string): Promise<Booking> {
    try {
      const updated = await apiClient.patch<Booking>(`/bookings/${bookingId}/cancel`);
      const all = getStoredBookings();
      const idx = all.findIndex((b) => b.id === bookingId);
      if (idx !== -1) {
        all[idx].status = "Cancelled";
        saveBookings(all);
      }
      return updated;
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
