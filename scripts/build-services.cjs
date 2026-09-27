const fs = require("fs");
const path = require("path");

// 1. tourService.ts
const tourServiceCode = `import { toursData } from "../data/tours";
import { Tour, TourCategory, TourDifficulty } from "../types";

export interface TourFilters {
  destination?: string;
  minPrice?: number;
  maxPrice?: number;
  duration?: string;
  category?: TourCategory | "All";
  difficulty?: TourDifficulty | "All";
  minRating?: number;
  searchQuery?: string;
}

export type TourSortOption = "recommended" | "price-asc" | "price-desc" | "rating" | "duration";

export const tourService = {
  async getTours(filters?: TourFilters, sort?: TourSortOption): Promise<Tour[]> {
    await new Promise((res) => setTimeout(res, 120)); // simulated latency
    let results = [...toursData];

    if (filters) {
      if (filters.destination && filters.destination !== "All") {
        const destLower = filters.destination.toLowerCase();
        results = results.filter(
          (t) =>
            t.destinationName.toLowerCase().includes(destLower) ||
            t.country.toLowerCase().includes(destLower) ||
            t.location.toLowerCase().includes(destLower)
        );
      }
      if (filters.category && filters.category !== "All") {
        results = results.filter((t) => t.category === filters.category);
      }
      if (filters.difficulty && filters.difficulty !== "All") {
        results = results.filter((t) => t.difficulty === filters.difficulty);
      }
      if (filters.minPrice !== undefined) {
        results = results.filter((t) => t.price >= filters.minPrice!);
      }
      if (filters.maxPrice !== undefined) {
        results = results.filter((t) => t.price <= filters.maxPrice!);
      }
      if (filters.minRating !== undefined) {
        results = results.filter((t) => t.rating >= filters.minRating!);
      }
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        results = results.filter(
          (t) =>
            t.title.toLowerCase().includes(query) ||
            t.shortDescription.toLowerCase().includes(query) ||
            t.location.toLowerCase().includes(query)
        );
      }
    }

    if (sort) {
      switch (sort) {
        case "price-asc":
          results.sort((a, b) => a.price - b.price);
          break;
        case "price-desc":
          results.sort((a, b) => b.price - a.price);
          break;
        case "rating":
          results.sort((a, b) => b.rating - a.rating);
          break;
        case "duration":
          results.sort((a, b) => b.durationDays - a.durationDays);
          break;
        case "recommended":
        default:
          results.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating - a.rating);
          break;
      }
    }

    return results;
  },

  async getTourBySlug(slug: string): Promise<Tour | null> {
    await new Promise((res) => setTimeout(res, 100));
    const tour = toursData.find((t) => t.slug === slug);
    return tour || null;
  },

  async getTourById(id: string): Promise<Tour | null> {
    await new Promise((res) => setTimeout(res, 80));
    const tour = toursData.find((t) => t.id === id);
    return tour || null;
  },

  async getFeaturedTours(): Promise<Tour[]> {
    await new Promise((res) => setTimeout(res, 100));
    return toursData.filter((t) => t.featured).slice(0, 6);
  },

  async getRelatedTours(destinationId: string, currentTourId: string): Promise<Tour[]> {
    await new Promise((res) => setTimeout(res, 100));
    const related = toursData.filter(
      (t) => (t.destinationId === destinationId || t.country === "Sri Lanka") && t.id !== currentTourId
    );
    return related.slice(0, 3);
  },
};
`;

// 2. destinationService.ts
const destinationServiceCode = `import { destinationsData } from "../data/destinations";
import { Destination } from "../types";

export interface DestinationFilters {
  country?: string;
  region?: string;
  travelType?: string;
  searchQuery?: string;
}

export const destinationService = {
  async getDestinations(filters?: DestinationFilters): Promise<Destination[]> {
    await new Promise((res) => setTimeout(res, 100));
    let results = [...destinationsData];

    if (filters) {
      if (filters.country && filters.country !== "All") {
        results = results.filter((d) => d.country.toLowerCase() === filters.country!.toLowerCase());
      }
      if (filters.travelType && filters.travelType !== "All") {
        results = results.filter((d) =>
          d.travelType.some((t) => t.toLowerCase() === filters.travelType!.toLowerCase())
        );
      }
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        results = results.filter(
          (d) =>
            d.name.toLowerCase().includes(q) ||
            d.country.toLowerCase().includes(q) ||
            d.description.toLowerCase().includes(q)
        );
      }
    }

    return results;
  },

  async getDestinationBySlug(slug: string): Promise<Destination | null> {
    await new Promise((res) => setTimeout(res, 90));
    return destinationsData.find((d) => d.slug === slug) || null;
  },

  async getFeaturedDestinations(): Promise<Destination[]> {
    await new Promise((res) => setTimeout(res, 80));
    return destinationsData.filter((d) => d.featured).slice(0, 8);
  },
};
`;

