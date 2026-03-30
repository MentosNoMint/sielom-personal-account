"use client";

import { useEffect } from "react";
import axios from "axios";
import { useAuthStore } from "./auth.store";

export const AuthManager = ({ children }: { children: React.ReactNode }) => {
  const _hasHydrated = useAuthStore((s) => s._hasHydrated);

  useEffect(() => {
    if (!_hasHydrated) return;

    const initAuth = async () => {
      const { setUser, setStatus } = useAuthStore.getState();

      setStatus("loading");
      try {
        // const response = await axios.get("/api/auth/refresh");
        // const userData = response.data?.data?.user;

        const userData = {
          fullName: "Панасеня В.В.",
          status: "Преподаватель",
          phoneNumber: "89090346526",
          group: "ИС-22/11",
          groupId: "06eac95a-bfd2-11ec-bba3-3cecef1f6e0c",
          userId: "88c01519-f9e1-11ec-bba8-3cecef1f6e0c",
        };


        if (userData) {
          setUser({
            ...userData,
            status: "Преподаватель", // FIXME: Временно для тестов
          });
        } else {
          setStatus("idle");
        }
      } catch {
        setStatus("idle");
        if (!useAuthStore.getState().user) {
          window.location.href = "/login";
        }
      }
    };

    initAuth();
  }, [_hasHydrated]);

  return <>{children}</>;
};
