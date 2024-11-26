export default function Page() {
  return ( <div className="bg-gray-800 text-white p-8 min-h-screen">
    <h1 className="text-4xl font-bold text-center mb-6">Confinement Statistics</h1>
    <section className="mb-4">
      <h2 className="text-3xl font-semibold">Current Run</h2>
      <p className="text-xl mt-2">This is where your stats for the current run will show when you have started one</p>
      <div className="bg-gray-700 p-4 mt-4 rounded">
        <h3 className="text-2xl font-semibold mb-2">Map of Choices/Paths Taken</h3>
        <p className="text-lg">This is where a map of choices and paths taken during the current run will be displayed.</p>
      </div>
      <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded">
        View Transcript of Conversations
      </button>
    </section>
    <section className="mb-4">
      <h2 className="text-3xl font-semibold">Lifetime</h2>
      <p className="text-xl mt-2">This is where your lifetime stats will show when you have completed a run</p>
      <p className="text-xl mt-2">Total Completed Runs: xxx</p>
      <p className="text-xl mt-2">Total Escapes: xxx</p>
      <div className="bg-gray-700 p-4 mt-4 rounded">
        <h3 className="text-2xl font-semibold mb-2">Lifetime data</h3>
        <p className="text-lg">This is where a graph your personal stats will be displayed.</p>
      </div>
    </section>
    <section className="mb-4">
      <h2 className="text-3xl font-semibold">Global Stats</h2>
      <p className="text-xl mt-2">This is where the statistics for every Confinement player will be accumulated</p>
      <p className="text-xl mt-2">Total Completed Runs: xxx</p>
      <p className="text-xl mt-2">Total Escapes: xxx</p>
      <p className="text-xl mt-2">Killed the traitor: xx%</p>
      <p className="text-xl mt-2">Saved the traitor: xx%</p>
    </section>
  </div>);
}
