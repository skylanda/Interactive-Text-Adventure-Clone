import { Session } from "../repository/sessions";
import { CommandsList } from "../repository/commands";
import { CommandUsageList } from "../repository/command-usage";
import { CommandsUsed, SessionPlayed } from "./types";
import { calculateTimeSpent, convertMillisecondsToTime } from "./utils";

/**
 * Processes command usage data for a specific session
 * @param commandUsage - List of all command usage records
 * @param commands - List of available commands
 * @param sessionId - ID of the session to process
 * @returns Array of commands used during the session, sorted by timestamp
 */
export const processCommandUsage = (
  commandUsage: CommandUsageList,
  commands: CommandsList,
  sessionId: number,
): CommandsUsed[] => {
  return commandUsage
    .filter((usage) => usage.sessionId === sessionId)
    .map((usage) => {
      const command = commands.find((c) => c.id === usage.commandId);
      return {
        name: command?.name ?? "Unknown Command",
        description: command?.description ?? "Command not found",
        timestamp: usage.timestamp,
      };
    })
    .sort(
      (a, b) =>
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
    );
};

/**
 * Processes a single gaming session to extract timing and command usage information
 * @param session - Session data to process
 * @param commandUsage - List of all command usage records
 * @param commands - List of available commands
 * @returns Processed session with time spent and commands used
 */
export const processSession = (
  session: Session,
  commandUsage: CommandUsageList,
  commands: CommandsList,
): SessionPlayed => {
  const timeSpent = convertMillisecondsToTime(
    calculateTimeSpent(session.startTime, session.endTime),
  );
  const sessionCommands = processCommandUsage(
    commandUsage,
    commands,
    session.id,
  );

  return {
    startTime: session.startTime,
    endTime: session.endTime,
    timeSpent,
    commandsUsed: sessionCommands,
  };
};
