"use client";

import { useEffect, useRef, useState } from "react";
import { FaGamepad, FaRocket, FaStar, FaStopwatch, FaTrophy } from "react-icons/fa";
import { toast } from "react-toastify";

const TOTAL_HOLES = 9;
const GAME_DURATION = 30;
const START_TOAST_ID = "game-start";
const TIME_UP_TOAST_ID = "game-time-up";
const HIGHSCORE_TOAST_ID = "game-high-score";

export default function Game1() {
  const holes = Array.from({ length: TOTAL_HOLES });

  const [moleIndex, setMoleIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(GAME_DURATION);
  const [gameActive, setGameActive] = useState(false);
  const [highScore, setHighScore] = useState(() => {
    if (typeof window === "undefined") {
      return 0;
    }

    const savedHighScore = window.localStorage.getItem("whack_highscore");
    return savedHighScore ? Number(savedHighScore) : 0;
  });

  const scoreRef = useRef(score);
  const highScoreRef = useRef(highScore);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  useEffect(() => {
    highScoreRef.current = highScore;
  }, [highScore]);

  useEffect(() => {
    if (!gameActive) {
      return;
    }

    const moleTimer = window.setInterval(() => {
      const randomIndex = Math.floor(Math.random() * TOTAL_HOLES);
      setMoleIndex(randomIndex);
    }, 700);

    return () => window.clearInterval(moleTimer);
  }, [gameActive]);

  useEffect(() => {
    if (!gameActive) {
      return;
    }

    const countdown = window.setInterval(() => {
      setTime((previousTime) => {
        if (previousTime <= 1) {
          window.clearInterval(countdown);
          setGameActive(false);
          setMoleIndex(null);
          toast.info("Waktu habis.", {
            position: "top-center",
            toastId: TIME_UP_TOAST_ID,
          });

          if (scoreRef.current > highScoreRef.current) {
            const nextHighScore = scoreRef.current;
            window.localStorage.setItem("whack_highscore", nextHighScore.toString());
            setHighScore(nextHighScore);
            highScoreRef.current = nextHighScore;
            toast.success("High score baru.", {
              position: "top-right",
              toastId: HIGHSCORE_TOAST_ID,
            });
          }

          return 0;
        }

        return previousTime - 1;
      });
    }, 1000);

    return () => window.clearInterval(countdown);
  }, [gameActive]);

  const hitMole = (index: number) => {
    if (!gameActive || index !== moleIndex) {
      return;
    }

    setScore((previousScore) => previousScore + 1);
    setMoleIndex(null);
  };

  const startGame = () => {
    setScore(0);
    setTime(GAME_DURATION);
    setMoleIndex(null);
    setGameActive(true);
    toast.info("Waktu dimulai! Kamu punya 30 detik!", {
      position: "top-center",
      toastId: START_TOAST_ID,
    });
  };

  return (
    <div className="game-container">
      <div className="game-panel">
        <h2 className="game-title flex items-center justify-center gap-3">
          <FaGamepad className="text-[2.1rem] text-indigo-600" />
          <span>Tap the Mouse</span>
        </h2>

        <div className="game-stats">
          <div className="score">
            <FaTrophy className="inline-block align-[-0.15em]" /> Score: {score}
          </div>
          <div className="timer">
            <FaStopwatch className="inline-block align-[-0.15em]" /> Time: {time}
          </div>
        </div>

        <div className="highscore" suppressHydrationWarning>
          <FaStar className="inline-block align-[-0.15em] text-amber-400" /> High
          Score: {highScore}
        </div>

        {!gameActive && (
          <button className="start-btn" onClick={startGame}>
            <FaRocket className="inline-block align-[-0.15em]" /> Start Game
          </button>
        )}
      </div>

      <div className="game-grid">
        {holes.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => hitMole(index)}
            className="hole"
            aria-label={`Lubang ${index + 1}`}
          >
            {moleIndex === index && (
              <span className="mole" role="img" aria-label="Tikus">
                {"\u{1F439}"}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
