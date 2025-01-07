"use client";

import { useEffect, useState, useRef } from "react";
import { fetchGameData, GameData } from "../../app/gamelogic/gameLogic";
import { seedData } from "../../app/gamelogic/uploadGameData";
import { ChangeAudioSpeedBtn } from "./change-audio-speed-btn";
import { Help } from "./help-modal";
import ProtectedRoute from "../auth/ProtectedRoute";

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
  recognition.onresult = (event: SpeechRecognitionEvent) => {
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

  const [userInputDialog, setUserInputDialog] = useState<boolean>(false);
  const [dialogContent, setDialogContent] = useState<string>("");

  // Array of playback rate options
  const playbackRateOptions = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
  // State to store the playback rate
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  // State to control loading state
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Effect to initialize game data when the game starts
  useEffect(() => {
    if (!isGameStarted) return;

    const initializeGame = async () => {
      setIsLoading(true);
      try {
        await seedData();
        await new Promise((resolve) => setTimeout(resolve, 100)); // Ensure loading state is visible
        await fetchGameData((data) => {
          console.log("Game data received:", data);
          setGameData(data);
          setCurrentSceneIndex(0);
          setIsLoading(false);
        });
      } catch (error) {
        console.error("Error initializing game:", error);
        setIsLoading(false);
      }
    };

    initializeGame();
  }, [isGameStarted]);

  // Function to play the next scene
  const playNextScene = () => {
    if (gameData.length > 0 && currentSceneIndex < gameData.length - 1) {
      if (!gameData[currentSceneIndex].userInput) {
        setCurrentSceneIndex(currentSceneIndex + 1);
        setTimeout(() => {
          audioRef.current?.play();
        }, 100);
      } else {
        setUserInputDialog(true);
        setDialogContent(gameData[currentSceneIndex].transcription);
      }
    }
  };

  // Function to handle input change
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(event.target.value);
  };

  // Function to handle send button click
  const handleSendClick = () => {
    const command = userInput.toLowerCase().trim();
    
    switch (command) {
      case "yell":
        updateGamePath("yell");
        setUserInputDialog(false);
        break;
      case "search":
        updateGamePath("search");
        setUserInputDialog(false);
        break;
      case "faster":
        const fasterIdx = playbackRateOptions.indexOf(playbackRate);
        if (fasterIdx < playbackRateOptions.length - 1) {
          setPlaybackRate(playbackRateOptions[fasterIdx + 1]);
        }
        break;
      case "slower":
        const slowerIdx = playbackRateOptions.indexOf(playbackRate);
        if (slowerIdx > 0) {
          setPlaybackRate(playbackRateOptions[slowerIdx - 1]);
        }
        break;
      case "repeat":
        if (audioRef.current) {
          audioRef.current.currentTime = 0;
          audioRef.current.play();
        }
        break;
      case "exit":
        setIsGameStarted(false);
        setCurrentSceneIndex(0);
        break;
      default:
        if (userInputDialog) {
          setDialogContent("Invalid Input, choose between yell or search");
        }
    }
    setUserInput("");
  };

  const updateGamePath = (choice: "yell" | "search") => {
    if (choice === "yell") {
      // Keep only yell path scenes (8,9,10,11)
      const yellPath = gameData.filter((item) =>
        [8, 9, 10, 11].includes(item.scene),
      );
      // Find the index of scene 8 in the filtered array
      const startIndex = yellPath.findIndex((item) => item.scene === 8);
      setGameData(yellPath);
      setCurrentSceneIndex(startIndex);
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.src = yellPath[startIndex].audio;
          audioRef.current.play();
        }
      }, 100);
    } else if (choice === "search") {
      // Keep only search path scenes (6,7,10,11)
      const searchPath = gameData.filter((item) =>
        [6, 7, 10, 11].includes(item.scene),
      );
      // Find the index of scene 6 in the filtered array
      const startIndex = searchPath.findIndex((item) => item.scene === 6);
      setGameData(searchPath);
      setCurrentSceneIndex(startIndex);
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.src = searchPath[startIndex].audio;
          audioRef.current.play();
        }
      }, 100);
    }
  };

  // Effect to handle audio play end event
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.playbackRate = playbackRate;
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

  // Effect to update audio playback rate when chosen playbackRate changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  // Render audio element separately for better control
  const renderAudioElement = (scene: GameData) => {
    return (
      <audio
        ref={audioRef}
        controls
        className="mt-2 w-full"
        autoPlay
        data-testid="game-audio"
      >
        <source src={scene.audio} type="audio/mp3" />
        Your browser does not support the audio element.
      </audio>
    );
  };

  return (
    <main className="flex min-h-screen flex-col items-center bg-gray-900 p-4">
      {!isGameStarted ? (
        // Start screen with title and button
        <div className="flex min-h-screen flex-col items-center justify-center">
          <h1 className="mb-8 text-4xl font-extrabold tracking-tight text-white">
            Welcome to Confinement
          </h1>
          <button
            className="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
            onClick={() => setIsGameStarted(true)}
          >
            Start Game
          </button>
        </div>
      ) : (
        // Game screen - now takes up full width/height
        <div className="relative flex h-[90vh] w-full max-w-4xl flex-col justify-between rounded-md border bg-gray-800 p-4 shadow-lg">
          <div className="absolute right-4 top-4 flex items-center">
            <ChangeAudioSpeedBtn
              playbackRateOptions={playbackRateOptions}
              playbackRate={playbackRate}
              setPlaybackRate={setPlaybackRate}
            />
            <Help />
          </div>
          <div
            className="mb-4 flex-grow overflow-y-auto"
            style={{ maxHeight: "800px" }}
            data-testid="game-content"
          >
            {gameData.slice(0, currentSceneIndex + 1).map((scene, index) => (
              <div key={index} className="mb-4 flex flex-row items-start">
                <div className="flex-shrink-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-400 sm:h-10 sm:w-10">
                    <span className="font-bold text-white">A</span>
                  </div>
                </div>
                <div className="ml-3 max-w-xs rounded-lg bg-blue-600 p-3 text-left text-white sm:ml-4 sm:max-w-md sm:p-4">
                  <p className="text-sm sm:text-base">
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
                  </audio>
                </div>
              </div>
            ))}
            {/* Inline Dialog Box */}
            {userInputDialog && (
              <div className="mt-4 rounded-lg border bg-gray-200 p-4 shadow-lg dark:border-gray-600 dark:bg-gray-700">
                <div className="dark:text-white">
                  <h3 className="mb-2 text-lg font-semibold">Input Required</h3>
                  <p className="mb-4 text-gray-500 dark:text-gray-300">
                    {dialogContent}
                  </p>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      className="rounded bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600"
                      onClick={() => setUserInputDialog(false)}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
            <button
              className={`w-full rounded px-4 py-2 font-semibold text-white sm:w-auto ${
                isListening ? "bg-red-700" : "bg-red-500 hover:bg-red-700"
              }`}
              onClick={() => setIsListening(!isListening)}
              data-testid="mic-button"
            >
              {isListening ? "Stop" : "Mic"}
            </button>
            <input
              type="text"
              value={userInput}
              onChange={handleInputChange}
              placeholder="Enter your response here"
              className="w-full rounded-md p-2 dark:text-white  sm:mr-4 sm:w-auto sm:flex-grow"
              data-testid="user-input"
            />
            <button
              className="w-full rounded bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-700 sm:w-auto"
              onClick={handleSendClick}
              data-testid="send-button"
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
