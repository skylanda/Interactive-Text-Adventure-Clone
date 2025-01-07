import React from "react";
import { render, fireEvent, waitFor, screen } from "@testing-library/react";
import Home from "./home";
import { TestWrapper } from "@/test-utils/test-wrapper";

// Mock scrollIntoView
window.HTMLElement.prototype.scrollIntoView = function () {};

jest.mock("@/context/AuthContext", () => ({
  useAuth: () => ({
    user: { uid: "test-uid", email: "test@example.com" },
    loading: false,
    isAuthenticated: true,
  }),
}));

describe("Audio Speed Controls", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should show speed button", async () => {
    render(
      <TestWrapper>
        <Home />
      </TestWrapper>,
    );

    // Wait for initial render and click Start Game
    const startButton = await screen.findByText("Start Game");
    fireEvent.click(startButton);

    // Wait for game interface to load
    await waitFor(() => {
      expect(
        screen.getByPlaceholderText("Enter your response here"),
      ).toBeInTheDocument();
    });

    // Find speed button
    const speedButton = await screen.findByTestId("speed-select-trigger");
    expect(speedButton).toBeInTheDocument();
  });
});
