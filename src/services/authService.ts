import { User } from "../types";
import { apiClient, ApiError, setAuthToken } from "./apiClient";

const AUTH_USER_KEY = "wanderluxe_auth_user";

export const authService = {
  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    try {
      const res = await apiClient.post<{ user: User; token: string }>("/auth/login", {
        email,
        password,
      });
      // Set token in memory for any components/interceptors that read it
      setAuthToken(res.token);
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(res.user));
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
      setAuthToken(token);
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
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
      setAuthToken(res.token);
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(res.user));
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
      setAuthToken(token);
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
      return { user, token };
    }
  },

  async getCurrentUser(): Promise<User | null> {
    // 1. Try authenticating against server via httpOnly session cookie
    try {
      const user = await apiClient.get<User>("/auth/me");
      if (user && user.id) {
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
        return user;
      }
    } catch {
      // Server not reachable or session expired/unauthenticated
    }

    // 2. Check offline cached session if server is offline
    try {
      const raw = localStorage.getItem(AUTH_USER_KEY);
      if (!raw) return null;
      const parsed: User = JSON.parse(raw);
      // Clean legacy hardcoded demo user from local memory
      if (parsed.id === "user-1" || parsed.email === "alexander@example.com") {
        localStorage.removeItem(AUTH_USER_KEY);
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
    try {
      await apiClient.post("/auth/logout");
    } catch {
      // Best effort server cookie clear
    }
    setAuthToken(null);
    localStorage.removeItem(AUTH_USER_KEY);
    try {
      localStorage.removeItem("wanderluxe_auth_token");
    } catch {
      // Ignore
    }
  },
};
