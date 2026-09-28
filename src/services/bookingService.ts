import { Booking, TourAddOn, TravellerDetails } from "../types";
import { apiClient } from "./apiClient";

const STORAGE_KEY = "wanderluxe_user_bookings";

const defaultBookings: Booking[] = [
  {
    id: "bkg-101",
    bookingNumber: "WL-2026-8841",
    userId: "user-1",
    tourId: "tour-1",
    tourTitle: "7-Day Sri Lanka Grand Adventure",
    tourImage: "https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=800&q=80",
    location: "Sigiriya, Kandy, Ella, Yala & Galle",
    duration: "7 Days / 6 Nights",
    travelDate: "2026-11-20",
    bookingDate: "2026-09-15",
    travellers: { adults: 2, children: 0 },
    status: "Confirmed",
    basePrice: 899,
    addOns: [
      { id: "addon-1", name: "Sunrise Hot Air Ballooning in Sigiriya", price: 210, description: "Float serenely above ancient jungle citadels at sunrise." },
    ],
    totalAmount: 2008,
    currency: "$",
    travellerDetails: {
      firstName: "Alexander",
      lastName: "Wright",
      email: "alexander@example.com",
      phone: "+1 (555) 234-5678",
      country: "United States",
      specialRequests: "Vegetarian meals preferred for one guest.",
    },
  },
  {
    id: "bkg-102",
    bookingNumber: "WL-2026-7219",
    userId: "user-1",
    tourId: "tour-2",
    tourTitle: "Ella Mountain Escape & Tea Trails",
    tourImage: "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=800&q=80",
    location: "Kandy, Nuwara Eliya & Ella",
    duration: "4 Days / 3 Nights",
    travelDate: "2026-07-10",
    bookingDate: "2026-05-12",
    travellers: { adults: 1, children: 0 },
    status: "Completed",
    basePrice: 460,
    addOns: [],
    totalAmount: 460,
    currency: "$",
    travellerDetails: {
      firstName: "Alexander",
      lastName: "Wright",
      email: "alexander@example.com",
      phone: "+1 (555) 234-5678",
      country: "United States",
    },
  },
];

function getStoredBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultBookings));
      return defaultBookings;
    }
    return JSON.parse(raw);
  } catch {
    return defaultBookings;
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
      if (bookings && bookings.length > 0) return bookings.filter((b) => b.userId === userId);
      return getStoredBookings().filter((b) => b.userId === userId);
    } catch {
      const all = getStoredBookings();
      return all.filter((b) => b.userId === userId);
    }
  },

  async getBookingById(id: string): Promise<Booking | null> {
    try {
      return await apiClient.get<Booking>(`/bookings/${id}`);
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
