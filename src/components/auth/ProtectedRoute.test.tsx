import { render, waitFor } from "@testing-library/react";
import ProtectedRoute from "./ProtectedRoute";
import { mockRouter } from "@/test-utils/router-mock";
import "@testing-library/jest-dom";

// Mock the auth context
jest.mock("@/context/AuthContext", () => ({
  useAuth: () => ({
    user: null,
    loading: false,
    isAuthenticated: false,
  }),
}));

describe("ProtectedRoute", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("redirects to login when user is not authenticated", async () => {
    render(
      <ProtectedRoute>
        <div>Protected Content</div>
      </ProtectedRoute>,
    );

    await waitFor(() => {
      expect(mockRouter.push).toHaveBeenCalledWith("/auth-required?from=%2F");
    });
  });
});
