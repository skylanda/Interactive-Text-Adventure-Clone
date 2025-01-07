import { ReactNode } from "react";
import { AuthContext, mockAuthContext } from "./mock-auth-context";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { mockRouter } from "./router-mock";

export function TestWrapper({ children }: { children: ReactNode }) {
  return (
    <AppRouterContext.Provider value={mockRouter}>
      <AuthContext.Provider value={mockAuthContext}>
        {children}
      </AuthContext.Provider>
    </AppRouterContext.Provider>
  );
}
