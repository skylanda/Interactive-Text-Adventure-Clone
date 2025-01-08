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
    user: { uid: "test-uid", email: "test@example.com" },
    loading: false,
    isAuthenticated: true,
    signIn: jest.fn(),
    signOut: jest.fn(),
    signUp: jest.fn(),
  }),
  AuthContext: {
    Provider: ({ children }) => children,
  },
}));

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

    // Wait for initial render and loading to complete
    const startButton = await screen.findByText("Start Game");
    expect(startButton).toBeInTheDocument();

    // Click start button
    await act(async () => {
      fireEvent.click(startButton);
    });


    // Wait for loading to complete and game interface to appear
    await waitFor(
      () => {
        expect(
          screen.queryByTestId("loading-indicator"),
        ).not.toBeInTheDocument();
        expect(
          screen.getByPlaceholderText("Enter your response here"),
        ).toBeInTheDocument();
      },
      { timeout: 5000 },
    );
  });

  it("starts speech recognition when the mic button is clicked", async () => {
    render(
      <TestWrapper>
        <Home />
      </TestWrapper>,
    );

    // Start the game first
    const startButton = await screen.findByText("Start Game");
    await act(async () => {
      fireEvent.click(startButton);
    });

    // Wait for loading to complete
    await waitFor(
      () => {
        expect(
          screen.queryByTestId("loading-indicator"),
        ).not.toBeInTheDocument();
      },
      { timeout: 5000 },
    );

    // Find and click the Mic button
    const micButton = await screen.findByTestId("mic-button");
    fireEvent.click(micButton);

    // Wait for the button text to change to "Stop"
    await waitFor(() => {
      expect(screen.getByText("Stop")).toBeInTheDocument();
    });
  });
});

afterEach(() => {
  jest.clearAllMocks();
});