// 3. activityService.ts
const activityServiceCode = `import { activitiesData } from "../data/activities";
import { Activity, ActivityCategory } from "../types";

export const activityService = {
  async getActivities(category?: ActivityCategory | "All", searchQuery?: string): Promise<Activity[]> {
    await new Promise((res) => setTimeout(res, 100));
    let results = [...activitiesData];

    if (category && category !== "All") {
      results = results.filter((a) => a.category === category);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (a) => a.name.toLowerCase().includes(q) || a.location.toLowerCase().includes(q)
      );
    }
    return results;
  },

  async getActivityBySlug(slug: string): Promise<Activity | null> {
    await new Promise((res) => setTimeout(res, 80));
    return activitiesData.find((a) => a.slug === slug) || null;
  },
};
`;

// 4. hotelService.ts
const hotelServiceCode = `import { hotelsData } from "../data/hotels";
import { Hotel } from "../types";

export interface HotelFilters {
  destination?: string;
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
}

export const hotelService = {
  async getHotels(filters?: HotelFilters): Promise<Hotel[]> {
    await new Promise((res) => setTimeout(res, 100));
    let results = [...hotelsData];

    if (filters) {
      if (filters.destination && filters.destination !== "All") {
        const dest = filters.destination.toLowerCase();
        results = results.filter(
          (h) => h.destinationName.toLowerCase().includes(dest) || h.location.toLowerCase().includes(dest)
        );
      }
      if (filters.type && filters.type !== "All") {
        results = results.filter((h) => h.type === filters.type);
      }
      if (filters.minPrice !== undefined) {
        results = results.filter((h) => h.pricePerNight >= filters.minPrice!);
      }
      if (filters.maxPrice !== undefined) {
        results = results.filter((h) => h.pricePerNight <= filters.maxPrice!);
      }
      if (filters.minRating !== undefined) {
        results = results.filter((h) => h.rating >= filters.minRating!);
      }
    }
    return results;
  },

  async getHotelBySlug(slug: string): Promise<Hotel | null> {
    await new Promise((res) => setTimeout(res, 80));
    return hotelsData.find((h) => h.slug === slug) || null;
  },
};
`;

// 5. blogService.ts
const blogServiceCode = `import { blogsData } from "../data/blogs";
import { Blog, BlogCategory } from "../types";

export const blogService = {
  async getBlogs(category?: BlogCategory | "All", searchQuery?: string): Promise<Blog[]> {
    await new Promise((res) => setTimeout(res, 100));
    let results = [...blogsData];

    if (category && category !== "All") {
      results = results.filter((b) => b.category === category);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.excerpt.toLowerCase().includes(q) ||
          b.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return results;
  },

  async getBlogBySlug(slug: string): Promise<Blog | null> {
    await new Promise((res) => setTimeout(res, 80));
    return blogsData.find((b) => b.slug === slug) || null;
  },

  async getRecentBlogs(limit: number = 3): Promise<Blog[]> {
    await new Promise((res) => setTimeout(res, 80));
    return blogsData.slice(0, limit);
  },
};
`;

// 6. reviewService.ts
const reviewServiceCode = `import { reviewsData } from "../data/reviews";
import { Review } from "../types";

export const reviewService = {
  async getReviews(limit?: number): Promise<Review[]> {
    await new Promise((res) => setTimeout(res, 80));
    return limit ? reviewsData.slice(0, limit) : reviewsData;
  },
};
`;

// 7. bookingService.ts
const bookingServiceCode = `import { Booking, TourAddOn, TravellerDetails } from "../types";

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
    await new Promise((res) => setTimeout(res, 400));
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
  },

  async getUserBookings(userId: string): Promise<Booking[]> {
    await new Promise((res) => setTimeout(res, 150));
    const all = getStoredBookings();
    return all.filter((b) => b.userId === userId || !b.userId || userId === "user-1");
  },

  async getBookingById(id: string): Promise<Booking | null> {
    await new Promise((res) => setTimeout(res, 100));
    const all = getStoredBookings();
    return all.find((b) => b.id === id || b.bookingNumber === id) || null;
  },

  async cancelBooking(bookingId: string): Promise<Booking> {
    await new Promise((res) => setTimeout(res, 200));
    const all = getStoredBookings();
    const target = all.find((b) => b.id === bookingId);
    if (!target) throw new Error("Booking not found");
    target.status = "Cancelled";
    saveBookings(all);
    return target;
  },
};
`;

