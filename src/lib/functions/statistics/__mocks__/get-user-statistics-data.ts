export const mockGetUserStatistics = jest.fn().mockResolvedValue({
  sessions: [
    {
      date: "2023-01-01",
      commands: ["Look around", "Take item", "Move to location"],
      duration: 300,
    },
    {
      date: "2023-01-02",
      commands: ["Open door", "Talk to NPC"],
      duration: 200,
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
});
