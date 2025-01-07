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

// Mock Firebase database with complete implementation
jest.mock("@/firebase", () => {
  const mockDatabase = {
    _path: "",
    ref: function (path: string) {
      const newRef = {
        ...this,
        _path: path,
        child: function (childPath: string) {
          return mockDatabase.ref(`${this._path}/${childPath}`);
        },
        get: jest.fn(() =>
          Promise.resolve({
            exists: () => false,
            val: () => null,
            ref: this,
          }),
        ),
        set: jest.fn(() => Promise.resolve()),
        update: jest.fn(() => Promise.resolve()),
        on: jest.fn((event, callback) => {
          callback({
            val: () => ({
              1: {
                id: "1",
                scene: 1,
                audio: "test.mp3",
                transcription: "Test scene",
              },
            }),
          });
        }),
        off: jest.fn(),
      };
      return newRef;
    },
  };

  return {
    auth: {
      currentUser: { uid: "test-uid", email: "test@example.com" },
    },
    database: mockDatabase,
  };
});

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
          audio: "test.mp3",
          text: "Test scene",
          transcription: "Test scene",
          choices: [],
        },
      ]),
  } as Response),
);

// Mock the auth context module
jest.mock("@/context/AuthContext", () => {
  console.log("Setting up AuthContext mock");
  return {
    useAuth: () => {
      console.log("useAuth hook called");
      return {
        user: { uid: "123", email: "test@example.com" },
        loading: false,
        isAuthenticated: true,
      };
    },
  };
});

describe("Home component", () => {
  // Increase timeout for all tests in this describe block
  jest.setTimeout(15000);

  beforeEach(() => {
    console.log("\n=== Starting new test ===");
    jest.clearAllMocks();
    resetRouterMocks();
  });

  it("hides the start game button and shows audio controls when game starts", async () => {
    const { getByText, queryByText, container } = render(
      <TestWrapper>
        <Home />
      </TestWrapper>,
    );

    // Wait for initial render and Start Game button
    await waitFor(() => {
      expect(getByText("Start Game")).toBeInTheDocument();
    });

    // Click start button
    await act(async () => {
      fireEvent.click(getByText("Start Game"));
    });

    // Wait for loading state
    await waitFor(() => {
      expect(getByText("Loading...")).toBeInTheDocument();
    });

    // Wait for game data to be loaded and audio element to appear
    await waitFor(
      () => {
        expect(queryByText("Loading...")).not.toBeInTheDocument();
        expect(queryByText("Start Game")).not.toBeInTheDocument();
        expect(container.querySelector("audio")).toBeInTheDocument();
        expect(
          container.querySelector("source[type='audio/mp3']"),
        ).toBeInTheDocument();
        expect(container.querySelector("source")?.getAttribute("src")).toBe(
          "test.mp3",
        );
      },
      { timeout: 10000 },
    );
  });
});
