import { getSessions } from "../repository/sessions";
import { getCommands } from "../repository/commands";
import { getCommandUsage } from "../repository/command-usage";
import { UserStatistics } from "./types";
import { calculateTimeSpent, convertMillisecondsToTime } from "./utils";
import { processSession } from "./session-processor";
import { processCommandUsageSummary } from "./process-command-usage-summary";

/**
 * Retrieves and processes comprehensive statistics about a user's gaming activity
 * @param userId - Unique identifier of the user
 * @returns Promise resolving to user's gaming statistics including sessions and time played
 */
export async function getUserStatistics(
  userId: string,
): Promise<UserStatistics> {
  // Fetch all required data
  const [sessions, commands, commandUsage] = await Promise.all([
    getSessions(),
    getCommands(),
    getCommandUsage(),
  ]);

  const userSessions = sessions.filter((session) => session.userId === userId);

  // Calculate total time played
  const totalTimePlayedMs = userSessions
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

  // Process sessions with their commands
  const processedSessions = userSessions.map((session) =>
    processSession(session, commandUsage, commands),
  );

  const userSessionIds = userSessions.map((session) => session.id);
  const userCommandUsage = commandUsage.filter((usage) =>
    userSessionIds.includes(usage.sessionId),
  );

  // Calculate command usage summary grouped by scene
  const commandUsageSummary = processCommandUsageSummary(
    sessions,
    commands,
    userCommandUsage,
    userId,
  );

  return {
    totalTimePlayed: convertMillisecondsToTime(totalTimePlayedMs),
    totalSessionsPlayed: userSessions.length,
    averageSessionDuration:
      userSessions.length === 0
        ? { hours: 0, minutes: 0 }
        : convertMillisecondsToTime(totalTimePlayedMs / userSessions.length),
    sessions: processedSessions,
    commandUsageSummary,
  };
}
