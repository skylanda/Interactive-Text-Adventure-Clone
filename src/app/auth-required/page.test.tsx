import { render, screen } from "@testing-library/react";
import AuthRequired from "./page";
import { useSearchParams } from "next/navigation";

// Mock Next.js navigation
jest.mock("next/navigation", () => ({
  useSearchParams: () => ({
    get: jest.fn().mockReturnValue("/"),
  }),
  useRouter: () => ({
    push: jest.fn(),
    back: jest.fn(),
    pathname: "/",
    query: {},
  }),
}));

// Mock Firebase auth
jest.mock("@/firebase", () => ({
  auth: {
    currentUser: null,
  },
}));

describe("AuthRequired Page", () => {
  const mockUseSearchParams = {
    get: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (useSearchParams as jest.Mock).mockReturnValue(mockUseSearchParams);
  });

  it("renders the access restricted message", () => {
    mockUseSearchParams.get.mockReturnValue("/protected-route");

    render(<AuthRequired />);

    expect(screen.getByText("Access Restricted")).toBeInTheDocument();
    expect(
      screen.getByText(
        /You must be logged in to access this feature of the website/i,
      ),
    ).toBeInTheDocument();
  });

  it("renders login and signup links", () => {
    render(<AuthRequired />);

    const loginLink = screen.getByRole("link", { name: /log in/i });
    const signupLink = screen.getByRole("link", { name: /sign up/i });

    expect(loginLink).toBeInTheDocument();
    expect(signupLink).toBeInTheDocument();
    expect(loginLink).toHaveAttribute("href", "/login");
    expect(signupLink).toHaveAttribute("href", "/signup");
  });

  it("renders the warning icon", () => {
    render(<AuthRequired />);

    const iconContainer = screen.getByTestId("warning-icon");
    const svg = iconContainer.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(iconContainer).toHaveClass("bg-yellow-500");
  });
});
