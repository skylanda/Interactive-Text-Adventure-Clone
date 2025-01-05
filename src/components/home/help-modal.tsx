import { useState } from 'react';

export const Help = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="ml-2 rounded-full bg-gray-700 px-2 py-1 text-white hover:bg-gray-600"
        title="Help"
      >
        ?
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="max-h-[90vh] w-[90vw] max-w-md overflow-y-auto rounded-lg bg-gray-800 p-6 text-white">
            <h2 className="mb-4 text-xl font-bold">Help & Controls</h2>
            
            <div className="space-y-4">
              <section>
                <h3 className="mb-2 font-semibold">Playback Controls</h3>
                <ul className="list-inside list-disc space-y-1 text-gray-300">
                  <li>Use the dropdown to adjust audio playback speed</li>
                  <li>Click the microphone button to use voice input</li>
                  <li>Type in the text box for written responses</li>
                </ul>
              </section>

              <section>
                <h3 className="mb-2 font-semibold">Special Commands</h3>
                <ul className="list-inside list-disc space-y-1 text-gray-300">
                  <li><strong>repeat:</strong> Replay the current scene's audio</li>
                  <li><strong>exit:</strong> End the current game session</li>
                </ul>
              </section>

              <section>
                <h3 className="mb-2 font-semibold">Tips</h3>
                <ul className="list-inside list-disc space-y-1 text-gray-300">
                  <li>Listen carefully to the scene descriptions</li>
                  <li>Your choices affect how the story unfolds</li>
                  <li>You can always repeat a scene if you missed something</li>
                </ul>
              </section>
            </div>

            <button
              onClick={() => setIsModalOpen(false)}
              className="mt-6 w-full rounded bg-blue-500 px-4 py-2 font-semibold hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};