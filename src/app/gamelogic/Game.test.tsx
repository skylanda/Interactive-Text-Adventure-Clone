import React from "react";
import { render, fireEvent, waitFor, act } from "@testing-library/react";
import Home from "../../components/home/home";
import { TestWrapper } from "@/test-utils/test-wrapper";
import { mockRouter, resetRouterMocks } from "@/test-utils/router-mock";
import "@testing-library/jest-dom";

// Increase Jest timeout for all tests in this file
jest.setTimeout(10000);

const mockFetch = jest.fn();
global.fetch = mockFetch;

beforeEach(() => {
  jest.clearAllMocks();
  resetRouterMocks();
});

const renderWithWrapper = (component: React.ReactElement) => {
  return render(component, { wrapper: TestWrapper });
};

describe("Home component", () => {
  beforeEach(() => {
    // Mock both seedData and fetchGameData
    mockFetch.mockImplementation((url) => {
      if (url.includes("seed")) {
        return Promise.resolve({ ok: true });
      }
      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve([
            {
              id: 1,
              audio: "test.mp3",
              text: "Test scene",
              choices: [],
            },
          ]),
      });
    });
  });

  it("shows the start game button", async () => {
    const { getByText, queryByText } = renderWithWrapper(<Home />);

    // Force component to update
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 100));
    });

    // Check initial state
    expect(queryByText("Loading...")).toBeInTheDocument();

    // Wait for loading to clear
    await waitFor(
      () => {
        expect(queryByText("Loading...")).not.toBeInTheDocument();
        expect(getByText("Start Game")).toBeInTheDocument();
      },
      { timeout: 5000 },
    );
  }, 10000);
});
