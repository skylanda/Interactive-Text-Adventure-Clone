import { Command } from "../repository/commands";
import { CommandUsage } from "../repository/command-usage";
import { CommandUsageSummary } from "./types";
import { Session } from "../repository/sessions";

/**
 * Process command usage data to create a summary grouped by scene
 * @param commands - List of all available commands
 * @param userCommandUsage - List of command usage instances for the user
 * @param userId - ID of the user to filter command usage for
 * @returns Array of command usage summaries grouped by scene
 */
export function processCommandUsageSummary(
  sessions: Session[],
  commands: Command[],
  userCommandUsage: CommandUsage[],
  userId: string,
): CommandUsageSummary[] {
  // First filter command usage by user's sessions
  const userSpecificUsage = userCommandUsage.filter((usage) => {
    const session = sessions.find((s) => s.id === usage.sessionId);
    return session && session.userId === userId;
  });

  // If no usage found for this user, return empty array
  if (userSpecificUsage.length === 0) {
    return [];
  }

  // Get the scenes that the user has actually used commands in
  const userCommandScenes = new Set(
    userSpecificUsage
      .map((usage) => {
        const command = commands.find((cmd) => cmd.id === usage.commandId);
        return command?.sceneId;
      })
      .filter((sceneId): sceneId is number => sceneId != null),
  );

  // Process only the scenes where the user has used commands
  return Array.from(userCommandScenes).map((sceneId) => {
    const sceneCommands = commands
      .filter((command) => command.sceneId === sceneId)
      .map((command) => {
        const usageCount = userSpecificUsage.filter(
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
