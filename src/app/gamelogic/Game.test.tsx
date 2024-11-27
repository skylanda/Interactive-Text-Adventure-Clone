import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react";
import Home from "../../components/home/home";

describe("Home component", () => {
  it("renders without crashing", () => {
    const { getByText } = render(<Home />);
    expect(getByText("Confinement")).toBeInTheDocument();
  });

  it("shows the start game button initially", () => {
    const { getByText } = render(<Home />);
    expect(getByText("Start Game")).toBeInTheDocument();
  });

  it("hides the start game button and shows audio controls when game starts", async () => {
    const { getByText, queryByText, container } = render(<Home />);
    fireEvent.click(getByText("Start Game"));
    await waitFor(() => {
      expect(queryByText("Start Game")).not.toBeInTheDocument();
      expect(container.querySelector("audio")).toBeInTheDocument();
    });
  });

  it("displays the correct scene transcription after game starts", async () => {
    const { getByText, container } = render(<Home />);
    fireEvent.click(getByText("Start Game"));
    await waitFor(() => {
      expect(container.querySelector("audio")).toBeInTheDocument();
      expect(getByText("Scene 1")).toBeInTheDocument(); // Assuming 'Scene 1' is part of the first scene's data
    });
  });
});
