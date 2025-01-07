import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Stats from "../statistics";

// Mock the child components
jest.mock("../global/global-stats", () => {
  return function MockGlobalStats() {
    return <div data-testid="global-stats">Global Stats Component</div>;
  };
});

jest.mock("../personal/personal-stats", () => {
  return function MockPersonalStats() {
    return <div data-testid="personal-stats">Personal Stats Component</div>;
  };
});

describe("Statistics Component", () => {
  const user = userEvent.setup();

  it("renders the tabs with correct labels", () => {
    render(<Stats />);
    expect(screen.getByRole("tab", { name: /personal/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /global/i })).toBeInTheDocument();
  });

  it("shows personal stats by default", () => {
    render(<Stats />);
    expect(screen.getByTestId("personal-stats")).toBeInTheDocument();
    expect(screen.queryByTestId("global-stats")).not.toBeInTheDocument();
  });

  it("switches to global stats when global tab is clicked", async () => {
    render(<Stats />);
    const globalTab = screen.getByRole("tab", { name: /global/i });

    await act(async () => {
      await user.click(globalTab);
    });

    const globalStats = await screen.findByTestId("global-stats");
    expect(globalStats).toBeInTheDocument();
    expect(screen.queryByTestId("personal-stats")).not.toBeInTheDocument();
  });

  it("switches back to personal stats when personal tab is clicked", async () => {
    render(<Stats />);

    // First switch to global
    const globalTab = screen.getByRole("tab", { name: /global/i });
    await act(async () => {
      await user.click(globalTab);
    });

    // Then switch back to personal
    const personalTab = screen.getByRole("tab", { name: /personal/i });
    await act(async () => {
      await user.click(personalTab);
    });

    const personalStats = await screen.findByTestId("personal-stats");
    expect(personalStats).toBeInTheDocument();
    expect(screen.queryByTestId("global-stats")).not.toBeInTheDocument();
  });

  it("applies correct styling to active tab", async () => {
    render(<Stats />);

    const personalTab = screen.getByRole("tab", { name: /personal/i });
    const globalTab = screen.getByRole("tab", { name: /global/i });

    // Personal tab should be active by default
    expect(personalTab).toHaveAttribute("aria-selected", "true");
    expect(globalTab).toHaveAttribute("aria-selected", "false");

    // Click global tab
    await act(async () => {
      await user.click(globalTab);
    });

    // Global tab should now be active
    expect(globalTab).toHaveAttribute("aria-selected", "true");
    expect(personalTab).toHaveAttribute("aria-selected", "false");
  });
});
