// 🔐 AUTH
export const TOKEN_KEY = "token";

// 💊 MEDICINE STATUS
export const STATUS = {
  PENDING: "pending",
  AVAILABLE: "available",
  NOT_AVAILABLE: "not_available",
};

// 🎨 STATUS COLORS (Tailwind classes)
export const STATUS_COLORS = {
  pending: "bg-gray-100 text-gray-600",
  available: "bg-green-100 text-green-600",
  not_available: "bg-red-100 text-red-600",
};

// 📊 SORT TYPES
export const SORT = {
  HIGH: "high",
  LOW: "low",
};

// 🔗 API ROUTES (optional use)
export const API_ROUTES = {
  LOGIN: "/auth/login",
  ADD_MEDICINE: "/medicine/add",
  GET_ALL: "/medicine/all",
  AVAILABLE: (id) => `/medicine/available/${id}`,
  NOT_AVAILABLE: (id) => `/medicine/not-available/${id}`,
  DELETE: (id) => `/medicine/delete/${id}`,
};

// 📱 APP CONFIG
export const APP = {
  NAME: "Vikash Medical Store",
};