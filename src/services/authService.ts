import { User } from "../types";
import { apiClient, ApiError } from "./apiClient";

const AUTH_USER_KEY = "wanderluxe_auth_user";
const AUTH_TOKEN_KEY = "wanderluxe_auth_token";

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
    } catch (err: any) {
      // Re-throw authentication/validation errors from backend
      if (err instanceof ApiError && err.status !== 0) {
        throw err;
      }
      // Local session generation strictly for offline backend mode
      const displayName =
        email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) || "Traveler";
      const user: User = {
        id: "user-" + Date.now(),
        name: displayName,
        email: email.trim(),
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(displayName)}`,
        phone: "",
        country: "",
        bio: "",
        role: "user",
        joinedDate: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      };
      const token = "session-token-" + Date.now();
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
    } catch (err: any) {
      if (err instanceof ApiError && err.status !== 0) {
        throw err;
      }
      // Local session generation strictly for offline backend mode
      const user: User = {
        id: "user-" + Date.now(),
        name: name.trim(),
        email: email.trim(),
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
        phone: "",
        country: "",
        bio: "",
        role: "user",
        joinedDate: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      };
      const token = "session-token-" + Date.now();
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
      localStorage.setItem(AUTH_TOKEN_KEY, token);
      return { user, token };
    }
  },

  async getCurrentUser(): Promise<User | null> {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (token && !token.startsWith("session-token-") && !token.startsWith("mock-jwt-token-")) {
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
      const parsed: User = JSON.parse(raw);
      // Clean legacy hardcoded demo user from local memory
      if (parsed.id === "user-1" || parsed.email === "alexander@example.com") {
        localStorage.removeItem(AUTH_USER_KEY);
        localStorage.removeItem(AUTH_TOKEN_KEY);
        return null;
      }
      return parsed;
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
      const current = await this.getCurrentUser();
      if (!current) throw new Error("No active user session found");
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
