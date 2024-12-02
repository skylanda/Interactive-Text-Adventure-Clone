"use client";

import { useEffect, useState, useRef } from "react";
import { fetchGameData, GameData } from "../../app/gamelogic/gameLogic";
import { seedData } from "../../app/gamelogic/uploadGameData";

const Home = () => {
  // State to hold the game data array
  const [gameData, setGameData] = useState<GameData[]>([]);
  // State to track the current scene index
  const [currentSceneIndex, setCurrentSceneIndex] = useState<number>(0);
  // State to control the start of the game
  const [isGameStarted, setIsGameStarted] = useState<boolean>(false);
  // State to store user's input
  const [userInput, setUserInput] = useState<string>("");
  // Ref to access the audio element
  const audioRef = useRef<HTMLAudioElement | null>(null);
  // State to track speech recognition
  const [isListening, setIsListening] = useState(false);
  // Speech recognition object
  const speechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new speechRecognition();

  // Configure speech recognition
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = "en-US";

  // Handle the result event of speech recognition
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.trim();
    setUserInput(transcript);
    setIsListening(false);
  };

  // Start and stop speech recognition
  useEffect(() => {
    if (isListening) {
      recognition.start();
    } else {
      recognition.stop();
    }

    return () => recognition.stop();
  }, [isListening]);

  // Effect to initialize game data when the game starts
  useEffect(() => {
    if (!isGameStarted) return;

    const initializeGame = async () => {
      // Seed the database with initial data if not present
      await seedData();
      // Fetch game data from the database
      fetchGameData((data) => {
        setGameData(data);
      });
    };

    initializeGame();
  }, [isGameStarted]);

  // Function to play the next scene
  const playNextScene = () => {
    if (gameData.length > 0 && currentSceneIndex < gameData.length - 1) {
      setCurrentSceneIndex(currentSceneIndex + 1);
      setTimeout(() => {
        audioRef.current?.play();
      }, 100);
    }
  };

  // Effect to handle audio play end event
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const handleEnded = () => {
        playNextScene();
      };
      audio.addEventListener("ended", handleEnded);
      return () => {
        audio.removeEventListener("ended", handleEnded);
      };
    }
  }, [currentSceneIndex, gameData]);

  // Determine the current scene based on the index
  const currentScene = gameData[currentSceneIndex] || null;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 p-8">
      <h1 className="mb-8 text-4xl font-extrabold tracking-tight text-white">
        Confinement
      </h1>
      {!isGameStarted ? (
        // Button to start the game
        <button
          className="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
          onClick={() => setIsGameStarted(true)}
        >
          Start Game
        </button>
      ) : (
        // Display the conversation style scenes
        <div className="flex h-[600px] w-full max-w-2xl flex-col justify-between rounded-md border bg-gray-800 p-6 shadow-lg">
          <div
            className="mb-4 flex-grow overflow-y-auto"
            style={{ maxHeight: "800px" }}
          >
            {gameData.slice(0, currentSceneIndex + 1).map((scene, index) => (
              <div key={index} className="mb-6 flex flex-row items-start">
                <div className="flex-shrink-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-400">
                    <span className="font-bold text-white">A</span>
                  </div>
                </div>
                <div className="ml-4 max-w-xs rounded-lg bg-blue-600 p-4 text-left text-white">
                  <p className="text-md mb-2 font-semibold">
                    {scene.transcription}
                  </p>
                  <audio
                    key={index}
                    ref={index === currentSceneIndex ? audioRef : null}
                    controls
                    className="mt-2 w-full"
                    autoPlay={index === currentSceneIndex}
                  >
                    <source src={scene.audio} type="audio/mp3" />
                    Your browser does not support the audio element.
                  </audio>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-end">
            <button
              className={`rounded bg-red-500 px-4 py-2 font-semibold text-white hover:bg-red-700 ${isListening ? "bg-red-700" : "bg-red-500"}`}
              onClick={() => setIsListening(!isListening)}
            >
              {isListening ? "Stop" : "Mic"}
            </button>
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Enter your response here"
              className="mr-4 flex-grow rounded-md p-2 text-black"
            />
            <button
              className="rounded bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-700"
              onClick={() => {
                if (userInput.trim()) {
                  setUserInput("");
                  playNextScene();
                }
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </main>
  );
};

export default Home;
