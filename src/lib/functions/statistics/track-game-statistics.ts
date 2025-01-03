import { ref, set, get, child } from 'firebase/database';
import { database } from '../../../firebase';

interface CommandUsage {
  commandId: number;
  sessionId: number;
  timestamp: string;
}

export class GameStatisticsTracker {
  private userId: string;
  private sessionId: number;
  private sessionStartTime: Date;

  constructor(userId: string) {
    this.userId = userId;
    this.sessionStartTime = new Date();
    this.initializeSession();
  }

  private async initializeSession() {
    // Get the next available session ID
    const sessionsRef = ref(database, 'sessions');
    const snapshot = await get(sessionsRef);
    this.sessionId = snapshot.exists() ? Object.keys(snapshot.val()).length : 0;

    // Create new session with sequential ID
    await set(ref(database, `sessions/${this.sessionId}`), {
      id: this.sessionId,
      userId: this.userId,
      startTime: this.sessionStartTime.toISOString(),
      endTime: null
    });
  }

  async trackCommandUsage(commandId: number) {
    // Get the next available command usage ID
    const commandUsageRef = ref(database, 'command_usage');
    const snapshot = await get(commandUsageRef);
    const nextId = snapshot.exists() ? Object.keys(snapshot.val()).length : 0;

    // Create new command usage with sequential ID
    await set(ref(database, `command_usage/${nextId}`), {
      commandId,
      sessionId: this.sessionId,
      timestamp: new Date().toISOString()
    });
  }

  async endSession() {
    await set(ref(database, `sessions/${this.sessionId}/endTime`), 
      new Date().toISOString()
    );
  }
} 