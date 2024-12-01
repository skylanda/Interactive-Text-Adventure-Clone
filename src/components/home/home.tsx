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

  // Function to handle user input
  const handleUserInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.target.value;
    setUserInput(input);
    console.log('User Input:', input);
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
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-900">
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
        <div className="w-full max-w-2xl rounded-md border bg-gray-800 p-6 shadow-lg flex flex-col justify-between h-[600px]">
          <div className="flex-grow overflow-y-auto mb-4" style={{ maxHeight: '800px' }}>
            {gameData.slice(0, currentSceneIndex + 1).map((scene, index) => (
              <div
                key={index}
                className="flex items-start mb-6 flex-row"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-purple-400 flex items-center justify-center">
                    <span className="text-white font-bold">A</span>
                  </div>
                </div>
                <div className="ml-4 p-4 rounded-lg max-w-xs bg-blue-600 text-white text-left">
                  <p className="text-md font-semibold mb-2">{scene.transcription}</p>
                  <audio
                    key={index}
                    ref={index === currentSceneIndex ? audioRef : null}
                    controls
                    className="w-full mt-2"
                    autoPlay={index === currentSceneIndex}
                  >
                    <source src={scene.audio} type="audio/mp3" />
                    Your browser does not support the audio element.
                  </audio>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center mt-4 justify-end">
            <input
              type="text"
              value={userInput}
              onChange={handleUserInput}
              placeholder="Enter your response here"
              className="flex-grow rounded-md p-2 text-black mr-4"
            />
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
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
