"use client";

import { useEffect, useState, useRef } from "react";
import { fetchGameData, GameData } from "../../app/gamelogic/gameLogic";
import { seedData } from "../../app/gamelogic/uploadGameData";

const Home = () => {
  const [gameData, setGameData] = useState<GameData[]>([]);
  const [currentSceneIndex, setCurrentSceneIndex] = useState<number>(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const initializeGame = async () => {
      await seedData();

      fetchGameData((data) => {
        setGameData(data);
      });
    };

    initializeGame();
  }, []);

  const playNextScene = () => {
    if (gameData.length > 0 && currentSceneIndex < gameData.length - 1) {
      setCurrentSceneIndex(currentSceneIndex + 1);
      setTimeout(() => {
        audioRef.current?.play();
      }, 100);
    }
  };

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

  const currentScene = gameData[currentSceneIndex] || null;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="mb-8 scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
        Confinement
      </h1>

      {currentScene ? (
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
        <p>Loading...</p>
      )}
    </main>
  );
};

export default Home;
