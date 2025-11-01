// src/components/GameCanvas.jsx
import React, { useEffect, useRef, useState } from 'react';
import { db } from '../services/firebase';
import { collection, addDoc, serverTimestamp, query, orderBy, limit, getDocs } from 'firebase/firestore';

export default function GameCanvas({ username, onGameOver }) {
  const [objects, setObjects] = useState([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [leaderboard, setLeaderboard] = useState([]);

  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // Responsive canvas size
  const canvasWidth = Math.min(window.innerWidth * 0.3, 600);
  const canvasHeight = Math.min(window.innerHeight * 0.6, 720);

  // Object types
  const objectTypes = [
    { emoji: '🍎', points: 1, color: 'bg-red-500' },    // normal apple
    { emoji: '🍏', points: 3, color: 'bg-green-400' },  // gold apple
    { emoji: '🫐', points: -1, color: 'bg-gray-600' },  // rotten apple
    { emoji: '🪨', points: -2, color: 'bg-gray-800' }   // rock, reduces score
  ];

  // Sounds
  const catchSound = useRef(new Audio(process.env.PUBLIC_URL + '/catch.mp3'));
  const missSound = useRef(new Audio(process.env.PUBLIC_URL + '/miss.mp3'));

  // Spawn new object
  const spawnObject = () => {
    const type = objectTypes[Math.floor(Math.random() * objectTypes.length)];
    return {
      x: Math.random() * (canvasWidth - 56), // leave space for object
      y: 0,
      id: Date.now() + Math.random(),
      type,
      speed: 0.4 + Math.random() * 1 + score / 25 // slower falling
    };
  };

  // Animate falling objects
  const animate = () => {
    setObjects(prev => {
      const stillFalling = [];

      prev.forEach(o => {
        const newY = o.y + o.speed;

        // Missed good objects
        if (newY > canvasHeight - 60 && o.type.points > 0) {
          setLives(l => {
            const newLives = Math.max(0, l - 1);
            if (newLives === 0) setGameOver(true);
            return newLives;
          });
        } else {
          stillFalling.push({ ...o, y: newY });
        }
      });

      return stillFalling;
    });

    if (!gameOver) animationRef.current = requestAnimationFrame(animate);
  };

  // Start game: spawn objects and animate
  useEffect(() => {
    const spawnInterval = setInterval(() => {
      setObjects(prev => [...prev, spawnObject()]);
    }, 800);

    animate();

    return () => {
      clearInterval(spawnInterval);
      cancelAnimationFrame(animationRef.current);
    };
  }, [score]);

  // Handle game over: save score and fetch leaderboard
  useEffect(() => {
    if (gameOver) {
      (async () => {
        try {
          await addDoc(collection(db, 'leaderboard'), {
            username,
            score,
            createdAt: serverTimestamp()
          });

          // fetch top 5 leaderboard
          const q = query(collection(db, 'leaderboard'), orderBy('score', 'desc'), limit(5));
          const querySnapshot = await getDocs(q);
          setLeaderboard(querySnapshot.docs.map(doc => doc.data()));
        } catch (err) {
          console.error('Failed to save or fetch leaderboard', err);
        }

        onGameOver(score);
      })();
    }
  }, [gameOver]);

  // Click on object
  const handleClickObject = (id, points) => {
    if (gameOver) return;

    setObjects(prev => prev.filter(o => o.id !== id));
    setScore(s => s + points);

    if (points > 0) catchSound.current.play();
    else missSound.current.play();
  };

  // Play again
  const handlePlayAgain = () => {
    setObjects([]);
    setScore(0);
    setLives(3);
    setGameOver(false);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-4 flex justify-between w-full max-w-[600px] px-4 text-xl md:text-2xl font-bold">
        <div>Score: {score}</div>
        <div>Lives: {'❤️'.repeat(lives)}</div>
      </div>

      <div
        className="rounded-lg shadow-md relative overflow-hidden w-full bg-cover bg-center"
        style={{
          width: canvasWidth,
          height: canvasHeight,
          backgroundImage: `url(${process.env.PUBLIC_URL + '/f1.jpg'})`
        }}
        ref={canvasRef}
      >
        {objects.map(o => (
          <div
            key={o.id}
            onClick={() => handleClickObject(o.id, o.type.points)}
            className={`w-12 h-12 md:w-16 md:h-16 rounded-full absolute flex items-center justify-center text-white font-bold cursor-pointer transition-transform duration-150 ${o.type.color}`}
            style={{ left: o.x, top: o.y }}
            title={`${o.type.emoji} (${o.type.points} pts)`}
          >
            {o.type.emoji}
          </div>
        ))}

        {gameOver && (
          <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center gap-6 text-white text-3xl md:text-5xl font-bold">
            <div>Game Over</div>
            <div className="text-xl md:text-2xl">Score: {score}</div>
            <button
              onClick={handlePlayAgain}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-full text-2xl md:text-3xl shadow-lg transition"
            >
              Play Again
            </button>

            <div className="mt-4 text-lg md:text-xl">
              🏆 Leaderboard
              <ol className="mt-2 space-y-1">
                {leaderboard.map((p, i) => (
                  <li key={i}>{p.username}: {p.score}</li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
