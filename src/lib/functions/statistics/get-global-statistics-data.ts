import { getSessions } from "../repository/sessions";
import { getCommands } from "../repository/commands";
import { getCommandUsage } from "../repository/command-usage";
import { GlobalStatistics } from "./types";
import { calculateTimeSpent, convertMillisecondsToTime } from "./utils";
import { processGlobalCommandUsageSummary } from "./process-command-usage-summary";

/**
 * Retrieves and processes comprehensive statistics about all users' gaming activity
 * @returns Promise resolving to global gaming statistics
 */
export async function getGlobalStatistics(): Promise<GlobalStatistics> {
  // Fetch all required data
  const [sessions, commands, commandUsage] = await Promise.all([
    getSessions(),
    getCommands(),
    getCommandUsage(),
  ]);

  // Calculate total time played across all sessions
  const totalTimePlayedMs = sessions
    .filter(
      (session) =>
        session.endTime !== undefined &&
        session.id !== undefined &&
        session.startTime !== undefined,
    )
    .reduce(
      (total, session) =>
        total + calculateTimeSpent(session.startTime, session.endTime),
      0,
    );

  // Calculate command usage summary grouped by scene for all users
  const commandUsageSummary = processGlobalCommandUsageSummary(
    sessions,
    commands,
    commandUsage,
  );

  return {
    totalTimePlayed: convertMillisecondsToTime(totalTimePlayedMs),
    totalSessionsPlayed: sessions.length,
    averageSessionDuration:
      sessions.length === 0
        ? { hours: 0, minutes: 0 }
        : convertMillisecondsToTime(totalTimePlayedMs / sessions.length),
    commandUsageSummary,
  };
}
