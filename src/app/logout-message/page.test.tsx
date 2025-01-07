import { render, screen } from "@testing-library/react";
import LogoutMessage from "./page";
import { useSearchParams } from "next/navigation";

// Mock Next.js navigation
jest.mock("next/navigation", () => ({
  useSearchParams: jest.fn(),
}));

describe("LogoutMessage Page", () => {
  const mockUseSearchParams = {
    get: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (useSearchParams as jest.Mock).mockReturnValue(mockUseSearchParams);
  });

  it("renders successful logout message when no error", () => {
    mockUseSearchParams.get.mockReturnValue(null);
    render(<LogoutMessage />);

    expect(screen.getByText("Successfully Logged Out")).toBeInTheDocument();
    expect(
      screen.getByText(/Thank you for using our application/i),
    ).toBeInTheDocument();

    // Check for success icon
    const successIconContainer = screen.getByTestId("success-icon");
    const successIcon = successIconContainer.querySelector("svg");
    expect(successIcon).toBeInTheDocument();
    expect(successIconContainer).toHaveClass("bg-green-500");
  });

  it("renders error message when reason is error", () => {
    mockUseSearchParams.get.mockReturnValue("error");
    render(<LogoutMessage />);

    expect(screen.getByText("Logout Error")).toBeInTheDocument();
    expect(
      screen.getByText(/You must be logged in to perform this action/i),
    ).toBeInTheDocument();

    // Check for error icon
    const errorIconContainer = screen.getByTestId("error-icon");
    const errorIcon = errorIconContainer.querySelector("svg");
    expect(errorIcon).toBeInTheDocument();
    expect(errorIconContainer).toHaveClass("bg-red-500");
  });

  it("renders login and signup links with correct styling", () => {
    render(<LogoutMessage />);

    const loginLink = screen.getByRole("link", { name: /log in/i });
    const signupLink = screen.getByRole("link", { name: /sign up/i });

    // Check presence and href
    expect(loginLink).toBeInTheDocument();
    expect(signupLink).toBeInTheDocument();
    expect(loginLink).toHaveAttribute("href", "/login");
    expect(signupLink).toHaveAttribute("href", "/signup");

    // Check styling classes
    expect(loginLink).toHaveClass(
      "bg-blue-600",
      "hover:bg-blue-700",
      "dark:hover:bg-blue-500",
    );
    expect(signupLink).toHaveClass(
      "bg-gray-600",
      "hover:bg-gray-700",
      "dark:hover:bg-gray-500",
    );
  });

  it("applies correct light/dark mode classes to container", () => {
    render(<LogoutMessage />);

    // Check main container
    const mainContainer = screen.getByTestId("main-container");
    expect(mainContainer).toHaveClass("bg-gray-50", "dark:bg-gray-900");

    // Check inner container
    const innerContainer = screen.getByTestId("content-container");
    expect(innerContainer).toHaveClass("bg-white", "dark:bg-gray-800");
  });

  it("applies correct light/dark mode classes to text", () => {
    mockUseSearchParams.get.mockReturnValue(null);
    render(<LogoutMessage />);

    // Check heading
    const heading = screen.getByRole("heading", {
      name: /successfully logged out/i,
    });
    expect(heading).toHaveClass("text-gray-900", "dark:text-white");

    // Check message text
    const message = screen.getByText(/thank you for using our application/i);
    expect(message).toHaveClass("text-gray-600", "dark:text-gray-300");
  });
});
