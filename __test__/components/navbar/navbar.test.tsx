import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import NavBar from "@/components/navbar/navbar";
import { navigationItems } from "@/components/navbar/nav-items";

describe("NavBar Component", () => {
  // Base Component Test
  describe("Base Component", () => {
    it("should render the navbar component", () => {
      // Given: The navbar component
      // When: The component is rendered
      render(<NavBar />);
      
      // Then: The navbar should be visible in the document
      expect(screen.getByTestId("navbar")).toBeInTheDocument();
    });
  });

  // Desktop Navigation Tests
  describe("Desktop Navigation", () => {
    // Common setup for desktop navigation tests
    beforeEach(() => {
      // Given: The navbar component is rendered
      render(<NavBar />);
    });

    it("should render desktop navigation section", () => {
      // When: The component is rendered
      // Then: The desktop navigation should be visible
      expect(screen.getByTestId("desktop-nav")).toBeInTheDocument();
    });

    it("should display all navigation links correctly", () => {
      // Given: The navigation items are defined
      // When: The desktop navigation is rendered
      // Then: Each navigation link should be present with correct attributes
      navigationItems.forEach((item) => {
        const link = screen.getByTestId(`desktop-nav-link-${item.label.toLowerCase()}`);
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute("href", item.href);
        expect(link).toHaveTextContent(item.label);
      });
    });
  });

  // Mobile Navigation Tests
  describe("Mobile Navigation", () => {
    beforeEach(() => {
      // Given: The navbar component is rendered
      render(<NavBar />);
    });

    it("should render mobile navigation section", () => {
      // When: The component is rendered
      // Then: The mobile navigation should be visible
      expect(screen.getByTestId("mobile-nav")).toBeInTheDocument();
    });

    it("should render mobile menu trigger button", () => {
      // When: The mobile navigation is rendered
      // Then: The mobile menu trigger button should be visible
      expect(screen.getByTestId("mobile-nav-trigger")).toBeInTheDocument();
    });

    it("should open mobile menu when trigger is clicked", async () => {
      // Given: The mobile navigation trigger button
      const trigger = screen.getByTestId("mobile-nav-trigger");
      
      // When: The trigger button is clicked
      await userEvent.click(trigger);
      
      // Then: The mobile navigation content should be visible
      const mobileNavContent = screen.getByTestId("mobile-nav-content");
      expect(mobileNavContent).toBeInTheDocument();
    });

    it("should display all navigation links in mobile menu", async () => {
      // Given: The mobile menu trigger button
      const trigger = screen.getByTestId("mobile-nav-trigger");
      
      // When: The mobile menu is opened
      await userEvent.click(trigger);

      // Then: Each navigation link should be present with correct attributes
      navigationItems.forEach((item) => {
        const link = screen.getByTestId(`mobile-nav-link-${item.label.toLowerCase()}`);
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute("href", item.href);
        expect(link).toHaveTextContent(item.label);
      });
    });
  });
});