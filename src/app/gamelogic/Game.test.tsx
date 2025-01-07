import React from "react";
import {
  render,
  fireEvent,
  waitFor,
  act,
  screen,
} from "@testing-library/react";
import Home from "../../components/home/home";
import { TestWrapper } from "@/test-utils/test-wrapper";
import { mockRouter, resetRouterMocks } from "@/test-utils/router-mock";
import "@testing-library/jest-dom";

// Add mock for fetchGameData
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    status: 200,
    statusText: "OK",
    headers: new Headers(),
    redirected: false,
    type: "basic",
    url: "",
    json: () =>
      Promise.resolve([
        {
          id: 1,
          audio: "/test.mp3",
          text: "Test scene",
          transcription: "Test scene",
          choices: [],
        },
      ]),
  } as Response),
);

// Mock the auth context module
jest.mock("@/context/AuthContext", () => ({
  useAuth: () => ({
    user: { uid: "123", email: "test@example.com" },
    loading: false,
    isAuthenticated: true,
  }),
}));

describe("Home component", () => {
  // Increase timeout for all tests in this describe block
  jest.setTimeout(15000);

  beforeEach(() => {
    jest.clearAllMocks();
    resetRouterMocks();
  });

  // Mock SpeechRecognition globally
  beforeAll(() => {
    const mockStart = jest.fn();
    const mockStop = jest.fn();
    const mockOnResult = jest.fn();
    const mockOnError = jest.fn();

    global.SpeechRecognition = jest.fn().mockImplementation(() => ({
      start: mockStart,
      stop: mockStop,
      onresult: mockOnResult,
      onerror: mockOnError,
      continuous: false,
      interimResults: false,
      lang: "en-US",
    }));

    // Expose the mocks for easy access in tests
    global.mockStart = mockStart;
    global.mockStop = mockStop;
    global.mockOnResult = mockOnResult;
    global.mockOnError = mockOnError;
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("hides the start game button and shows audio controls when game starts", async () => {
    render(
      <TestWrapper>
        <Home />
      </TestWrapper>,
    );

    // Wait for initial render and Start Game button
    const startButton = await screen.findByText("Start Game");
    expect(startButton).toBeInTheDocument();

    // Click start button and wait for state changes
    await act(async () => {
      fireEvent.click(startButton);
      // Wait for state updates
      await new Promise((resolve) => setTimeout(resolve, 100));
    });

    // Wait for game content to load
    await waitFor(
      () => {
        // Verify Start Game button is gone and game UI is present
        expect(screen.queryByText("Start Game")).not.toBeInTheDocument();

        // Find game UI elements
        const inputElement = screen.getByPlaceholderText(
          "Enter your response here",
        );
        const sendButton = screen.getByText("Send");

        expect(inputElement).toBeInTheDocument();
        expect(sendButton).toBeInTheDocument();
      },
      { timeout: 5000 },
    );
  });

  it("starts speech recognition when the mic button is clicked", async () => {
    const { getByText } = render(<Home />);

    // Simulate the start of the game
    fireEvent.click(getByText("Start Game"));

    // Click the Mic button to start listening
    fireEvent.click(getByText("Mic"));

    // Waiting for the button text to change to "Stop"
    await waitFor(() => {
      expect(getByText("Stop")).toBeInTheDocument();
    });

    // Making sure the speech recognition's start method was called
    await waitFor(() => {
      expect(global.mockStart).toHaveBeenCalled();
    });
  });
});

afterEach(() => {
  jest.clearAllMocks();
});
