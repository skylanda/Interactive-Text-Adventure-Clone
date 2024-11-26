import { ref, set, get } from "firebase/database";
import { database } from "../../firebase";

export const seedData = async (): Promise<void> => {
  const gameRef = ref(database, "game");

  const snapshot = await get(gameRef);
  if (snapshot.exists()) {
    console.log("Game data already exists in the database. Skipping seed.");
    return;
  }

  const initialData = {
    1: {
      scene: 1,
      audio: "/scene1/Intro.mp3", // Path to Intro.mp3
      transcription: "Welcome to the game. This is the introduction scene.",
    },
    2: {
      scene: 2,
      audio: "/scene1/AlarmPrison.mp3", // Path to AlarmPrison.mp3
      transcription: "The alarm is ringing in the prison. What will you do?",
    },
    3: {
      scene: 3,
      audio: "/scene1/PoliceSiren.mp3", // Path to PoliceSiren.mp3
      transcription: "The police sirens are blaring as the chase begins.",
    },
  };

  await set(gameRef, initialData);
  console.log("Game data seeded successfully.");
};
