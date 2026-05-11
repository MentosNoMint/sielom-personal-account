import axios from "axios";
import { normalizeAuthUser, type AuthUser } from "@/types/auth.types";
import { useAuthStore } from "./auth.store";

let refreshSessionPromise: Promise<AuthUser> | null = null;

export const refreshAuthSession = async () => {
  if (!refreshSessionPromise) {
    refreshSessionPromise = axios
      .get("/api/auth/refresh", { withCredentials: true })
      .then((response) => {
        const userData = response.data?.data?.user;

        if (!userData) {
          throw new Error("Refresh response does not contain user");
        }

        const user = normalizeAuthUser(userData);
        useAuthStore.getState().setUser(user);

        return user;
      })
      .finally(() => {
        refreshSessionPromise = null;
      });
  }

  return refreshSessionPromise;
};
