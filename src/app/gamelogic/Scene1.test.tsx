import React from "react";
import { render, fireEvent, waitFor, act } from "@testing-library/react";
import Home from "../../components/home/home";
import "@testing-library/jest-dom";

beforeAll(() => {
  jest.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
  jest.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
});

describe("Scene 1 - Audio Test", () => {
  it("displays an audio element after clicking 'Start Game'", async () => {
    const { getByText, container } = render(<Home />);

    // Click the "Start Game" button
    fireEvent.click(getByText("Start Game"));

    // Wait for the audio element to appear
    await waitFor(() => {
      const audioElement = container.querySelector("audio");
      expect(audioElement).toBeInTheDocument();
    });

    // Mock the first audio end event
    await act(async () => {
      const audioElement = container.querySelector("audio");
      console.log(audioElement?.src)
      if (audioElement) {
        console.log("First audio is present and will simulate end.");
        fireEvent.ended(audioElement);
        console.log("First audio ended event fired.");
      }
    });

    // Check for the presence of the next scene's text
    await waitFor(() => {
      expect(getByText((content) => content.includes("You are a wrongfully imprisoned tech specialist"))).toBeInTheDocument();
    });

    // Mock the second audio end event
    await act(async () => {
      const audioElement = container.querySelector("audio");
 
      if (audioElement) {
        fireEvent.ended(audioElement);
        expect(audioElement).toBeInTheDocument();
        
      }
    });

    // Wait for 2 seconds before checking for the next text
    await new Promise(resolve => setTimeout(resolve, 4000));
    console.log("DOM after second audio ended:", container.innerHTML);

    // Check for the presence of the next scene's text
    // await waitFor(() => {
    //   expect(getByText((content) => content.includes("Prison Alarm"))).toBeInTheDocument();
    // });
  });
});