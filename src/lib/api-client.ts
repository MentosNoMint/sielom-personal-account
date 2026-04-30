import axios from "axios";
import { useAuthStore } from "@/features/auth/auth.store";
import { normalizeAuthUser } from "@/types/auth.types";

export const apiOnecClient = axios.create({
  baseURL: process.env.ONE_C_API_URL,
  auth: {
    username: process.env.ONE_C_USERNAME || "",
    password: process.env.ONE_C_PASSWORD || "",
  },
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const response = await axios.get("/api/auth/refresh");

        const userData = response.data?.data?.user;
        if (userData) {
          useAuthStore.getState().setUser(normalizeAuthUser(userData));
        }

        return apiClient(originalRequest);
      } catch (refreshError) {
        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export const baseUrlClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
