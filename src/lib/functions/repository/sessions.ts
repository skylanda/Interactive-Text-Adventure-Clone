import { database } from "@/firebase";
import { ref, get } from "firebase/database";

export type Session = {
  id: number;
  endTime: string;
  startTime: string;
  userId: string;
};

type SessionsList = Session[];

export function getSessions(): Promise<SessionsList> {
  const sessionsRef = ref(database, "sessions");
  return get(sessionsRef).then((snapshot) => {
    if (snapshot.exists()) {
      const sessions = snapshot.val() as SessionsList;
      return sessions.sort(
        (a, b) =>
          new Date(b.startTime).getTime() - new Date(a.startTime).getTime(),
      );
    }
    return [];
  });
}
