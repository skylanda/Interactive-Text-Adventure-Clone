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
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="mb-8 text-4xl font-extrabold tracking-tight">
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
      ) : currentScene ? (
        // Display the current scene
        <div className="w-full max-w-2xl rounded-md border bg-white p-6 text-center shadow-lg">
          <h3 className="mb-4 text-2xl font-semibold">
            Scene {currentScene.scene}
          </h3>
          <audio
            key={currentSceneIndex}
            ref={audioRef}
            controls
            className="mb-4 w-full"
            autoPlay
          >
            <source src={currentScene.audio} type="audio/mp3" />
            Your browser does not support the audio element.
          </audio>
          <p className="text-lg text-gray-700">{currentScene.transcription}</p>
        </div>
      ) : (
        // Display loading message while data is being fetched
        <p>Loading...</p>
      )}
    </main>
  );
};

export default Home;
