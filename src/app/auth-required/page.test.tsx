import { render, screen } from "@testing-library/react";
import AuthRequired from "./page";
import { useSearchParams } from "next/navigation";

// Mock Next.js navigation
jest.mock("next/navigation", () => ({
  useSearchParams: jest.fn(),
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
      screen.getByText(/This page is only accessible to logged-in users/i),
    ).toBeInTheDocument();
  });

  it("displays the attempted path", () => {
    const testPath = "/protected-route";
    mockUseSearchParams.get.mockReturnValue(testPath);

    render(<AuthRequired />);

    expect(screen.getByText(testPath)).toBeInTheDocument();
  });

  it("displays default path when no path is provided", () => {
    mockUseSearchParams.get.mockReturnValue(null);

    render(<AuthRequired />);

    expect(screen.getByText("/")).toBeInTheDocument();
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
