import { getUserStatistics } from "../get-user-statistics-data";
import { processSession } from "../session-processor";
import { processCommandUsageSummary } from "../process-command-usage-summary";
import { Session } from "../../repository/sessions";
import { Command } from "../../repository/commands";
import { CommandUsage } from "../../repository/command-usage";
import { getSessions } from "../../repository/sessions";
import { getCommands } from "../../repository/commands";
import { getCommandUsage } from "../../repository/command-usage";
import { getGlobalStatistics } from "../get-global-statistics-data";

// Mock the repository functions
jest.mock("../../repository/sessions", () => ({
  getSessions: jest.fn(),
}));

jest.mock("../../repository/commands", () => ({
  getCommands: jest.fn(),
}));

jest.mock("../../repository/command-usage", () => ({
  getCommandUsage: jest.fn(),
}));

describe("Statistics Processing", () => {
  const mockUserId = "user123";
  const mockSession: Session = {
    id: 1,
    userId: mockUserId,
    startTime: "2024-01-01T10:00:00Z",
    endTime: "2024-01-01T11:30:00Z",
  };

  const mockCommand: Command = {
    id: 1,
    name: "Test Command",
    description: "A test command",
    sceneId: 1,
  };

  const mockCommandUsage: CommandUsage = {
    id: 1,
    sessionId: 1,
    commandId: 1,
    timestamp: "2024-01-01T10:15:00Z",
    sceneId: mockCommand.sceneId,
  };

  describe("processSession", () => {
    it("should process a session with commands correctly", () => {
      const result = processSession(
        mockSession,
        [mockCommandUsage],
        [mockCommand],
      );

      expect(result).toEqual({
        startTime: mockSession.startTime,
        endTime: mockSession.endTime,
        timeSpent: { hours: 1, minutes: 30 },
        commandsUsed: [
          {
            name: mockCommand.name,
            description: mockCommand.description,
            timestamp: mockCommandUsage.timestamp,
          },
        ],
      });
    });

    it("should handle session with no commands", () => {
      const result = processSession(mockSession, [], [mockCommand]);

      expect(result.commandsUsed).toEqual([]);
      expect(result.timeSpent).toEqual({ hours: 1, minutes: 30 });
    });

    it("should handle unknown commands", () => {
      const unknownCommandUsage: CommandUsage = {
        ...mockCommandUsage,
        commandId: 999,
      };

      const result = processSession(
        mockSession,
        [unknownCommandUsage],
        [mockCommand],
      );

      expect(result.commandsUsed[0]).toEqual({
        name: "Unknown Command",
        description: "Command not found",
        timestamp: unknownCommandUsage.timestamp,
      });
    });
  });

  describe("processCommandUsageSummary", () => {
    it("should process command usage summary correctly", () => {
      const result = processCommandUsageSummary(
        [mockSession],
        [mockCommand],
        [mockCommandUsage],
        mockUserId,
      );

      expect(result).toEqual([
        {
          sceneID: mockCommand.sceneId,
          commands: [
            {
              name: mockCommand.name,
              description: mockCommand.description,
              count: 1,
            },
          ],
        },
      ]);
    });

    it("should return empty array for no usage", () => {
      const result = processCommandUsageSummary(
        [mockSession],
        [mockCommand],
        [],
        mockUserId,
      );

      expect(result).toEqual([]);
    });

    it("should filter out commands with no usage", () => {
      const unusedCommand: Command = {
        ...mockCommand,
        id: 2,
      };

      const result = processCommandUsageSummary(
        [mockSession],
        [mockCommand, unusedCommand],
        [mockCommandUsage],
        mockUserId,
      );

      expect(result[0].commands).toHaveLength(1);
      expect(result[0].commands[0].name).toBe(mockCommand.name);
    });

    it("should filter by user ID correctly", () => {
      const otherUserSession: Session = {
        ...mockSession,
        userId: "other123",
      };

      const result = processCommandUsageSummary(
        [mockSession, otherUserSession],
        [mockCommand],
        [mockCommandUsage],
        mockUserId,
      );

      expect(result).toHaveLength(1);
    });
  });

  describe("getUserStatistics", () => {
    beforeEach(() => {
      // Reset all mocks
      jest.clearAllMocks();

      // Setup default mock implementations with the correct mock data
      (getSessions as jest.Mock).mockResolvedValue([
        {
          id: 1,
          userId: mockUserId,
          startTime: "2024-01-01T10:00:00Z",
          endTime: "2024-01-01T11:30:00Z",
        },
      ]);
      (getCommands as jest.Mock).mockResolvedValue([
        {
          id: 1,
          name: "Test Command",
          description: "A test command",
          sceneId: 1,
        },
      ]);
      (getCommandUsage as jest.Mock).mockResolvedValue([
        {
          id: 1,
          sessionId: 1,
          commandId: 1,
          timestamp: "2024-01-01T10:15:00Z",
          sceneId: mockCommand.sceneId,
        },
      ]);
    });

    it("should return complete user statistics", async () => {
      const result = await getUserStatistics(mockUserId);

      expect(result).toEqual({
        totalTimePlayed: { hours: 1, minutes: 30 },
        totalSessionsPlayed: 1,
        averageSessionDuration: { hours: 1, minutes: 30 },
        sessions: [
          {
            startTime: "2024-01-01T10:00:00Z",
            endTime: "2024-01-01T11:30:00Z",
            timeSpent: { hours: 1, minutes: 30 },
            commandsUsed: [
              {
                name: "Test Command",
                description: "A test command",
                timestamp: "2024-01-01T10:15:00Z",
              },
            ],
          },
        ],
        commandUsageSummary: [
          {
            sceneID: mockCommand.sceneId,
            commands: [
              {
                name: "Test Command",
                description: "A test command",
                count: 1,
              },
            ],
          },
        ],
      });
    });

    it("should handle user with no sessions", async () => {
      (getSessions as jest.Mock).mockResolvedValue([]);

      const result = await getUserStatistics(mockUserId);

      expect(result.totalSessionsPlayed).toBe(0);
      expect(result.averageSessionDuration).toEqual({ hours: 0, minutes: 0 });
      expect(result.sessions).toEqual([]);
      expect(result.commandUsageSummary).toEqual([]);
    });

    it("should filter sessions by user ID", async () => {
      const otherUserSession = {
        id: 2,
        userId: "other123",
        startTime: "2024-01-01T10:00:00Z",
        endTime: "2024-01-01T11:30:00Z",
      };

      (getSessions as jest.Mock).mockResolvedValue([
        {
          id: 1,
          userId: mockUserId,
          startTime: "2024-01-01T10:00:00Z",
          endTime: "2024-01-01T11:30:00Z",
        },
        otherUserSession,
      ]);

      const result = await getUserStatistics(mockUserId);

      expect(result.totalSessionsPlayed).toBe(1);
      expect(result.sessions).toHaveLength(1);
      expect(result.sessions[0].startTime).toBe("2024-01-01T10:00:00Z");
    });
  });

  describe("getGlobalStatistics", () => {
    beforeEach(() => {
      // Reset all mocks
      jest.clearAllMocks();

      // Setup default mock implementations with the correct mock data
      (getSessions as jest.Mock).mockResolvedValue([
        {
          id: 1,
          userId: mockUserId,
          startTime: "2024-01-01T10:00:00Z",
          endTime: "2024-01-01T11:30:00Z",
        },
        {
          id: 2,
          userId: "user456",
          startTime: "2024-01-01T12:00:00Z",
          endTime: "2024-01-01T13:30:00Z",
        },
      ]);
      (getCommands as jest.Mock).mockResolvedValue([
        {
          id: 1,
          name: "Test Command",
          description: "A test command",
          sceneId: 1,
        },
      ]);
      (getCommandUsage as jest.Mock).mockResolvedValue([
        {
          id: 1,
          sessionId: 1,
          commandId: 1,
          timestamp: "2024-01-01T10:15:00Z",
          sceneId: mockCommand.sceneId,
        },
        {
          id: 2,
          sessionId: 2,
          commandId: 1,
          timestamp: "2024-01-01T12:15:00Z",
          sceneId: mockCommand.sceneId,
        },
      ]);
    });

    it("should return complete global statistics", async () => {
      const result = await getGlobalStatistics();

      expect(result).toEqual({
        totalSessionsPlayed: 2,
        totalTimePlayed: { hours: 3, minutes: 0 },
        averageSessionDuration: { hours: 1, minutes: 30 },
        commandUsageSummary: [
          {
            sceneID: 1,
            commands: [
              {
                name: "Test Command",
                description: "A test command",
                count: 2,
              },
            ],
          },
        ],
      });

      expect(getSessions).toHaveBeenCalled();
      expect(getCommands).toHaveBeenCalled();
      expect(getCommandUsage).toHaveBeenCalled();
    });

    it("should handle empty data", async () => {
      (getSessions as jest.Mock).mockResolvedValue([]);
      (getCommands as jest.Mock).mockResolvedValue([]);
      (getCommandUsage as jest.Mock).mockResolvedValue([]);

      const result = await getGlobalStatistics();

      expect(result).toEqual({
        totalSessionsPlayed: 0,
        totalTimePlayed: { hours: 0, minutes: 0 },
        averageSessionDuration: { hours: 0, minutes: 0 },
        commandUsageSummary: [],
      });
    });
  });
});
