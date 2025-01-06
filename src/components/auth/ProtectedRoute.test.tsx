import { render, screen, waitFor } from "@testing-library/react";
import { TestWrapper } from "@/test-utils/test-wrapper";
import ProtectedRoute from "./ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { mockRouter } from "@/test-utils/router-mock";

jest.mock("@/context/AuthContext", () => ({
  useAuth: jest.fn(),
}));

describe("ProtectedRoute", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("redirects to login when user is not authenticated", async () => {
    (useAuth as jest.Mock).mockReturnValue({
      user: null,
      loading: false,
      isAuthenticated: false,
    });

    render(
      <TestWrapper>
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      </TestWrapper>,
    );

    await waitFor(() => {
      expect(mockRouter.push).toHaveBeenCalledWith("/auth-required?from=%2F");
    });
  });

  test("shows protected content when user is authenticated", () => {
    (useAuth as jest.Mock).mockReturnValue({
      user: { email: "test@example.com" },
      loading: false,
      isAuthenticated: true,
    });

    const { container } = render(
      <TestWrapper>
        <ProtectedRoute>
          <div data-testid="protected-content">Protected Content</div>
        </ProtectedRoute>
      </TestWrapper>,
    );

    expect(screen.getByTestId("protected-content")).toBeInTheDocument();
  });
});
