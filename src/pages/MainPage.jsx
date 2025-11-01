import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function MainPage() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-green-300 to-green-500">
      <h1 className="text-6xl font-extrabold text-white drop-shadow-lg mb-8">apples</h1>
      <button
        onClick={() => navigate('/login')}
        className="bg-white text-green-700 font-bold text-2xl px-12 py-4 rounded-full shadow-lg hover:scale-105 transition"
      >
        PLAY
      </button>
      <button
        onClick={() => navigate('/leaderboard')}
        className="mt-6 text-white underline"
      >
        View Leaderboard
      </button>
    </div>
  );
}
