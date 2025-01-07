import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeToggle } from "./theme-toggle";
import { useTheme } from "next-themes";

// Mock the next-themes module
jest.mock("next-themes");

/**
 * Test suite for ThemeToggle component
 * Tests the functionality of the theme toggle button including:
 * - Rendering
 * - Theme switching
 * - Icon display
 * - System theme handling
 */
describe("ThemeToggle", () => {
  const mockSetTheme = jest.fn();
  const mockUseTheme = useTheme as jest.Mock;

  /**
   * Helper function to set up the mock theme state
   * @param theme - The current theme ("light", "dark", or "system")
   * @param systemTheme - The system theme preference (defaults to "light")
   */
  const setMockTheme = (theme: string, systemTheme = "light") => {
    mockUseTheme.mockReturnValue({
      theme,
      setTheme: mockSetTheme,
      systemTheme,
    });
  };

  /**
   * Helper function to verify that a specific theme icon is visible
   * @param iconName - The name of the icon to check for ("sun", "moon", or "monitor")
   */
  const expectIconToBeVisible = (iconName: string) => {
    const button = screen.getByRole("button");
    const icon = screen.getByTestId(`${iconName}-icon`);
    expect(button).toContainElement(icon);
  };

  // Reset mocks and set default theme before each test
  beforeEach(() => {
    jest.clearAllMocks();
    setMockTheme("light");
  });

  // Test basic rendering
  it("renders theme toggle button", () => {
    render(<ThemeToggle />);
    expect(
      screen.getByRole("button", { name: /toggle theme/i }),
    ).toBeInTheDocument();
  });

  // Test theme switching functionality
  it("calls setTheme when selecting different themes", async () => {
    render(<ThemeToggle />);
    const button = screen.getByRole("button", { name: /toggle theme/i });

    // Test all theme options
    const themes = ["dark", "light", "system"];
    for (const theme of themes) {
      await userEvent.click(button);
      await userEvent.click(screen.getByText(new RegExp(theme, "i")));
      expect(mockSetTheme).toHaveBeenCalledWith(theme);
    }
  });

  // Test icon display for explicit themes
  it("shows correct icon for light and dark themes", () => {
    const { rerender } = render(<ThemeToggle />);

    // Test light theme icon
    setMockTheme("light");
    rerender(<ThemeToggle />);
    expectIconToBeVisible("sun");

    // Test dark theme icon
    setMockTheme("dark");
    rerender(<ThemeToggle />);
    expectIconToBeVisible("moon");
  });

  // Test system theme behavior
  it("shows correct icon based on system theme", () => {
    const { rerender } = render(<ThemeToggle />);

    // Test system dark preference
    setMockTheme("system", "dark");
    rerender(<ThemeToggle />);
    expectIconToBeVisible("moon");

    // Test system light preference
    setMockTheme("system", "light");
    rerender(<ThemeToggle />);
    expectIconToBeVisible("sun");
  });
});
