import { ref, set, get } from "firebase/database";
import { database } from "../../firebase";

// Function to seed initial game data into Firebase database
export const seedData = async (): Promise<void> => {
  // Reference to the 'game' node in the Firebase database
  const gameRef = ref(database, "game");

  // Check if the game data already exists
  // const snapshot = await get(gameRef);
  // if (snapshot.exists()) {
  //   // Log a message and exit if data already exists, to avoid overwriting
  //   console.log("Game data already exists in the database. Skipping seed.");
  //   return;
  // }

  // Define the initial game data
  // Each scene has an ID, audio file path, and a transcription text
  const initialData = {
    1: {
      scene: 1,
      audio: "/Intro/PoliceSiren.mp3",
      transcription: "*Police Sirens*",
      userInput: false,
    },
    2: {
      scene: 2,
      audio: "/Intro/Intro.mp3",
      transcription:
        "You are a wrongfully imprisoned tech specialist, and your only chance at freedom comes when a prison riot creates chaos. Teaming up with your cellmate, Alex—a resourceful and quick-witted hacker—you must navigate the facility, solve puzzles, and make split-second decisions to escape. However, the choices you make determine whether you succeed, fail, or face unforeseen consequences.",
        userInput: false,
    },
    3: {
      scene: 3,
      audio: "/Intro/AlarmPrison.mp3",
      transcription: "*Prison Alarm*",
      userInput: false,
    },

    4: {
      scene: 4,
      audio: "/Scene1/GuardsDistracted(1).mp3",
      transcription:"Most of the guards are distracted, we can escape mate",
      userInput: false,
    },

    5: {
      scene: 5,
      audio: "/Scene1/SearchYell(2).mp3",
      transcription:"We can \"search\" the room for something, or we can \"yell\" for help! What do you reckon?",
      userInput: true,
      
    },

    // Search audio clips

    6: {
      scene: 6,
      audio: "/Scene1/Searching(1).mp3",
      transcription:"**Searching the room**",
      userInput: false,
    },

    7: {
      scene: 7,
      audio: "/Scene1/Wire(2).mp3",
      transcription:"Nice! This wire can help us pick the lock!",
      userInput: false,
      
    },
    
    // Yell Audio Clips

    8: {
      scene: 8,
      audio: "/Scene1/OpenTheDoor(1).mp3",
      transcription:"Open the door someone!",
      userInput: false,
    },

    9: {
      scene: 9,
      audio: "/Scene1/HelpOpenDoor(2).mp3",
      transcription:"Stranger: You two look like you could use some help.",
      userInput: false,
    },

    // final audio clips

    10: {
      scene: 10,
      audio: "/Scene1/jaildoorclose-6173(1).mp3",
      transcription:"**jaildoor opening.**",
      userInput: false,
    },

    11: {
      scene: 11,
      audio: "/Scene1/LetsGetOutOfHere(2).mp3",
      transcription:"Thanks mate! C'mon Lets get out of here.",
      userInput: false,
    },








  };

  // Write the initial data to the Firebase database
  await set(gameRef, initialData);
  // Log a success message
  console.log("Game data seeded successfully.");
};
