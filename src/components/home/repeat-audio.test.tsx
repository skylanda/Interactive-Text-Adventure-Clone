import React from "react";
import { render, fireEvent, waitFor, screen } from "@testing-library/react";
import Home from "./home";
import { TestWrapper } from "@/test-utils/test-wrapper";
import "@testing-library/jest-dom";

jest.mock("@/context/AuthContext", () => ({
  useAuth: () => ({
    user: { uid: "test-uid", email: "test@example.com" },
    loading: false,
    isAuthenticated: true,
  }),
}));

// Mock the play method of the audio element
beforeAll(() => {
  window.HTMLMediaElement.prototype.play = jest.fn();
  // Also mock other media methods that might be needed
  window.HTMLMediaElement.prototype.pause = jest.fn();
  window.HTMLMediaElement.prototype.load = jest.fn();
});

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

    // Wait for the audio element to be present
    const audioElement = (await screen.findByTestId(
      "game-audio",
    )) as HTMLAudioElement;

    // Wait for the game to load and display the input field
    const inputField = await screen.findByPlaceholderText(
      "Enter your response here",
    );
    const sendButton = await screen.findByText("Send");

    // Ensure audio element is ready
    fireEvent.loadedData(audioElement);

    // Simulate entering 'repeat' and clicking send
    fireEvent.change(inputField, { target: { value: "repeat" } });
    fireEvent.click(sendButton);

    // Check if the audio element's currentTime was reset and play was called
    await waitFor(
      () => {
        expect(audioElement.currentTime).toBe(0);
        expect(window.HTMLMediaElement.prototype.play).toHaveBeenCalled();
      },
      {
        timeout: 3000,
      },
    );
  });
});
