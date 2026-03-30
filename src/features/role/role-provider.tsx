"use client";

import { createContext, useContext, ReactNode } from "react";
import { UserRole, ROLE_ACCESS } from "@/types/role.types";

import { useAuthStore } from "@/features/auth/auth.store";

type RoleContextType = {
  role: UserRole;
  canAccessWidget: (widgetId: string) => boolean;
  canAccessRoute: (route: string) => boolean;
};

const RoleContext = createContext<RoleContextType | null>(null);

export const RoleProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const user = useAuthStore((s) => s.user);
  const role: UserRole = (user?.status === "Преподаватель" || user?.status === "Студент")
    ? user.status
    : "Студент";

  const access = ROLE_ACCESS[role] || ROLE_ACCESS["Студент"];

  const canAccessWidget = (widgetId: string) => {
    return access.allowedWidgets.includes(widgetId);
  };

  const canAccessRoute = (route: string) => {
    return access.allowedRoutes.some((r) =>
      r === "/" ? route === "/" : route.startsWith(r),
    );
  };

  return (
    <RoleContext.Provider value={{ role, canAccessWidget, canAccessRoute }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error("useRole must be used within RoleProvider");
  }
  return context;
};
