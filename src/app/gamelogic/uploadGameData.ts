import { ref, set, get } from "firebase/database";
import { database } from "../../firebase";

// Function to seed initial game data into Firebase database
export const seedData = async (): Promise<void> => {
  // Reference to the 'game' node in the Firebase database
  const gameRef = ref(database, "game");

  // Check if the game data already exists
  const snapshot = await get(gameRef);
  if (snapshot.exists()) {
    // Log a message and exit if data already exists, to avoid overwriting
    console.log("Game data already exists in the database. Skipping seed.");
    return;
  }

  // Define the initial game data
  // Each scene has an ID, audio file path, and a transcription text
  const initialData = {
    1: {
      scene: 1,
      audio: "/scene1/PoliceSiren.mp3",
      transcription: "*Police Sirens*",
    },
    2: {
      scene: 2,
      audio: "/scene1/Intro.mp3",
      transcription:
        "You are a wrongfully imprisoned tech specialist, and your only chance at freedom comes when a prison riot creates chaos. Teaming up with your cellmate, Alex—a resourceful and quick-witted hacker—you must navigate the facility, solve puzzles, and make split-second decisions to escape. However, the choices you make determine whether you succeed, fail, or face unforeseen consequences.",
    },
    3: {
      scene: 3,
      audio: "/scene1/AlarmPrison.mp3",
      transcription: "*Prison Alarm*",
    },
  };

  // Write the initial data to the Firebase database
  await set(gameRef, initialData);
  // Log a success message
  console.log("Game data seeded successfully.");
};
