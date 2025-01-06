"use client";

import { useEffect, useState, useRef } from "react";
import { fetchGameData, GameData } from "../../app/gamelogic/gameLogic";
import { seedData } from "../../app/gamelogic/uploadGameData";
import { ChangeAudioSpeedBtn } from "./change-audio-speed-btn";
import { ChangeVolumeSlider } from "./change-volume-slider";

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

  const [userInputDialog, setUserInputDialog] = useState<boolean>(false);

  const [dialogContent, setDialogContent] = useState<string>("");

  // Array of playback rate options
  const playbackRateOptions = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
  // State to store the playback rate
  const [playbackRate, setPlaybackRate] = useState<number>(1);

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
      if (gameData[currentSceneIndex].userInput == false) {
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
    if (userInput.toLowerCase().trim() == "yell") {
      updateGamePath("yell");
      setUserInputDialog(false);
    } else if (userInput.toLowerCase().trim() == "search") {
      updateGamePath("search");
      setUserInputDialog(false);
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
    } else if (userInput.toLowerCase().trim() === "quieter") {
      const newVolume = Math.max(0, volume - 0.2); // Decrease volume by 10%
      handleVolumeChange(newVolume);
    } else if (userInput.toLowerCase().trim() === "louder") {
      const newVolume = Math.min(1, volume + 0.2); // Increase volume by 10%
      handleVolumeChange(newVolume);
    } else {
      setDialogContent("Invalid Input, choose between yell or search");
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

  // Ensure the useEffect hook that updates the audio element's volume is correctly implemented
  useEffect(() => {
    const audios = document.querySelectorAll("audio");
    audios.forEach((audio) => {
      audio.volume = volume;
    });
  }, [volume]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 p-8">
      <h1 className="mb-8 text-4xl font-extrabold tracking-tight text-white">
        Confinement
      </h1>

      {/* Tailwind Dialog */}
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
        <div className="relative flex h-[600px] w-full max-w-2xl flex-col justify-between rounded-md border bg-gray-800 p-6 shadow-lg">
          <div className="absolute right-6">
            <ChangeAudioSpeedBtn
              playbackRateOptions={playbackRateOptions}
              playbackRate={playbackRate}
              setPlaybackRate={setPlaybackRate}
            />
          </div>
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
                    onLoadedMetadata={(e) => (e.currentTarget.volume = volume)}
                  >
                    <source src={scene.audio} type="audio/mp3" />
                  </audio>
                </div>
              </div>
            ))}
            {/* Inline Dialog Box */}
            {userInputDialog && (
              <div className="mt-4 rounded-lg border border-gray-600 bg-gray-700 p-4 shadow-lg">
                <div className="text-white">
                  <h3 className="mb-2 text-lg font-semibold">Input Required</h3>
                  <p className="mb-4 text-gray-300">{dialogContent}</p>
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
              onChange={handleInputChange}
              placeholder="Enter your response here"
              className="mr-4 flex-grow rounded-md p-2 text-black"
            />
            <button
              className="rounded bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-700"
              onClick={handleSendClick}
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
