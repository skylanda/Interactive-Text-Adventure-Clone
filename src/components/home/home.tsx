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

  const [userInputDialog, setUserInputDialog] = useState<boolean>(false);

  const [dialogContent, setDialogContent] = useState<string>("");

  // Effect to initialize game data when the game starts
  useEffect(() => {
    if (!isGameStarted) return;

    const initializeGame = async () => {
      // Seed the database with initial data if not present
      await seedData();
      // Fetch game data from the database
      fetchGameData((data) => {
        setGameData(data);
        console.log("Game data loaded:", data); // Log game data
      });
    };

    initializeGame();
  }, [isGameStarted]);

  // Function to play the next scene
  const playNextScene = () => {
    console.log("Current scene index:", currentSceneIndex); // Log current scene index
    if (gameData.length > 0 && currentSceneIndex < gameData.length - 1) {
      if(gameData[currentSceneIndex].userInput == false ){ 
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
   
    if (userInput.trim() == "yell") {
      updateGamePath('yell');
      setUserInputDialog(false);
    } else if (userInput.trim() == "search") {
      updateGamePath('search');
      setUserInputDialog(false);
    } else {
      setDialogContent("Invalid Input, choose between yell or search");

    }
    
  };

  
  const updateGamePath = (choice: 'yell' | 'search') => {
    if (choice === 'yell') {
        // Keep only yell path scenes (8,9,10,11)
        const yellPath = gameData.filter(item => [8, 9, 10, 11].includes(item.scene));
        // Find the index of scene 8 in the filtered array
        const startIndex = yellPath.findIndex(item => item.scene === 8);
        setGameData(yellPath);
        setCurrentSceneIndex(startIndex);
        setTimeout(() => {
            if (audioRef.current) {
                audioRef.current.src = yellPath[startIndex].audio;
                audioRef.current.play();
            }
        }, 100);
    } else if (choice === 'search') {
        // Keep only search path scenes (6,7,10,11)
        const searchPath = gameData.filter(item => [6, 7, 10, 11].includes(item.scene));
        // Find the index of scene 6 in the filtered array
        const startIndex = searchPath.findIndex(item => item.scene === 6);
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
      const handleEnded = () => {
        console.log("Audio ended event triggered"); // Log audio ended event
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
                  </audio>
                </div>
              </div>
            ))}
            {/* Inline Dialog Box */}
            {userInputDialog && (
              <div className="mt-4 p-4 bg-gray-700 rounded-lg shadow-lg border border-gray-600">
                <div className="text-white">
                  <h3 className="text-lg font-semibold mb-2">Input Required</h3>
                  <p className="text-gray-300 mb-4">{dialogContent}</p>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                      onClick={() => setUserInputDialog(false)}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center mt-4 justify-end">
            <input
              type="text"
              value={userInput}
              onChange={handleInputChange}
              placeholder="Enter your response here"
              className="flex-grow rounded-md p-2 text-black mr-4"
            />
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
              onClick={handleSendClick}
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
