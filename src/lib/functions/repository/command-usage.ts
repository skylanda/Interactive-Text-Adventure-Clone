import { database } from "@/firebase";
import { ref, get } from "firebase/database";

export type CommandUsage = {
  id: number;
  commandId: number;
  sessionId: number;
  timestamp: string;
  sceneId: number | null | undefined;
};

export type CommandUsageList = CommandUsage[];

export function getCommandUsage(): Promise<CommandUsageList> {
  const commandUsageRef = ref(database, "command_usage");
  return get(commandUsageRef).then((snapshot) => {
    if (snapshot.exists()) {
      return snapshot.val() as CommandUsageList;
    }
    return [];
  });
}
