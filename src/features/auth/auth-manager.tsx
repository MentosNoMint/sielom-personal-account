"use client";

import { useEffect } from "react";
import { useAuthStore } from "./auth.store";
import { refreshAuthSession } from "./refresh-session";

export const AuthManager = ({ children }: { children: React.ReactNode }) => {
  const _hasHydrated = useAuthStore((s) => s._hasHydrated);

  useEffect(() => {
    if (!_hasHydrated) return;

    const initAuth = async () => {
      const { setUser, setStatus, logout } = useAuthStore.getState();

      setStatus("loading");
      try {
        const user = await refreshAuthSession();
        setUser(user);
      } catch {
        logout();
        window.location.href = "/login";
      }
    };

    initAuth();
  }, [_hasHydrated]);

  return <>{children}</>;
};
