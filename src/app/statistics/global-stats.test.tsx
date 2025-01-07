import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import GlobalStats from "@/components/statistics/global/global-stats";
import { getGlobalStatistics } from "@/lib/functions/statistics/get-global-statistics-data";
import { GlobalStatistics } from "@/lib/functions/statistics/types";

// Mock the statistics data fetching function
jest.mock("@/lib/functions/statistics/get-global-statistics-data");
const mockGetGlobalStatistics = getGlobalStatistics as jest.MockedFunction<
  typeof getGlobalStatistics
>;

describe("Global Statistics Page", () => {
  const mockStatisticsData: GlobalStatistics = {
    totalSessionsPlayed: 1000,
    totalTimePlayed: {
      hours: 500,
      minutes: 30,
    },
    averageSessionDuration: {
      hours: 0,
      minutes: 30,
    },
    commandUsageSummary: [
      {
        sceneID: 1,
        commands: [
          { name: "Look", description: "Look around", count: 800 },
          { name: "Take", description: "Take item", count: 600 },
        ],
      },
      {
        sceneID: 2,
        commands: [
          { name: "Go", description: "Move to location", count: 750 },
          { name: "Stay", description: "Stay still", count: 400 },
        ],
      },
    ],
  };

  beforeEach(() => {
    mockGetGlobalStatistics.mockReset();
  });

  describe("Overall Statistics View", () => {
    it("should display total number of sessions played", async () => {
      mockGetGlobalStatistics.mockResolvedValue(mockStatisticsData);
      render(<GlobalStats />);

      await waitFor(() => {
        expect(screen.getByText("1000")).toBeInTheDocument();
      });
    });

    it("should display total gameplay time", async () => {
      mockGetGlobalStatistics.mockResolvedValue(mockStatisticsData);
      render(<GlobalStats />);

      await waitFor(() => {
        expect(screen.getByText(/500h 30m/)).toBeInTheDocument();
      });
    });

    it("should display average session duration", async () => {
      mockGetGlobalStatistics.mockResolvedValue(mockStatisticsData);
      render(<GlobalStats />);

      await waitFor(() => {
        const elements = screen.getAllByText(/0h 30m/);
        // Find the element within the Average Session Duration card
        const avgSessionElement = elements.find((element) =>
          element
            .closest("div")
            ?.previousElementSibling?.textContent?.includes(
              "Average Session Duration",
            ),
        );
        expect(avgSessionElement).toBeInTheDocument();
      });
    });
  });

  describe("Commands Usage Summary", () => {
    it("should display command usage frequency", async () => {
      mockGetGlobalStatistics.mockResolvedValue(mockStatisticsData);
      render(<GlobalStats />);

      await waitFor(() => {
        expect(screen.getByText(/Look/)).toBeInTheDocument();
        expect(screen.getByText("800 times")).toBeInTheDocument();
        expect(screen.getByText(/Take/)).toBeInTheDocument();
        expect(screen.getByText("600 times")).toBeInTheDocument();
        expect(screen.getByText(/Go/)).toBeInTheDocument();
        expect(screen.getByText("750 times")).toBeInTheDocument();
        expect(screen.getByText(/Stay/)).toBeInTheDocument();
        expect(screen.getByText("400 times")).toBeInTheDocument();
      });
    });
  });
});
