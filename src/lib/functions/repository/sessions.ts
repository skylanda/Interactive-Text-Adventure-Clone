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
      const sessionsObj = snapshot.val();
      const sessions = Object.values(sessionsObj) as Session[];
      return sessions.sort(
        (a, b) =>
          new Date(b.startTime).getTime() - new Date(a.startTime).getTime(),
      );
    }
    return [] as SessionsList;
  });
}
