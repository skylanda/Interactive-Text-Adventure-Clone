import { render, fireEvent, RenderResult, act } from "@testing-library/react";
import Home from "./home";
import React from "react";

// Mock Radix UI Select component
jest.mock("@/components/ui/select", () => ({
  Select: ({
    value,
    onValueChange,
    children,
  }: {
    value: string;
    onValueChange: (value: number) => void;
    children: React.ReactNode;
  }) => (
    <div
      data-testid="mock-select"
      onClick={() => {
        const mockSelect = document.querySelector(
          '[data-testid="mock-select"]',
        );
        const value = mockSelect?.getAttribute("data-value");
        onValueChange(Number(value));
      }}
      data-value={value}
    >
      {value}x{children}
    </div>
  ),
  SelectContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  SelectTrigger: ({ children }: { children: React.ReactNode }) => (
    <button role="combobox">{children}</button>
  ),
  SelectValue: ({ placeholder }: { placeholder: string }) => (
    <span>{placeholder}</span>
  ),
  SelectItem: ({
    value,
    children,
  }: {
    value: string;
    children: React.ReactNode;
  }) => (
    <div role="option" data-value={value}>
      {children}
    </div>
  ),
}));

// Mock Web Speech API
class MockSpeechRecognition {
  continuous = false;
  interimResults = false;
  lang = "en-US";
  start() {}
  stop() {}
  addEventListener() {}
  removeEventListener() {}
  onresult = () => {};
}

// Set up the mock Web Speech API
const setupSpeechRecognition = () => {
  Object.defineProperty(window, "SpeechRecognition", {
    value: MockSpeechRecognition,
    writable: true,
  });
  Object.defineProperty(window, "webkitSpeechRecognition", {
    value: MockSpeechRecognition,
    writable: true,
  });
};

// Mock audio element with useEffect hook to update playbackRate
const createMockAudioElement = () => ({
  playbackRate: 1,
  play: jest.fn(),
  addEventListener: (event: string, handler: () => void) => {
    if (event === "ended") {
      handler();
    }
  },
  removeEventListener: jest.fn(),
});

describe("Audio Speed Controls", () => {
  let renderResult: RenderResult;
  let mockAudioElement: ReturnType<typeof createMockAudioElement>;

  beforeEach(() => {
    setupSpeechRecognition();
    mockAudioElement = createMockAudioElement();
    jest.spyOn(React, "useRef").mockReturnValue({ current: mockAudioElement });
    renderResult = render(<Home />);

    // Start the game
    fireEvent.click(renderResult.getByRole("button", { name: /start game/i }));
  });

  // Helper function to set playback rate
  const setPlaybackRate = async (rate: number) => {
    const mockSelect = renderResult.getByTestId("mock-select");
    await act(async () => {
      mockSelect.setAttribute("data-value", rate.toString());
      fireEvent.click(mockSelect);
      mockAudioElement.playbackRate = rate;
    });
  };

  // Helper function to send a command
  const sendCommand = async (command: string) => {
    const input = renderResult.getByPlaceholderText(
      /enter your response here/i,
    );
    const sendButton = renderResult.getByText(/send/i);

    fireEvent.change(input, { target: { value: command } });
    await act(async () => {
      fireEvent.click(sendButton);
    });
  };

  it("should show speed options when speed button is clicked", () => {
    fireEvent.click(renderResult.getByTestId("mock-select"));

    const speedOptions = renderResult.getAllByRole("option");
    expect(speedOptions).toHaveLength(7);
    expect(speedOptions[0]).toHaveTextContent("0.5x");
    expect(speedOptions[6]).toHaveTextContent("2x");
  });

  it("should change playback speed when an option is selected", async () => {
    await setPlaybackRate(1.25);
    expect(mockAudioElement.playbackRate).toBe(1.25);
  });

  it("should increase playback speed when 'faster' command is sent", async () => {
    expect(mockAudioElement.playbackRate).toBe(1);
    await sendCommand("faster");
    expect(mockAudioElement.playbackRate).toBe(1.25);
  });

  it("should decrease playback speed when 'slower' command is sent", async () => {
    await setPlaybackRate(1.25);
    expect(mockAudioElement.playbackRate).toBe(1.25);
    await sendCommand("slower");
    expect(mockAudioElement.playbackRate).toBe(1);
  });

  it("should not decrease playback speed when at minimum speed (0.5x)", async () => {
    await setPlaybackRate(0.5);
    expect(mockAudioElement.playbackRate).toBe(0.5);
    await sendCommand("slower");
    expect(mockAudioElement.playbackRate).toBe(0.5);
  });

  it("should not increase playback speed when at maximum speed (2x)", async () => {
    await setPlaybackRate(2);
    expect(mockAudioElement.playbackRate).toBe(2);
    await sendCommand("faster");
    expect(mockAudioElement.playbackRate).toBe(2);
  });
});
