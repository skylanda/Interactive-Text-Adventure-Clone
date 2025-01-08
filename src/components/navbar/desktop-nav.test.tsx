import { render, screen } from "@testing-library/react";
import { DesktopNav } from "./desktop-nav";

// Mock the LogoutButton component
jest.mock("@/components/auth/LogoutButton", () => ({
  LogoutButton: () => <button>Logout</button>,
}));

// Mock the ThemeToggle component
jest.mock("@/lib/theme/theme-toggle", () => ({
  ThemeToggle: () => <button>Theme Toggle</button>,
}));

describe("DesktopNav", () => {
  it("renders navigation items, theme toggle, and logout button", () => {
    render(<DesktopNav />);

    // Check if navigation items are rendered
    expect(screen.getByTestId("desktop-nav-link-home")).toBeInTheDocument();
    expect(
      screen.getByTestId("desktop-nav-link-statistics"),
    ).toBeInTheDocument();
    expect(
      screen.getByTestId("desktop-nav-link-achievements"),
    ).toBeInTheDocument();
    expect(screen.getByTestId("desktop-nav-link-about")).toBeInTheDocument();

    // Check if theme toggle and logout button are rendered
    expect(
      screen.getByRole("button", { name: /theme toggle/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /logout/i })).toBeInTheDocument();
  });

  it("is hidden on mobile screens", () => {
    render(<DesktopNav />);
    const nav = screen.getByTestId("desktop-nav");
    expect(nav).toHaveClass("hidden");
    expect(nav).toHaveClass("md:flex");
  });
});
