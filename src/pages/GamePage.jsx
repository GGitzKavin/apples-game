import React, { useState } from 'react';
import GameCanvas from '../components/GameCanvas';
import { useNavigate } from 'react-router-dom';

export default function GamePage() {
  const [started, setStarted] = useState(false);
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const handleGameOver = (score) => {
    // Navigate to leaderboard after game ends
    navigate('/leaderboard');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-yellow-50 p-4">
      {!started ? (
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-4xl md:text-6xl font-bold text-yellow-700">🍎 Apple Catcher 🍎</h1>
          <input
            type="text"
            placeholder="Enter your name"
            value={username}
            onChange={e => setUsername(e.target.value)}
            className="px-4 py-2 rounded-lg text-xl md:text-2xl w-72 md:w-96 text-center border border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
          <button
            onClick={() => setStarted(true)}
            className="bg-yellow-500 text-white px-8 py-4 rounded-full text-2xl md:text-4xl shadow-lg hover:bg-yellow-600 transition"
          >
            Start Game
          </button>
        </div>
      ) : (
        <GameCanvas username={username || 'anonymous'} onGameOver={handleGameOver} />
      )}
    </div>
  );
}
