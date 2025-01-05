import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react";
import Home from "../../components/home/home";

describe("Home component", () => {
  it("renders without crashing", () => {
    const { getByText } = render(<Home />);
    expect(getByText("Welcome to Confinement")).toBeInTheDocument();
  });

  it("shows the start game button initially", () => {
    const { getByText } = render(<Home />);
    expect(getByText("Start Game")).toBeInTheDocument();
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
    const { getByText, queryByText, container } = render(<Home />);
    fireEvent.click(getByText("Start Game"));

    await waitFor(
      () => {
        const audioElement = container.querySelector("audio");
        const sourceElement = audioElement?.querySelector("source");
        expect(queryByText("Start Game")).not.toBeInTheDocument();
        expect(audioElement).toBeInTheDocument();
        expect(sourceElement?.getAttribute("src")).toBeTruthy(); // Check source element's src attribute
      },
      { timeout: 3000 },
    );
  });

  it("displays the correct scene transcription after game starts", async () => {
    const { getByText, container } = render(<Home />);
    fireEvent.click(getByText("Start Game"));
    await waitFor(() => {
      expect(container.querySelector("audio")).toBeInTheDocument();
      expect(getByText("*Police Sirens*")).toBeInTheDocument();
    });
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
