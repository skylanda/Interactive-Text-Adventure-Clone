import { ReactNode } from "react";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { mockRouter } from "./router-mock";
import { MockAuthProvider } from "./mock-auth-provider";

interface TestWrapperProps {
  children: ReactNode;
}

export function TestWrapper({ children }: TestWrapperProps) {
  return (
    <MockAuthProvider>
      <AppRouterContext.Provider value={mockRouter}>
        {children}
      </AppRouterContext.Provider>
    </MockAuthProvider>
  );
}
