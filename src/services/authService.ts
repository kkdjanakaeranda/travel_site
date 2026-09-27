import { User } from "../types";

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
      name: email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) || "Traveler",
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
