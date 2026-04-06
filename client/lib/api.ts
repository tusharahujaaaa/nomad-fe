// API client for frontend-backend communication

const API_BASE = "/api";

function getAuthHeader() {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function apiCall<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      ...getAuthHeader(),
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}

// Dashboard endpoints
export const dashboardAPI = {
  getDashboard: () => apiCall("/dashboard"),
  getTrend: () => apiCall("/dashboard/trend"),
  getMonthlySummary: () => apiCall("/dashboard/monthly-summary"),
};

// Settings endpoints
export const settingsAPI = {
  getSettings: () => apiCall("/settings"),
  updateSettings: (data: { taxPercentage: number; savingsPercentage: number }) =>
    apiCall("/settings", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

// Transactions endpoints
export const transactionsAPI = {
  getTransactions: () => apiCall("/transactions"),
  addTransaction: (data: {
    type: "income" | "expense";
    amount: number;
    description: string;
    date: string;
    category?: string;
  }) =>
    apiCall("/transactions", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

// Auth endpoints (if needed)
export const authAPI = {
  login: (email: string, password: string) =>
    apiCall("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  signup: (name: string, email: string, password: string) =>
    apiCall("/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    }),
};
