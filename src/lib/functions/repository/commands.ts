import { database } from "@/firebase";
import { ref, get } from "firebase/database";

export type Command = {
  id: number;
  name: string;
  description: string;
  sceneId: number | undefined;
};

export type CommandsList = Command[];

export function getCommands(): Promise<CommandsList> {
  const commandsRef = ref(database, "commands");
  return get(commandsRef).then((snapshot) => {
    if (snapshot.exists()) {
      return snapshot.val() as CommandsList;
    }
    return [];
  });
}
