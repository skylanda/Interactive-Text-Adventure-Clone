/**
 * Represents a command used during a game session
 */
export type CommandsUsed = {
  name: string;
  description: string;
  timestamp: string;
};

/**
 * Represents a single gaming session played by a user
 */
export type SessionPlayed = {
  startTime: string;
  endTime: string;
  timeSpent: TimePlayed;
  commandsUsed: CommandsUsed[];
};

/**
 * Collection of gaming sessions that a user has played
 */
export type SessionsPlayed = SessionPlayed[];

/**
 * Represents the time spent in hours and minutes
 */
export type TimePlayed = {
  hours: number;
  minutes: number;
};

export type CommandUsageSummary = {
  sceneID: number;
  commands: {
    name: string;
    description: string;
    count: number;
  }[];
};

/**
 * Comprehensive statistics about a user's gaming activity
 */
export interface UserStatistics {
  totalTimePlayed: TimePlayed;
  totalSessionsPlayed: number;
  averageSessionDuration: TimePlayed;
  sessions: SessionsPlayed;
  commandUsageSummary: CommandUsageSummary[];
}

/**
 * Comressive statistics about all users' gaming activity
 */
export interface GlobalStatistics {
  totalTimePlayed: TimePlayed;
  totalSessionsPlayed: number;
  averageSessionDuration: TimePlayed;
  commandUsageSummary: CommandUsageSummary[];
}
