"use client";

import { useEffect } from "react";
import axios from "axios";
import { useAuthStore } from "./auth.store";
import { normalizeAuthUser } from "@/types/auth.types";

export const AuthManager = ({ children }: { children: React.ReactNode }) => {
  const _hasHydrated = useAuthStore((s) => s._hasHydrated);

  useEffect(() => {
    if (!_hasHydrated) return;

    const initAuth = async () => {
      const { setUser, setStatus, logout } = useAuthStore.getState();

      setStatus("loading");
      try {
        const response = await axios.get("/api/auth/refresh");
        const userData = response.data?.data?.user;

        if (userData) {
          setUser(normalizeAuthUser(userData));
        } else {
          logout();
          window.location.href = "/login";
        }
      } catch {
        logout();
        window.location.href = "/login";
      }
    };

    initAuth();
  }, [_hasHydrated]);

  return <>{children}</>;
};
