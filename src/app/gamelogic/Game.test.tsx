import React from "react";
import { render, fireEvent, waitFor, act } from "@testing-library/react";
import Home from "../../components/home/home";
import { TestWrapper } from "@/test-utils/test-wrapper";
import { mockRouter, resetRouterMocks } from "@/test-utils/router-mock";

beforeEach(() => {
  jest.clearAllMocks();
  resetRouterMocks();
});

const renderWithWrapper = (component: React.ReactElement) => {
  return render(component, { wrapper: TestWrapper });
};

describe("Home component", () => {
  it("shows the start game button after loading", async () => {
    const { getByText } = renderWithWrapper(<Home />);

    await waitFor(() => {
      expect(getByText("Start Game")).toBeInTheDocument();
    });
  });

  it("hides the start game button and shows audio controls when game starts", async () => {
    const { getByText, queryByText, container } = renderWithWrapper(<Home />);

    await waitFor(() => {
      expect(getByText("Start Game")).toBeInTheDocument();
    });

    await act(async () => {
      fireEvent.click(getByText("Start Game"));
    });

    await waitFor(() => {
      const audioElement = container.querySelector("audio");
      expect(queryByText("Start Game")).not.toBeInTheDocument();
      expect(audioElement).toBeInTheDocument();
    });
  });
});
