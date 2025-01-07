import { ref, onValue } from "firebase/database";
import { database } from "../../firebase";

// Define the structure for game data used throughout the application
export interface GameData {
  id: string; // Unique identifier for each game scene
  scene: number; // Numeric identifier of the scene
  audio: string; // URL to the audio file for the scene
  transcription: string; // Text transcription of the audio
  userInput?: boolean;
}

// Function to fetch game data from Firebase Realtime Database
export const fetchGameData = (callback: (data: GameData[]) => void): void => {
  // Reference to the 'game' node in the Firebase database
  const gameRef = ref(database, "game");

  // Listen for value changes at the specified reference
  onValue(gameRef, (snapshot) => {
    const data = snapshot.val(); // Extract data from the snapshot
    if (data) {
      // Map the data to an array of GameData objects
      const formattedData: GameData[] = Object.keys(data).map((key) => ({
        id: key,
        scene: data[key].scene,
        audio: data[key].audio,
        transcription: data[key].transcription,
        userInput: data[key].userInput,
      }));
      callback(formattedData); // Invoke callback with the formatted data
    } else {
      callback([]); // Invoke callback with an empty array if no data exists
    }
  });
};
