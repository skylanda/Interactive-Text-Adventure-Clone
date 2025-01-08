"use client";

import { useEffect, useState, useRef } from "react";
import { fetchGameData, GameData } from "../../app/gamelogic/gameLogic";
import { seedData } from "../../app/gamelogic/uploadGameData";
import { GameStatisticsTracker } from "../../lib/functions/statistics/track-game-statistics";
import { ChangeAudioSpeedBtn } from "./change-audio-speed-btn";
import { Help } from "./help-modal";
import { ChangeVolumeSlider } from "./change-volume-slider";
import ProtectedRoute from "../auth/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";

const Home = () => {
  // State to hold the current user
  const { user } = useAuth();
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

  // Add to existing state declarations
  const [statsTracker, setStatsTracker] =
    useState<GameStatisticsTracker | null>(null);
  // Array of playback rate options
  const playbackRateOptions = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
  // State to store the playback rate
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  // State to control loading state
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Add a new state for volume
  const [volume, setVolume] = useState<number>(1); // Default volume is 100%

  // Add a function to handle volume changes
  const handleVolumeChange = (newVolume: number) => {
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
    setVolume(newVolume);
  };

  // Effect to initialize game data when the game starts
  useEffect(() => {
    if (!isGameStarted) return;

    const initializeGame = async () => {
      // Initialize statistics tracker when game starts
      const tracker = new GameStatisticsTracker(user.uid);
      setStatsTracker(tracker);

      // Existing game initialization code
      await seedData();
      fetchGameData((data) => {
        setGameData(data);
      });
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

    // Clean up function to end session when game ends
    return () => {
      if (statsTracker) {
        statsTracker.endSession();
      }
    };
  }, [isGameStarted]);

  // Handle cleanup when component unmounts or user leaves
  useEffect(() => {
    return () => {
      // End session when component unmounts
      if (statsTracker && isGameStarted) {
        statsTracker.endSession();
      }
    };
  }, [statsTracker, isGameStarted]);

  // Function to play the next scene
  const playNextScene = () => {
    if (gameData.length > 0 && currentSceneIndex < gameData.length - 1) {
      if (gameData[currentSceneIndex].userInput == false) {
        setCurrentSceneIndex(currentSceneIndex + 1);
        setTimeout(() => {
          audioRef.current?.play();
        }, 100);
      } else {
        setUserInputDialog(true);
        setDialogContent(gameData[currentSceneIndex].transcription);
      }
    } else if (currentSceneIndex === gameData.length - 1) {
      // Game has reached the end
      handleGameComplete();
    }
  };

  // Function to handle input change
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(event.target.value);
  };

  // Function to handle send button click
  const handleSendClick = async () => {
    if (userInput.toLowerCase().trim() == "yell") {
      // Track the "yell" command (assuming commandId 6 for yell)
      await statsTracker?.trackCommandUsage(6);
      updateGamePath("yell");
      setUserInputDialog(false);
    } else if (userInput.toLowerCase().trim() == "search") {
      // Track the "search" command (assuming commandId 5 for search)
      await statsTracker?.trackCommandUsage(5);
      updateGamePath("search");
      setUserInputDialog(false);
    } else if (userInput.toLowerCase().trim() == "repeat") {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    } else if (userInput.toLowerCase().trim() == "faster") {
      // Increase playback rate to the next value in the playbackRateOptions array
      const idx = playbackRateOptions.indexOf(playbackRate);
      if (idx < playbackRateOptions.length - 1) {
        setPlaybackRate(playbackRateOptions[idx + 1]);
      }
    } else if (userInput.toLowerCase().trim() == "slower") {
      // Decrease playback rate to the previous value in the playbackRateOptions array
      const idx = playbackRateOptions.indexOf(playbackRate);
      if (idx > 0) {
        setPlaybackRate(playbackRateOptions[idx - 1]);
      }
    } else if (userInput.toLowerCase().trim().startsWith("volume ")) {
      const vol = parseFloat(userInput.split(" ")[1]);
      if (!isNaN(vol) && vol >= 0 && vol <= 1) {
        handleVolumeChange(vol);
      } else {
        setDialogContent(
          "Invalid volume. Please enter a value between 0 and 1.",
        );
      }
    } else if (userInput.toLowerCase().trim().startsWith("restart")) {
      setCurrentSceneIndex(0);
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play();
        }
      }, 100);
    }
    if (userInput.toLowerCase().trim() === "quieter") {
      const newVolume = Math.max(0, volume - 0.2); // Decrease volume by 20%
      handleVolumeChange(newVolume);
    } else if (userInput.toLowerCase().trim() === "louder") {
      const newVolume = Math.min(1, volume + 0.2); // Increase volume by 20%
      handleVolumeChange(newVolume);
    } else {
      setDialogContent("Invalid Input, choose between yell, search, or repeat");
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

  // Add tracking to other command functions
  const handleEndGame = async () => {
    // Track the end game command (commandId 0)
    await statsTracker?.trackCommandUsage(0);
    await statsTracker?.endSession();
    // Your existing end game logic
  };

  // Add a function to handle game completion
  const handleGameComplete = async () => {
    if (statsTracker) {
      await statsTracker?.trackCommandUsage(0); // Track end game command
      await statsTracker?.endSession();
      setIsGameStarted(false);
    }
  };
  // Effect to update audio playback rate when chosen playbackRate changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  // Ensure the useEffect hook that updates the audio element's volume is correctly implemented
  useEffect(() => {
    const audios = document.querySelectorAll("audio");
    audios.forEach((audio) => {
      audio.volume = volume;
    });
  }, [volume]);

  return (
    <main className="flex min-h-screen flex-col items-center p-4">
      {!isGameStarted ? (
        // Start screen with title and button
        <div className="flex min-h-screen flex-col items-center justify-center text-center">
          <h1 className="mb-8 text-4xl font-extrabold tracking-tight">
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
        <div className="relative flex h-[90vh] w-full max-w-4xl flex-col justify-between rounded-md border p-4 shadow-lg">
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
                  <p className="text-sm sm:text-base">{scene.transcription}</p>
                  <audio
                    key={index}
                    ref={index === currentSceneIndex ? audioRef : null}
                    controls
                    className="mt-2 w-full"
                    autoPlay={index === currentSceneIndex}
                    onLoadedMetadata={(e) => (e.currentTarget.volume = volume)}
                    data-testid="game-audio"
                  >
                    <source src={scene.audio} type="audio/mp3" />
                  </audio>
                </div>
              </div>
            ))}
            {/* Inline Dialog Box */}
            {userInputDialog && (
              <div className="mt-4 rounded-lg border bg-gray-200 p-4 shadow-lg dark:bg-transparent">
                <div>
                  <h3 className="mb-2 text-lg font-semibold">Input Required</h3>
                  <p className="mb-4">{dialogContent}</p>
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
              className="w-full rounded-md p-2 sm:mr-4 sm:w-auto sm:flex-grow"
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
          <ChangeVolumeSlider volume={volume} setVolume={setVolume} />
        </div>
      )}
    </main>
  );
};

export default Home;
