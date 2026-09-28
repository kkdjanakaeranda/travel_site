import { User } from "../types";
import { apiClient } from "./apiClient";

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
  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    try {
      const res = await apiClient.post<{ user: User; token: string }>("/auth/login", {
        email,
        password,
      });
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(res.user));
      localStorage.setItem(AUTH_TOKEN_KEY, res.token);
      return res;
    } catch {
      // Local fallback
      const user: User = {
        ...mockDemoUser,
        email,
        name: email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) || "Traveler",
      };
      const token = "mock-jwt-token-" + Date.now();
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
      localStorage.setItem(AUTH_TOKEN_KEY, token);
      return { user, token };
    }
  },

  async register(name: string, email: string, password: string): Promise<{ user: User; token: string }> {
    try {
      const res = await apiClient.post<{ user: User; token: string }>("/auth/register", {
        name,
        email,
        password,
      });
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(res.user));
      localStorage.setItem(AUTH_TOKEN_KEY, res.token);
      return res;
    } catch {
      // Local fallback
      const user: User = {
        id: "user-" + Date.now(),
        name,
        email,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
        country: "Global Explorer",
        role: "user",
        joinedDate: "September 2026",
      };
      const token = "mock-jwt-token-" + Date.now();
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
      localStorage.setItem(AUTH_TOKEN_KEY, token);
      return { user, token };
    }
  },

  async getCurrentUser(): Promise<User | null> {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (token && !token.startsWith("mock-jwt-token-")) {
      try {
        const user = await apiClient.get<User>("/auth/me");
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
        return user;
      } catch {
        // Fall back to cached user in localStorage
      }
    }

    try {
      const raw = localStorage.getItem(AUTH_USER_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  async updateProfile(userId: string, data: Partial<User>): Promise<User> {
    try {
      const updated = await apiClient.put<User>("/auth/profile", data);
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updated));
      return updated;
    } catch {
      const current = (await this.getCurrentUser()) || mockDemoUser;
      const updated = { ...current, ...data };
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updated));
      return updated;
    }
  },

  async logout(): Promise<void> {
    localStorage.removeItem(AUTH_USER_KEY);
    localStorage.removeItem(AUTH_TOKEN_KEY);
  },
};
