import React, { useEffect, useState } from 'react';
import { db } from '../services/firebase';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

export default function LeaderboardPage() {
  const [scores, setScores] = useState([]);
  const navigate = useNavigate();

  useEffect(()=> {
    (async () => {
      try {
        const q = query(collection(db, 'leaderboard'), orderBy('score', 'desc'), limit(10));
        const snap = await getDocs(q);
        const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        setScores(items);
      } catch (err) {
        console.error(err);
        alert('Failed to load leaderboard. Make sure Firestore rules allow reads.');
      }
    })();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-purple-100 p-6">
      <h2 className="text-3xl font-bold mb-4">🏆 Leaderboard (Public)</h2>
      <div className="bg-white rounded shadow p-4 w-full max-w-md">
        <ul>
          {scores.map((s,i) => (
            <li key={s.id} className="flex justify-between p-2 border-b">
              <span>{i+1}. {s.username}</span>
              <span>{s.score ?? 0}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-6 flex gap-3">
        <button onClick={()=>navigate('/')} className="px-4 py-2 bg-purple-600 text-white rounded">Home</button>
        <button onClick={()=>navigate('/game')} className="px-4 py-2 bg-green-600 text-white rounded">Play</button>
      </div>
    </div>
  );
}
