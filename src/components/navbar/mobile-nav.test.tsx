import { render, screen, fireEvent } from "@testing-library/react";
import { MobileNav } from "./mobile-nav";

// Mock the LogoutButton component
jest.mock("@/components/auth/LogoutButton", () => ({
  LogoutButton: () => <button>Logout</button>,
}));

// Mock the ThemeToggle component
jest.mock("@/lib/theme/theme-toggle", () => ({
  ThemeToggle: () => <button>Theme Toggle</button>,
}));

// Mock the Sheet components
jest.mock("@/components/ui/sheet", () => ({
  Sheet: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  SheetContent: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="sheet-content">{children}</div>
  ),
  SheetTrigger: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="sheet-trigger">{children}</div>
  ),
  SheetClose: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

describe("MobileNav", () => {
  it("renders theme toggle and menu button", () => {
    render(<MobileNav />);

    expect(
      screen.getByRole("button", { name: /theme toggle/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /toggle menu/i }),
    ).toBeInTheDocument();
  });

  it("renders navigation items and logout button in sheet content", () => {
    render(<MobileNav />);

    const sheetContent = screen.getByTestId("sheet-content");

    // Check if navigation items are rendered
    expect(screen.getByTestId("mobile-nav-link-home")).toBeInTheDocument();
    expect(
      screen.getByTestId("mobile-nav-link-statistics"),
    ).toBeInTheDocument();
    expect(
      screen.getByTestId("mobile-nav-link-achievements"),
    ).toBeInTheDocument();
    expect(screen.getByTestId("mobile-nav-link-about")).toBeInTheDocument();

    // Check if logout button is rendered
    expect(screen.getByRole("button", { name: /logout/i })).toBeInTheDocument();
  });

  it("is visible only on mobile screens", () => {
    render(<MobileNav />);
    const nav = screen.getByTestId("mobile-nav");
    expect(nav).toHaveClass("md:hidden");
  });
});
