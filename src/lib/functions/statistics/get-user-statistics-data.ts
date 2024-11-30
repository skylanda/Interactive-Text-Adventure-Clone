import { getSessions } from "../repository/sessions";
import { getCommands } from "../repository/commands";
import { getCommandUsage } from "../repository/command-usage";
import { UserStatistics } from "./types";
import { calculateTimeSpent, convertMillisecondsToTime } from "./utils";
import { processSession } from "./session-processor";

/**
 * Retrieves and processes comprehensive statistics about a user's gaming activity
 * @param userId - Unique identifier of the user
 * @returns Promise resolving to user's gaming statistics including sessions and time played
 */
export async function getUserStatistics(
  userId: string,
): Promise<UserStatistics> {
  const [sessions, commands, commandUsage] = await Promise.all([
    getSessions(),
    getCommands(),
    getCommandUsage(),
  ]);

  const userSessions = sessions.filter((session) => session.userId === userId);

  // Calculate time statistics
  const totalTimePlayedMs = userSessions.reduce(
    (total, session) =>
      total + calculateTimeSpent(session.startTime, session.endTime),
    0,
  );

  // Process sessions with their commands
  const processedSessions = userSessions.map((session) =>
    processSession(session, commandUsage, commands),
  );

  return {
    totalTimePlayed: convertMillisecondsToTime(totalTimePlayedMs),
    totalSessionsPlayed: userSessions.length,
    averageSessionDuration:
      userSessions.length === 0
        ? { hours: 0, minutes: 0 }
        : convertMillisecondsToTime(totalTimePlayedMs / userSessions.length),
    sessions: processedSessions,
  };
}
