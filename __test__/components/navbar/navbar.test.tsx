import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import NavBar from "@/components/navbar/navbar";
import { navigationItems } from "@/components/navbar/nav-items";
import "@testing-library/jest-dom";
import { ReactNode } from "react";

// Mock Sheet components
jest.mock("@/components/ui/sheet", () => ({
  Sheet: ({ children }: { children: ReactNode }) => (
    <div data-testid="sheet-root">{children}</div>
  ),
  SheetTrigger: ({ children }: { children: ReactNode }) => (
    <div data-testid="sheet-trigger">{children}</div>
  ),
  SheetContent: ({
    children,
    ...props
  }: {
    children: ReactNode;
    "data-testid"?: string;
  }) => (
    <div data-testid={props["data-testid"] || "sheet-content"}>{children}</div>
  ),
  SheetClose: ({ children }: { children: ReactNode }) => (
    <div data-testid="sheet-close">{children}</div>
  ),
}));

describe("NavBar Component", () => {
  // Base Component Test
  describe("Base Component", () => {
    it("should render the navbar component", () => {
      render(<NavBar />);
      expect(screen.getByTestId("navbar")).toBeInTheDocument();
    });
  });

  // Desktop Navigation Tests
  describe("Desktop Navigation", () => {
    beforeEach(() => {
      render(<NavBar />);
    });

    it("should render desktop navigation section", () => {
      expect(screen.getByTestId("desktop-nav")).toBeInTheDocument();
    });

    it("should display all navigation links correctly", () => {
      navigationItems.forEach((item) => {
        const link = screen.getByTestId(
          `desktop-nav-link-${item.label.toLowerCase()}`,
        );
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute("href", item.href);
        expect(link).toHaveTextContent(item.label);
      });
    });
  });

  // Mobile Navigation Tests
  describe("Mobile Navigation", () => {
    beforeEach(() => {
      render(<NavBar />);
    });

    it("should render mobile navigation section", () => {
      expect(screen.getByTestId("mobile-nav")).toBeInTheDocument();
    });

    it("should render mobile menu trigger button", () => {
      expect(screen.getByTestId("mobile-nav-trigger")).toBeInTheDocument();
    });

    it("should display mobile navigation content", async () => {
      const trigger = screen.getByTestId("mobile-nav-trigger");
      await userEvent.click(trigger);
      expect(screen.getByTestId("mobile-nav-content")).toBeInTheDocument();
    });

    it("should display all navigation links in mobile menu", async () => {
      const trigger = screen.getByTestId("mobile-nav-trigger");
      await userEvent.click(trigger);

      navigationItems.forEach((item) => {
        const link = screen.getByTestId(
          `mobile-nav-link-${item.label.toLowerCase()}`,
        );
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute("href", item.href);
        expect(link).toHaveTextContent(item.label);
      });
    });
  });
});
