import React from "react";
import {
  render,
  screen,
  waitFor,
  act,
  fireEvent,
} from "@testing-library/react";
import PersonalStats from "@/components/statistics/personal/personal-stats";
import { getUserStatistics } from "@/lib/functions/statistics/get-user-statistics-data";
import { UserStatistics } from "@/lib/functions/statistics/types";

// Mock the statistics data fetching function
jest.mock("@/lib/functions/statistics/get-user-statistics-data");
const mockGetUserStatistics = getUserStatistics as jest.MockedFunction<
  typeof getUserStatistics
>;

describe("Personal Statistics Page", () => {
  const mockStatisticsData: UserStatistics = {
    totalSessionsPlayed: 5,
    totalTimePlayed: {
      hours: 2,
      minutes: 0,
    },
    averageSessionDuration: {
      hours: 0,
      minutes: 24,
    },
    commandUsageSummary: [
      {
        sceneID: 1,
        commands: [
          { name: "Look", description: "Look around", count: 10 },
          { name: "Take", description: "Take item", count: 5 },
        ],
      },
      {
        sceneID: 2,
        commands: [
          { name: "Go", description: "Move to location", count: 8 },
          { name: "Stay", description: "Stay still", count: 2 },
        ],
      },
    ],
    sessions: [
      {
        startTime: "2023-01-01T10:00:00Z",
        endTime: "2023-01-01T11:00:00Z",
        timeSpent: {
          hours: 1,
          minutes: 0,
        },
        commandsUsed: [
          {
            name: "Look",
            description: "Look around",
            timestamp: "2023-01-01T10:05:00Z",
          },
          {
            name: "Take",
            description: "Take item",
            timestamp: "2023-01-01T10:10:00Z",
          },
          {
            name: "Go",
            description: "Move to location",
            timestamp: "2023-01-01T10:15:00Z",
          },
          {
            name: "Stay",
            description: "Stay still",
            timestamp: "2023-01-01T10:20:00Z",
          },
        ],
      },
      {
        startTime: "2023-01-02T14:00:00Z",
        endTime: "2023-01-02T15:00:00Z",
        timeSpent: {
          hours: 1,
          minutes: 0,
        },
        commandsUsed: [
          {
            name: "Look",
            description: "Look around",
            timestamp: "2023-01-02T14:05:00Z",
          },
          {
            name: "Go",
            description: "Move to location",
            timestamp: "2023-01-02T14:10:00Z",
          },
        ],
      },
    ],
  };

  beforeEach(() => {
    mockGetUserStatistics.mockReset();
  });

  describe("Overall Statistics View", () => {
    it("should display total number of sessions played", async () => {
      mockGetUserStatistics.mockResolvedValue(mockStatisticsData);
      render(<PersonalStats />);

      await waitFor(() => {
        expect(screen.getByText("5")).toBeInTheDocument();
      });
    });

    it("should display total gameplay time", async () => {
      mockGetUserStatistics.mockResolvedValue(mockStatisticsData);
      render(<PersonalStats />);

      await waitFor(() => {
        expect(screen.getByText(/2h 0m/)).toBeInTheDocument();
      });
    });

    it("should display average session duration", async () => {
      mockGetUserStatistics.mockResolvedValue(mockStatisticsData);
      render(<PersonalStats />);

      await waitFor(() => {
        expect(screen.getByText(/0h 24m/)).toBeInTheDocument();
      });
    });

    it("should display command usage frequency", async () => {
      mockGetUserStatistics.mockResolvedValue(mockStatisticsData);
      render(<PersonalStats />);

      await waitFor(() => {
        expect(screen.getByText(/Look/)).toBeInTheDocument();
        expect(screen.getByText("10 times")).toBeInTheDocument();
        expect(screen.getByText(/Take/)).toBeInTheDocument();
        expect(screen.getByText("5 times")).toBeInTheDocument();
        expect(screen.getByText(/Go/)).toBeInTheDocument();
        expect(screen.getByText("8 times")).toBeInTheDocument();
        expect(screen.getByText(/Stay/)).toBeInTheDocument();
        expect(screen.getByText("2 times")).toBeInTheDocument();
      });
    });
  });

  describe("Individual Session Details", () => {
    it("should display session timing information", async () => {
      mockGetUserStatistics.mockResolvedValue(mockStatisticsData);
      render(<PersonalStats />);

      await waitFor(() => {
        expect(screen.getByText(/January 1, 2023/)).toBeInTheDocument();
        expect(screen.getByText(/January 2, 2023/)).toBeInTheDocument();
      });
    });

    it("should display commands used in each session", async () => {
      mockGetUserStatistics.mockResolvedValue(mockStatisticsData);
      render(<PersonalStats />);

      // Wait for data to load
      await waitFor(() => {
        expect(screen.getByText(/January 1, 2023/)).toBeInTheDocument();
      });

      // Click the session header using text content instead of role
      const sessionHeader = screen.getByText(/January 1, 2023/);
      await act(async () => {
        fireEvent.click(sessionHeader);
      });

      await waitFor(
        () => {
          expect(screen.getByText(/Look around/)).toBeInTheDocument();
          expect(screen.getByText(/Take item/)).toBeInTheDocument();
          expect(screen.getByText(/Move to location/)).toBeInTheDocument();
        },
        { timeout: 5000 },
      );
    });

    it("should display session duration", async () => {
      mockGetUserStatistics.mockResolvedValue(mockStatisticsData);
      render(<PersonalStats />);

      await waitFor(() => {
        const durationElements = screen.getAllByTestId("session-duration");
        expect(durationElements[0]).toHaveTextContent("Duration: 1h 0m");
      });
    });

    it("expands session details when clicked", async () => {
      mockGetUserStatistics.mockResolvedValue(mockStatisticsData);
      render(<PersonalStats />);

      // Wait for data to load
      await waitFor(() => {
        expect(screen.getByText(/January 1, 2023/)).toBeInTheDocument();
      });

      const firstSessionTrigger = screen.getByRole("button", {
        name: /January 1, 2023/,
      });

      await act(async () => {
        fireEvent.click(firstSessionTrigger);
      });

      // Add specific expectations
      await waitFor(
        () => {
          expect(screen.getByText(/Command details/i)).toBeInTheDocument();
        },
        { timeout: 6000 },
      );
    }, 10000); // Increase test timeout
  });
});
