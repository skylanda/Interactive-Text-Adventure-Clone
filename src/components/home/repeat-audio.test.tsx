import React from "react";
import { render, fireEvent, waitFor, screen } from "@testing-library/react";
import Home from "./home";
import { TestWrapper } from "@/test-utils/test-wrapper";

jest.mock("@/context/AuthContext", () => ({
  useAuth: () => ({
    user: { uid: "test-uid", email: "test@example.com" },
    loading: false,
    isAuthenticated: true,
  }),
}));

// Mock the play method of the audio element
HTMLMediaElement.prototype.play = jest.fn();

describe("Repeat Audio Feature", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should reset and play the audio when 'repeat' is entered", async () => {
    render(
      <TestWrapper>
        <Home />
      </TestWrapper>,
    );

    // Start the game
    const startButton = await screen.findByText("Start Game");
    fireEvent.click(startButton);

    // Wait for the game to load and display the input field
    const inputField = await screen.findByPlaceholderText(
      "Enter your response here",
    );
    const sendButton = await screen.findByText("Send");

    // Simulate entering 'repeat' and clicking send
    fireEvent.change(inputField, { target: { value: "repeat" } });
    fireEvent.click(sendButton);

    // Check if the audio element's currentTime was reset
    await waitFor(() => {
      const audioElement = screen.getByTestId("game-audio");
      expect(audioElement.currentTime).toBe(0);
      // Check if the play method was called instead of checking paused status
      expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
    });
  });
});
