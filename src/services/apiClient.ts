const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export class ApiError extends Error {
  status: number;
  data: any;

  constructor(message: string, status: number, data?: any) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

// Clean up any legacy exposed JWT token from browser localStorage
try {
  localStorage.removeItem("wanderluxe_auth_token");
} catch {
  // Storage unavailable
}

let inMemoryToken: string | null = null;
try {
  inMemoryToken = sessionStorage.getItem("wanderluxe_session_token");
} catch {
  // Storage unavailable
}

export function setAuthToken(token: string | null) {
  inMemoryToken = token;
  try {
    if (token) {
      sessionStorage.setItem("wanderluxe_session_token", token);
    } else {
      sessionStorage.removeItem("wanderluxe_session_token");
    }
  } catch {
    // Storage unavailable
  }
}

function getAuthHeader(): Record<string, string> {
  if (inMemoryToken) {
    return { Authorization: `Bearer ${inMemoryToken}` };
  }
  return {};
}

export const apiClient = {
  baseUrl: API_BASE_URL,

  async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...getAuthHeader(),
      ...((options.headers as Record<string, string>) || {}),
    };

    try {
      const response = await fetch(url, {
        ...options,
        credentials: "include", // Ensures httpOnly session cookies are transmitted
        headers,
      });

      if (!response.ok) {
        let errMessage = `HTTP error ${response.status}`;
        let errData = null;
        try {
          errData = await response.json();
          if (errData && errData.error) {
            errMessage = errData.error;
          }
        } catch {
          // Response was not JSON
        }
        throw new ApiError(errMessage, response.status, errData);
      }

      return (await response.json()) as T;
    } catch (err: any) {
      if (err instanceof ApiError) throw err;
      throw new ApiError(err.message || "Network error connecting to backend", 0);
    }
  },

  async get<T>(endpoint: string, queryParams?: Record<string, any>): Promise<T> {
    let url = endpoint;
    if (queryParams) {
      const filteredParams: Record<string, string> = {};
      Object.entries(queryParams).forEach(([key, val]) => {
        if (val !== undefined && val !== null && val !== "") {
          filteredParams[key] = String(val);
        }
      });
      const query = new URLSearchParams(filteredParams).toString();
      if (query) {
        url += (url.includes("?") ? "&" : "?") + query;
      }
    }
    return this.request<T>(url, { method: "GET" });
  },

  async post<T>(endpoint: string, body?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: "POST",
      body: body ? JSON.stringify(body) : undefined,
    });
  },

  async put<T>(endpoint: string, body?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: "PUT",
      body: body ? JSON.stringify(body) : undefined,
    });
  },

  async patch<T>(endpoint: string, body?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: "PATCH",
      body: body ? JSON.stringify(body) : undefined,
    });
  },

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: "DELETE" });
  },

  async checkHealth(): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE_URL}/health`, { method: "GET", signal: AbortSignal.timeout(2000) });
      return res.ok;
    } catch {
      return false;
    }
  },
};
