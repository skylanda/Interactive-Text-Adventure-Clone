import { ref, onValue } from "firebase/database";
import { database } from "../../firebase";

export interface GameData {
  id: string;
  scene: number;
  audio: string;
  transcription: string;
}

export const fetchGameData = (callback: (data: GameData[]) => void): void => {
  const gameRef = ref(database, "game");

  onValue(gameRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      const formattedData: GameData[] = Object.keys(data).map((key) => ({
        id: key,
        scene: data[key].scene,
        audio: data[key].audio,
        transcription: data[key].transcription,
      }));
      callback(formattedData);
    } else {
      callback([]);
    }
  });
};
