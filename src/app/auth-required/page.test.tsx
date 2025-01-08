import { render, screen, cleanup } from "@testing-library/react";
import AuthRequired from "./page";
import { useSearchParams } from "next/navigation";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";

// Mock Next.js navigation
jest.mock("next/navigation", () => ({
  useSearchParams: jest.fn(),
  useRouter: () => ({
    push: jest.fn(),
    back: jest.fn(),
  }),
}));

const renderWithRouter = (ui) => {
  const router = { push: jest.fn(), back: jest.fn() };
  return {
    ...render(
      <AppRouterContext.Provider value={router}>
        {ui}
      </AppRouterContext.Provider>,
    ),
    router,
  };
};

describe("AuthRequired Page", () => {
  const mockUseSearchParams = {
    get: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (useSearchParams as jest.Mock).mockReturnValue(mockUseSearchParams);
    cleanup();
  });

  it("renders the access restricted message", () => {
    mockUseSearchParams.get.mockReturnValue("/protected-route");

    renderWithRouter(<AuthRequired />);

    expect(screen.getByText("Access Restricted")).toBeInTheDocument();
    expect(
      screen.getByText(
        /You must be logged in to access this feature of the website/i,
      ),
    ).toBeInTheDocument();
  });

  it("renders login and signup links", () => {
    renderWithRouter(<AuthRequired />);

    const loginLink = screen.getByRole("link", { name: /log in/i });
    const signupLink = screen.getByRole("link", { name: /sign up/i });

    expect(loginLink).toBeInTheDocument();
    expect(signupLink).toBeInTheDocument();
    expect(loginLink).toHaveAttribute("href", "/login");
    expect(signupLink).toHaveAttribute("href", "/signup");
  });

  it("renders the warning icon", () => {
    renderWithRouter(<AuthRequired />);

    const iconContainer = screen.getByTestId("warning-icon");
    const svg = iconContainer.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(iconContainer).toHaveClass("bg-yellow-500");
  });
});
