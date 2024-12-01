import { getSessions } from "../sessions";
import { getCommands } from "../commands";
import { getCommandUsage } from "../command-usage";
import { Session } from "../sessions";
import { Command } from "../commands";
import { CommandUsage } from "../command-usage";
import { ref, get } from "@firebase/database";

// Mock Firebase Database
jest.mock("@firebase/database", () => ({
  ref: jest.fn(),
  get: jest.fn(),
}));

jest.mock("../../../../firebase", () => ({
  database: {},
}));

describe("Repository Functions", () => {
  // Mock data
  const mockSession: Session = {
    id: 1,
    userId: "user123",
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
    sceneId: 1,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Sessions Repository", () => {
    it("should get all sessions", async () => {
      // Setup mock data
      const mockSnapshot = {
        exists: () => true,
        val: () => [mockSession],
      };

      (ref as jest.Mock).mockReturnValueOnce("sessions-ref");
      (get as jest.Mock).mockResolvedValueOnce(mockSnapshot);

      const sessions = await getSessions();

      expect(sessions).toEqual([mockSession]);
      expect(ref).toHaveBeenCalledWith(expect.anything(), "sessions");
      expect(get).toHaveBeenCalledWith("sessions-ref");
    });

    it("should handle non-existent sessions", async () => {
      const mockSnapshot = {
        exists: () => false,
        val: () => null,
      };

      (ref as jest.Mock).mockReturnValueOnce("sessions-ref");
      (get as jest.Mock).mockResolvedValueOnce(mockSnapshot);

      const sessions = await getSessions();

      expect(sessions).toEqual([]);
    });

    it("should handle errors when getting sessions", async () => {
      (ref as jest.Mock).mockReturnValueOnce("sessions-ref");
      (get as jest.Mock).mockRejectedValueOnce(new Error("Database error"));

      await expect(getSessions()).rejects.toThrow("Database error");
    });
  });

  describe("Commands Repository", () => {
    it("should get all commands", async () => {
      const mockSnapshot = {
        exists: () => true,
        val: () => [mockCommand],
      };

      (ref as jest.Mock).mockReturnValueOnce("commands-ref");
      (get as jest.Mock).mockResolvedValueOnce(mockSnapshot);

      const commands = await getCommands();

      expect(commands).toEqual([mockCommand]);
      expect(ref).toHaveBeenCalledWith(expect.anything(), "commands");
      expect(get).toHaveBeenCalledWith("commands-ref");
    });

    it("should handle non-existent commands", async () => {
      const mockSnapshot = {
        exists: () => false,
        val: () => null,
      };

      (ref as jest.Mock).mockReturnValueOnce("commands-ref");
      (get as jest.Mock).mockResolvedValueOnce(mockSnapshot);

      const commands = await getCommands();

      expect(commands).toEqual([]);
    });

    it("should handle errors when getting commands", async () => {
      (ref as jest.Mock).mockReturnValueOnce("commands-ref");
      (get as jest.Mock).mockRejectedValueOnce(new Error("Database error"));

      await expect(getCommands()).rejects.toThrow("Database error");
    });
  });

  describe("Command Usage Repository", () => {
    it("should get all command usage records", async () => {
      const mockSnapshot = {
        exists: () => true,
        val: () => [mockCommandUsage],
      };

      (ref as jest.Mock).mockReturnValueOnce("command-usage-ref");
      (get as jest.Mock).mockResolvedValueOnce(mockSnapshot);

      const commandUsage = await getCommandUsage();

      expect(commandUsage).toEqual([mockCommandUsage]);
      expect(ref).toHaveBeenCalledWith(expect.anything(), "command_usage");
      expect(get).toHaveBeenCalledWith("command-usage-ref");
    });

    it("should handle non-existent command usage", async () => {
      const mockSnapshot = {
        exists: () => false,
        val: () => null,
      };

      (ref as jest.Mock).mockReturnValueOnce("command-usage-ref");
      (get as jest.Mock).mockResolvedValueOnce(mockSnapshot);

      const commandUsage = await getCommandUsage();

      expect(commandUsage).toEqual([]);
    });

    it("should handle errors when getting command usage", async () => {
      (ref as jest.Mock).mockReturnValueOnce("command-usage-ref");
      (get as jest.Mock).mockRejectedValueOnce(new Error("Database error"));

      await expect(getCommandUsage()).rejects.toThrow("Database error");
    });
  });
});
