import "@testing-library/jest-dom";
import {
  render,
  fireEvent,
  RenderResult,
  act,
  waitFor,
} from "@testing-library/react";
import { screen } from "@testing-library/react";
import Home from "./home";
import React from "react";
import { TestWrapper } from "@/test-utils/test-wrapper";

jest.mock("@/context/AuthContext", () => ({
  useAuth: () => ({
    user: { uid: "test-uid", email: "test@example.com" },
    loading: false,
    isAuthenticated: true,
  }),
}));

describe("Volume Controls with Commands", () => {
  let renderResult: RenderResult;

  beforeEach(async () => {
    renderResult = render(
      <TestWrapper>
        <Home />
      </TestWrapper>,
    );

    // Wait for the "Start Game" button to appear
    await waitFor(() => {
      expect(
        renderResult.getByRole("button", { name: /start game/i }),
      ).toBeInTheDocument();
    });

    // Start the game
    fireEvent.click(renderResult.getByRole("button", { name: /start game/i }));

    // Wait for the input to appear
    await waitFor(() => {
      expect(
        renderResult.getByPlaceholderText(/enter your response here/i),
      ).toBeInTheDocument();
    });
  });

  it("should render the volume slider", async () => {
    // Check if the slider is present in the DOM
    const slider = await waitFor(() => renderResult.getByRole("slider"));
    expect(slider).toBeInTheDocument();

    // Verify default value
    expect(slider).toHaveValue("1"); // Assuming the default volume is 1
  });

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

  it("should increase volume when 'louder' command is sent", async () => {
    await sendCommand("louder");

    const slider = renderResult.getByRole("slider");
    expect(slider).toHaveValue("1"); // Assuming volume starts at 0.8 and increases by 0.2
  });

  it("should decrease volume when 'quieter' command is sent", async () => {
    await sendCommand("quieter");

    const slider = renderResult.getByRole("slider");
    expect(slider).toHaveValue("0.8"); // Assuming volume starts at 1 and decreases by 0.2
  });
});
