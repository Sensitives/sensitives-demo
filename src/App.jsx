import React, { useState } from "react";

export default function App() {
  const [credits, setCredits] = useState(100);
  
  function spin() {
    const win = Math.random() > 0.7 ? 20 : -10;
    setCredits(c => c + win);
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-darkblue text-white">
      <h1 className="text-3xl font-bold mb-4">🎰 Casino Demo</h1>
      <p className="mb-4">Credits: {credits}</p>
      <button
        onClick={spin}
        className="bg-white text-darkblue px-4 py-2 rounded shadow hover:bg-gray-200"
      >
        Spin
      </button>
    </div>
  );
}