// 8. authService.ts
const authServiceCode = `import { User } from "../types";

const AUTH_USER_KEY = "wanderluxe_auth_user";
const AUTH_TOKEN_KEY = "wanderluxe_auth_token";

const mockDemoUser: User = {
  id: "user-1",
  name: "Alexander Wright",
  email: "alexander@example.com",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
  phone: "+1 (555) 234-5678",
  country: "United States",
  bio: "Passionate photographer, wildlife seeker, and avid explorer of coastal and mountain realms.",
  role: "user",
  joinedDate: "January 2025",
};

export const authService = {
  async login(email: string, _password: string): Promise<{ user: User; token: string }> {
    await new Promise((res) => setTimeout(res, 350));
    const user: User = {
      ...mockDemoUser,
      email,
      name: email.split("@")[0].replace(/[._]/g, " ").replace(/\\b\\w/g, (c) => c.toUpperCase()) || "Traveler",
    };
    const token = "mock-jwt-token-" + Date.now();
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    return { user, token };
  },

  async register(name: string, email: string, _password: string): Promise<{ user: User; token: string }> {
    await new Promise((res) => setTimeout(res, 400));
    const user: User = {
      id: "user-" + Date.now(),
      name,
      email,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
      country: "Global Explorer",
      role: "user",
      joinedDate: "September 2026",
    };
    const token = "mock-jwt-token-" + Date.now();
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    return { user, token };
  },

  async getCurrentUser(): Promise<User | null> {
    try {
      const raw = localStorage.getItem(AUTH_USER_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  async updateProfile(userId: string, data: Partial<User>): Promise<User> {
    await new Promise((res) => setTimeout(res, 200));
    const current = (await this.getCurrentUser()) || mockDemoUser;
    const updated = { ...current, ...data };
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updated));
    return updated;
  },

  async logout(): Promise<void> {
    localStorage.removeItem(AUTH_USER_KEY);
    localStorage.removeItem(AUTH_TOKEN_KEY);
  },
};
`;

// 9. searchService.ts
const searchServiceCode = `import { toursData } from "../data/tours";
import { destinationsData } from "../data/destinations";
import { activitiesData } from "../data/activities";
import { hotelsData } from "../data/hotels";
import { blogsData } from "../data/blogs";
import { Activity, Blog, Destination, Hotel, Tour } from "../types";

export interface GlobalSearchResults {
  tours: Tour[];
  destinations: Destination[];
  activities: Activity[];
  hotels: Hotel[];
  blogs: Blog[];
  totalMatches: number;
}

export const searchService = {
  async search(query: string): Promise<GlobalSearchResults> {
    await new Promise((res) => setTimeout(res, 120));
    const q = query.trim().toLowerCase();
    if (!q) {
      return { tours: [], destinations: [], activities: [], hotels: [], blogs: [], totalMatches: 0 };
    }

    const tours = toursData
      .filter((t) => t.title.toLowerCase().includes(q) || t.location.toLowerCase().includes(q))
      .slice(0, 4);

    const destinations = destinationsData
      .filter((d) => d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q))
      .slice(0, 4);

    const activities = activitiesData
      .filter((a) => a.name.toLowerCase().includes(q) || a.location.toLowerCase().includes(q))
      .slice(0, 4);

    const hotels = hotelsData
      .filter((h) => h.name.toLowerCase().includes(q) || h.location.toLowerCase().includes(q))
      .slice(0, 4);

    const blogs = blogsData
      .filter((b) => b.title.toLowerCase().includes(q) || b.excerpt.toLowerCase().includes(q))
      .slice(0, 4);

    const totalMatches = tours.length + destinations.length + activities.length + hotels.length + blogs.length;

    return { tours, destinations, activities, hotels, blogs, totalMatches };
  },
};
`;

fs.writeFileSync(path.resolve(__dirname, "../src/services/tourService.ts"), tourServiceCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/services/destinationService.ts"), destinationServiceCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/services/activityService.ts"), activityServiceCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/services/hotelService.ts"), hotelServiceCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/services/blogService.ts"), blogServiceCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/services/reviewService.ts"), reviewServiceCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/services/bookingService.ts"), bookingServiceCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/services/authService.ts"), authServiceCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/services/searchService.ts"), searchServiceCode, "utf8");

console.log("All services generated successfully in src/services/!");
