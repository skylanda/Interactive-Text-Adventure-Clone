import { ref, set } from "firebase/database";
import { database } from "../../firebase";

/**
 * Function to add game data to Firebase Realtime Database
 * @param data - The game data to insert
 */
export const addGameData = async (data: Record<string, any>): Promise<void> => {
  try {
    const gameRef = ref(database, "game");
    await set(gameRef, data);
    console.log("Game data successfully added to Firebase!");
  } catch (error) {
    console.error("Error adding game data:", error);
  }
};
