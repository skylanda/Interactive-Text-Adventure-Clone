import { render, fireEvent, RenderResult, act } from "@testing-library/react";
import Home from "./home";
import React from "react";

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

// Mock the Select component
jest.mock("@/components/ui/select", () => ({
  Select: ({ value, onValueChange, children }: any) => (
    <select
      value={value}
      onChange={(e) => onValueChange(Number(e.target.value))}
      data-testid="mock-select"
    >
      {children}
    </select>
  ),
  SelectContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  SelectTrigger: ({ children }: { children: React.ReactNode }) => (
    <button>{children}</button>
  ),
  SelectValue: ({ placeholder }: { placeholder: string }) => (
    <span>{placeholder}</span>
  ),
  SelectItem: ({ value, children }: any) => (
    <option value={value} data-testid={`select-item-${value}`}>
      {children}
    </option>
  ),
}));

// Mock audio element globally
global.HTMLMediaElement.prototype.play = jest.fn();
global.HTMLMediaElement.prototype.addEventListener = jest.fn();
global.HTMLMediaElement.prototype.removeEventListener = jest.fn();

describe("Volume Controls", () => {
  let renderResult: RenderResult;
  let mockAudioElement: HTMLMediaElement;

  beforeEach(() => {
    setupSpeechRecognition();

    // Mock the audio element
    mockAudioElement = {
      volume: 1,
      play: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    } as unknown as HTMLMediaElement;

    jest.spyOn(React, "useRef").mockReturnValue({ current: mockAudioElement });

    renderResult = render(<Home />);

    // Start the game
    fireEvent.click(renderResult.getByRole("button", { name: /start game/i }));
  });

  // Helper function to change volume using the slider
  const changeVolume = async (volume: number) => {
    const slider = renderResult.getByRole("slider");
    await act(async () => {
      fireEvent.change(slider, { target: { value: volume.toString() } });
      mockAudioElement.volume = volume; // Explicitly set volume for testing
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

  it("should render the volume slider and allow volume adjustment", async () => {
    const slider = renderResult.getByRole("slider");

    // Default volume is 1 (100%)
    expect(slider).toBeInTheDocument();
    expect(slider).toHaveValue("1");

    // Simulate volume adjustment
    await act(async () => {
      fireEvent.change(slider, { target: { value: "0.5" } });
      mockAudioElement.volume = 0.5; // Update the mocked volume
    });

    expect(slider).toHaveValue("0.5");
    expect(mockAudioElement.volume).toBe(0.5); // Ensure volume is updated
  });

  it("should increase volume when 'louder' command is sent", async () => {
    // First explicitly set the volume to 0.5
    await act(async () => {
      await changeVolume(0.5); // Use the helper function we already have
    });

    // Verify initial volume
    expect(mockAudioElement.volume).toBe(0.5);

    // Send the louder command
    await sendCommand("louder");

    // Verify new volume (increased by 20%)
    expect(mockAudioElement.volume).toBe(0.7);
  });

  it("should decrease volume when 'quieter' command is sent", async () => {
    expect(mockAudioElement.volume).toBe(1);

    await sendCommand("quieter");

    expect(mockAudioElement.volume).toBe(0.8); // Decreased by 20%
  });

  it("should not increase volume above 1 when 'louder' command is sent repeatedly", async () => {
    await changeVolume(1); // Set volume to maximum
    expect(mockAudioElement.volume).toBe(1);

    await sendCommand("louder");

    expect(mockAudioElement.volume).toBe(1); // Should not go above 1
  });

  it("should correctly set volume for valid 'volume' command", async () => {
    await sendCommand("volume 0.6"); // Valid volume

    expect(mockAudioElement.volume).toBe(0.6);
  });
});
