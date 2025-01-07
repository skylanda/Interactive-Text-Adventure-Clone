import { render, screen, waitFor } from "@testing-library/react";
import { TestWrapper } from "@/test-utils/test-wrapper";
import ProtectedRoute from "./ProtectedRoute";
import { mockAuthContext } from "@/test-utils/mock-auth-context";
import { AuthContext } from "@/context/AuthContext";
import "@testing-library/jest-dom";
import { mockRouter, resetRouterMocks } from "@/test-utils/router-mock";

describe("ProtectedRoute", () => {
  beforeEach(() => {
    resetRouterMocks();
    mockRouter.pathname = "/protected";
    mockRouter.route = "/protected";
  });

  it("redirects to login when user is not authenticated", async () => {
    const unauthenticatedContext = {
      ...mockAuthContext,
      isAuthenticated: false,
      loading: false,
    };

    render(
      <TestWrapper>
        <AuthContext.Provider value={unauthenticatedContext}>
          <ProtectedRoute>
            <div>Protected Content</div>
          </ProtectedRoute>
        </AuthContext.Provider>
      </TestWrapper>,
    );

    // First, verify that the loading state is handled
    expect(screen.queryByText("Loading...")).not.toBeInTheDocument();

    // Then wait for the useEffect to run and trigger the redirect
    await waitFor(
      () => {
        expect(mockRouter.push).toHaveBeenCalledWith(
          "/auth-required?from=%2Fprotected",
        );
      },
      { timeout: 3000 },
    );

    // Finally, verify that the protected content is not shown
    expect(screen.queryByText("Protected Content")).not.toBeInTheDocument();
  });

  it("shows content when user is authenticated", async () => {
    const authenticatedContext = {
      ...mockAuthContext,
      isAuthenticated: true,
      loading: false,
    };

    render(
      <TestWrapper>
        <AuthContext.Provider value={authenticatedContext}>
          <ProtectedRoute>
            <div>Protected Content</div>
          </ProtectedRoute>
        </AuthContext.Provider>
      </TestWrapper>,
    );

    // First, verify that the loading state is handled
    expect(screen.queryByText("Loading...")).not.toBeInTheDocument();

    // Then verify that the protected content is shown
    expect(screen.getByText("Protected Content")).toBeInTheDocument();
    expect(mockRouter.push).not.toHaveBeenCalled();
  });
});
