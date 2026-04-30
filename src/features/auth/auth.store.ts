import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AuthUser } from "@/types/auth.types";

interface AuthState {
  user: AuthUser | null;
  status: "idle" | "loading" | "error" | "authenticated";
  _hasHydrated: boolean;
  setUser: (user: AuthUser) => void;
  setStatus: (status: AuthState["status"]) => void;
  setHasHydrated: (val: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      status: "idle",
      _hasHydrated: false,
      setUser: (user) => set({ user, status: "authenticated" }),
      setStatus: (status) => set({ status }),
      setHasHydrated: (val) => set({ _hasHydrated: val }),
      logout: () => {
        set({ user: null, status: "idle" });
      },
    }),
    {
      name: "auth-storage",
      version: 1,
      partialize: (state) => ({
        _hasHydrated: state._hasHydrated,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
