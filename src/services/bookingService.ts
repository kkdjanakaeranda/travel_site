import { Booking, TourAddOn, TravellerDetails } from "../types";
import { apiClient } from "./apiClient";

const STORAGE_KEY = "wanderluxe_user_bookings";

function getStoredBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Scrub any legacy hardcoded demo bookings from local memory
    const cleaned = parsed.filter(
      (b: Booking) => b.id !== "bkg-101" && b.id !== "bkg-102" && b.userId !== "user-1"
    );
    if (cleaned.length !== parsed.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
    }
    return cleaned;
  } catch {
    return [];
  }
}

function saveBookings(bookings: Booking[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch (err) {
    console.error("Failed to save bookings", err);
  }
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
