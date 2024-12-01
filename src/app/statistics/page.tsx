"use client";

import Stats from "@/components/statistics/statistics";
import { useState } from "react";

export default function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const choices = [
    {
      question: "The Cell",
      userChoice: "Chose to Search",
      percentage: 50,
      options: [
        { choice: "Chose to Search", percentage: 50 },
        { choice: "Chose to Wait", percentage: 50 },
      ],
    },
    {
      question: "The Guards",
      userChoice: "Chose to Run",
      percentage: 35,
      options: [
        { choice: "Chose to Run", percentage: 35 },
        { choice: "Chose to Hide", percentage: 65 },
      ],
    },
    {
      question: "The Keypad",
      userChoice: "Unlocked the keypad",
      percentage: 70,
      options: [
        { choice: "Unlocked the keypad", percentage: 70 },
        { choice: "Smashed the keypad", percentage: 30 },
      ],
    },
    {
      question: "The Escape",
      userChoice: "Scaled the wall",
      percentage: 60,
      options: [
        { choice: "Scaled the wall", percentage: 60 },
        { choice: "Took the tunnel", percentage: 40 },
      ],
    },
  ];

  const completedRuns = 10;
  const successfulEscapes = 4;
  const successPercentage = (successfulEscapes / completedRuns) * 100;

  const globalCompletedRuns = 1000;
  const globalSuccessfulEscapes = 450;
  const globalSuccessPercentage =
    (globalSuccessfulEscapes / globalCompletedRuns) * 100;

  return (
    <div className="container mx-auto min-h-screen bg-gray-800 p-8 text-white">
      <h1 className="mb-6 text-center text-4xl font-bold">
        Confinement Statistics
      </h1>

      <Stats />

      {/* <section className="my-4">
        <h2 className="text-3xl font-semibold">Current Run</h2>
        <p className="mt-2 text-xl">
          Your stats for the current run of Confinement
        </p>
        <div className="mt-4 rounded bg-gray-700 p-4">
          <h3 className="mb-2 text-2xl font-semibold">Your Choices</h3>
          {choices.map((choice, index) => (
            <div key={index} className="my-4 rounded bg-gray-600 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xl font-semibold">{choice.question}</p>
                <p className="text-lg">
                  <span className="font-bold">{choice.userChoice}</span>
                </p>
              </div>
              <div className="mt-2 h-4 w-full rounded bg-red-500">
                <div
                  className="h-full rounded bg-green-500"
                  style={{ width: `${choice.percentage}%` }}
                ></div>
              </div>
              <p className="mt-1 text-sm">
                You and {choice.percentage}% of players {choice.userChoice}
              </p>
            </div>
          ))}
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-4 rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          View Transcript of Conversations
        </button>
      </section>
      <section className="mb-4">
        <h2 className="text-3xl font-semibold">Lifetime</h2>
        <p className="mt-2 text-xl">
          Your lifetime stats from every completed run of Confinement
        </p>
        <div className="mt-4 rounded bg-gray-700 p-4">
          <h3 className="mb-2 text-2xl font-semibold">
            Completed Runs vs Successful Escapes
          </h3>
          <div className="mt-2 h-4 w-full rounded bg-red-500">
            <div
              className="h-full rounded bg-green-500"
              style={{ width: `${successPercentage}%` }}
            ></div>
          </div>
          <p className="mt-1 text-lg">
            Successful Escapes: {successfulEscapes} out of {completedRuns} (
            {successPercentage.toFixed(1)}%)
          </p>
        </div>
      </section>
      <section className="mb-4">
        <h2 className="text-3xl font-semibold">Global Stats</h2>
        <p className="mt-2 text-xl">
          These are the statistics for every Confinement player.
        </p>
        <div className="mt-4 rounded bg-gray-700 p-4">
          <h3 className="mb-2 text-2xl font-semibold">
            Global Completed Runs vs Successful Escapes
          </h3>
          <div className="mt-2 h-4 w-full rounded bg-red-500">
            <div
              className="h-full rounded bg-green-500"
              style={{ width: `${globalSuccessPercentage}%` }}
            ></div>
          </div>
          <p className="mt-1 text-lg">
            Successful Escapes: {globalSuccessfulEscapes} out of{" "}
            {globalCompletedRuns} ({globalSuccessPercentage.toFixed(1)}%)
          </p>
        </div>
        <div className="mt-4 rounded bg-gray-700 p-4">
          <h3 className="mb-2 text-2xl font-semibold">Most Common Choices</h3>
          {choices.map((choice, index) => (
            <div key={index} className="my-4 rounded bg-gray-600 p-4">
              <p className="mb-2 text-xl font-semibold">{choice.question}</p>
              {choice.options.map((option, optIndex) => (
                <div key={optIndex} className="mb-2">
                  <div className="flex items-center justify-between">
                    <p className="text-lg">{option.choice}</p>
                    <p className="text-lg font-bold">{option.percentage}%</p>
                  </div>
                  <div className="mt-1 h-4 w-full rounded bg-gray-500">
                    <div
                      className="h-full rounded bg-blue-500"
                      style={{ width: `${option.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-full max-w-lg rounded bg-gray-800 p-8">
            <h2 className="mb-4 text-3xl font-semibold">
              Transcript of Conversations
            </h2>
            <p className="mb-6 text-lg">
              This is a placeholder for the transcript of conversations between
              you and the game.
            </p>
            <div className="mb-6 flex justify-between gap-3">
              {choices.map((choice, index) => (
                <button
                  key={index}
                  onClick={() =>
                    alert(`Viewing transcript for ${choice.question}`)
                  }
                  className="rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
                >
                  {choice.question}
                </button>
              ))}
            </div>
            <button
              onClick={() => setIsModalOpen(false)}
              className="rounded bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
            >
              Close
            </button>
          </div>
        </div>
      )} */}
    </div>
  );
}
