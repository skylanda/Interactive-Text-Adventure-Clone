import { Command } from "../repository/commands";
import { CommandUsage } from "../repository/command-usage";
import { CommandUsageSummary } from "./types";
import { Session } from "../repository/sessions";

/**
 * Process command usage data to create a summary grouped by scene
 * @param sessions - List of all sessions
 * @param commands - List of all available commands
 * @param commandUsage - List of command usage instances
 * @param userId - Optional ID of the user to filter command usage for. If not provided, returns global statistics
 * @returns Array of command usage summaries grouped by scene
 */
export function processCommandUsageSummary(
  sessions: Session[],
  commands: Command[],
  commandUsage: CommandUsage[],
  userId?: string | null,
): CommandUsageSummary[] {
  // Filter command usage by user if userId is provided
  const filteredUsage = userId
    ? commandUsage.filter((usage) => {
        const session = sessions.find((s) => s.id === usage.sessionId);
        return session && session.userId === userId;
      })
    : commandUsage;

  // If no usage found, return empty array
  if (filteredUsage.length === 0) {
    return [];
  }

  // Get all scenes that have had commands used in them
  const commandScenes = new Set(
    filteredUsage
      .map((usage) => {
        const command = commands.find((cmd) => cmd.id === usage.commandId);
        return command?.sceneId;
      })
      .filter((sceneId): sceneId is number => sceneId != null),
  );

  // Process all scenes where commands have been used
  return Array.from(commandScenes).map((sceneId) => {
    const sceneCommands = commands
      .filter((command) => command.sceneId === sceneId)
      .map((command) => {
        const usageCount = filteredUsage.filter(
          (usage) => usage.commandId === command.id,
        ).length;
        return usageCount > 0
          ? {
              name: command.name,
              description: command.description,
              count: usageCount,
            }
          : null;
      })
      .filter((cmd): cmd is NonNullable<typeof cmd> => cmd !== null);

    return {
      sceneID: sceneId,
      commands: sceneCommands,
    };
  });
}

/**
 * Process command usage data for a specific user
 */
export function processUserCommandUsageSummary(
  sessions: Session[],
  commands: Command[],
  commandUsage: CommandUsage[],
  userId: string,
): CommandUsageSummary[] {
  return processCommandUsageSummary(sessions, commands, commandUsage, userId);
}

/**
 * Process command usage data globally across all users
 */
export function processGlobalCommandUsageSummary(
  sessions: Session[],
  commands: Command[],
  commandUsage: CommandUsage[],
): CommandUsageSummary[] {
  return processCommandUsageSummary(sessions, commands, commandUsage);
}
