'use client';

import { useState } from 'react';

export default function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const choices = [
    {
      question: 'The Cell',
      userChoice: 'Chose to Search',
      percentage: 50,
    },
    {
      question: 'The Guards',
      userChoice: 'Chose to Run',
      percentage: 35,
    },
    {
      question: 'The Keypad',
      userChoice: 'Unlocked the keypad',
      percentage: 70,
    },
    {
      question: 'The Escape',
      userChoice: 'Scaled the wall',
      percentage: 60,
    },
  ];

  const completedRuns = 10;
  const successfulEscapes = 4;
  const successPercentage = (successfulEscapes / completedRuns) * 100;

  return (
    <div className="bg-gray-800 text-white p-8 min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-6">Confinement Statistics</h1>
      <section className="mb-4">
        <h2 className="text-3xl font-semibold">Current Run</h2>
        <p className="text-xl mt-2">This is where your stats for the current run will show when you have started one</p>
        <div className="bg-gray-700 p-4 mt-4 rounded">
          <h3 className="text-2xl font-semibold mb-2">Your Choices</h3>
          {choices.map((choice, index) => (
            <div key={index} className="bg-gray-600 p-4 my-4 rounded">
              <div className="flex items-center justify-between">
                <p className="text-xl font-semibold">{choice.question}</p>
                <p className="text-lg"><span className="font-bold">{choice.userChoice}</span></p>
              </div>
              <div className="w-full bg-red-500 h-4 rounded mt-2">
                <div
                  className="h-full bg-green-500 rounded"
                  style={{ width: `${choice.percentage}%` }}
                ></div>
              </div>
              <p className="text-sm mt-1">You and {choice.percentage}% of players {choice.userChoice}</p>
            </div>
          ))}
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
        >
          View Transcript of Conversations
        </button>
      </section>
      <section className="mb-4">
        <h2 className="text-3xl font-semibold">Lifetime</h2>
        <p className="text-xl mt-2">This is where your lifetime stats will show when you have completed a run</p>
        <div className="bg-gray-700 p-4 mt-4 rounded">
          <h3 className="text-2xl font-semibold mb-2">Completed Runs vs Successful Escapes</h3>
          <div className="w-full bg-red-500 h-4 rounded mt-2">
            <div
              className="h-full bg-green-500 rounded"
              style={{ width: `${successPercentage}%` }}
            ></div>
          </div>
          <p className="text-lg mt-1">Successful Escapes: {successfulEscapes} out of {completedRuns} ({successPercentage.toFixed(1)}%)</p>
        </div>
      </section>
      <section className="mb-4">
        <h2 className="text-3xl font-semibold">Global Stats</h2>
        <p className="text-xl mt-2">This is where the statistics for every Confinement player will be accumulated</p>
      </section>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-gray-800 p-8 rounded max-w-lg w-full">
            <h2 className="text-3xl font-semibold mb-4">Transcript of Conversations</h2>
            <p className="text-lg mb-6">This is a placeholder for the transcript of conversations between you and the game.</p>
            <div className="flex justify-between mb-6 gap-3">
              {choices.map((choice, index) => (
                <button
                  key={index}
                  onClick={() => alert(`Viewing transcript for ${choice.question}`)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
                >
                  {choice.question}
                </button>
              ))}
            </div>
            <button
              onClick={() => setIsModalOpen(false)}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
