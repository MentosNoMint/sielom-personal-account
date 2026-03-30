"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, ReactNode } from "react";
import { Header } from "@/components/layout/header";
import { BottomNavigation } from "@/components/layout/bottom-navigation";
import { RoleProvider } from "@/features/role/role-provider";
import { AuthManager } from "@/features/auth/auth-manager";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <AuthManager>
        <RoleProvider>
          <Header />
          {children}
          <BottomNavigation />
        </RoleProvider>
      </AuthManager>
    </QueryClientProvider>
  );
}
