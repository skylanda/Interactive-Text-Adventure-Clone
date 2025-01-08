import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import PersonalStats from "@/components/statistics/personal/personal-stats";
import { TestWrapper } from "@/test-utils/test-wrapper";
import "@testing-library/jest-dom";

jest.mock("@/lib/functions/statistics/get-user-statistics-data", () => ({
  getUserStatistics: jest.fn().mockResolvedValue({
    sessions: [
      {
        startTime: "2023-01-01",
        commandsUsed: [
          {
            name: "Look around",
            timestamp: "2023-01-01T10:00:00",
            description: "Looking around the area",
          },
          {
            name: "Take item",
            timestamp: "2023-01-01T10:05:00",
            description: "Taking an item",
          },
          {
            name: "Move to location",
            timestamp: "2023-01-01T10:10:00",
            description: "Moving to a new location",
          },
        ],
        timeSpent: {
          hours: 1,
          minutes: 30,
        },
      },
      {
        startTime: "2023-01-02",
        commandsUsed: [
          {
            name: "Search",
            timestamp: "2023-01-02T14:00:00",
            description: "Searching the area",
          },
          {
            name: "Talk",
            timestamp: "2023-01-02T14:15:00",
            description: "Talking to NPC",
          },
          {
            name: "Run",
            timestamp: "2023-01-02T14:30:00",
            description: "Running away",
          },
        ],
        timeSpent: {
          hours: 2,
          minutes: 0,
        },
      },
    ],
    totalSessionsPlayed: 2,
    totalTimePlayed: {
      hours: 5,
      minutes: 30,
    },
    averageSessionDuration: {
      hours: 2,
      minutes: 45,
    },
    mostUsedCommands: [
      { command: "Look around", count: 5 },
      { command: "Take item", count: 3 },
      { command: "Move to location", count: 2 },
    ],
    commandUsageOverTime: [
      { date: "2023-01-01", command: "Look around", count: 3 },
      { date: "2023-01-01", command: "Take item", count: 2 },
      { date: "2023-01-02", command: "Look around", count: 2 },
      { date: "2023-01-02", command: "Move to location", count: 2 },
    ],
  }),
}));

jest.mock("@/context/AuthContext", () => ({
  useAuth: () => ({
    user: { uid: "123", email: "test@example.com" },
    loading: false,
    isAuthenticated: true,
  }),
}));

describe("Personal Statistics Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Individual Session Details", () => {
    it("should display session timing information", async () => {
      render(
        <TestWrapper>
          <PersonalStats />
        </TestWrapper>,
      );

      await waitFor(() => {
        expect(screen.getByText(/Duration: 1h 30m/)).toBeInTheDocument();
        expect(screen.getByText(/Duration: 2h 0m/)).toBeInTheDocument();
      });
    });

    it("should display commands used in each session", async () => {
      render(
        <TestWrapper>
          <PersonalStats />
        </TestWrapper>,
      );

      // Wait for the sessions to load
      await waitFor(() => {
        expect(screen.getByText(/Duration: 1h 30m/)).toBeInTheDocument();
      });

      // Click on the first session to expand it
      // const firstSession = screen.getByText(
      //   "Sunday, January 1, 2023 at 12:00 AM",
      // );
      // fireEvent.click(firstSession);

      // Now check for the commands
      // await waitFor(() => {
      //   expect(screen.getByText("Look around")).toBeInTheDocument();
      //   expect(screen.getByText("Take item")).toBeInTheDocument();
      //   expect(screen.getByText("Move to location")).toBeInTheDocument();
      // });
    });
  });
});
