import { useState, useCallback, useEffect } from "react";
import { pickRandomWord, WORD_LENGTH, MAX_GUESSES } from "../data/words";

/**
 * Central game state:
 *  solutionWord, currentGuess, pastGuesses, gameStatus
 * plus a transient `message` for feedback (e.g. "Not enough letters").
 */
export function useWordle() {
  const [solutionWord, setSolutionWord] = useState(pickRandomWord);
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [message, setMessage] = useState("");
  const [shakeRow, setShakeRow] = useState(false);

  // Auto-clear toast messages. Effect depends only on `message`, so it never loops.
  useEffect(() => {
    if (!message) return;
    const id = setTimeout(() => setMessage(""), 1500);
    return () => clearTimeout(id);
  }, [message]);

  useEffect(() => {
    if (!shakeRow) return;
    const id = setTimeout(() => setShakeRow(false), 400);
    return () => clearTimeout(id);
  }, [shakeRow]);

  const handleKey = useCallback(
    (rawKey) => {
      if (gameStatus !== "IN_PROGRESS") return; // input halted after win/loss

      const key = rawKey.length === 1 ? rawKey.toUpperCase() : rawKey;

      if (key === "ENTER") {
        if (currentGuess.length < WORD_LENGTH) {
          setMessage("Not enough letters");
          setShakeRow(true);
          return;
        }
        const updated = [...pastGuesses, currentGuess];
        setPastGuesses(updated);
        setCurrentGuess("");

        if (currentGuess === solutionWord) {
          setGameStatus("WON");
        } else if (updated.length >= MAX_GUESSES) {
          setGameStatus("LOST");
        }
        return;
      }

      if (key === "BACKSPACE") {
        setCurrentGuess((g) => g.slice(0, -1));
        return;
      }

      if (/^[A-Z]$/.test(key)) {
        setCurrentGuess((g) => (g.length < WORD_LENGTH ? g + key : g));
      }
    },
    [gameStatus, currentGuess, pastGuesses, solutionWord]
  );

  // Physical keyboard listener; re-bound only when handleKey changes, and cleaned up.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key === "Enter" ? "ENTER" : e.key === "Backspace" ? "BACKSPACE" : e.key;
      if (k === "ENTER" || k === "BACKSPACE" || /^[a-zA-Z]$/.test(k)) {
        e.preventDefault();
        handleKey(k);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKey]);

  const resetGame = useCallback(() => {
    setSolutionWord(pickRandomWord());
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
    setMessage("");
  }, []);

  return {
    solutionWord, currentGuess, pastGuesses, gameStatus,
    message, shakeRow, handleKey, resetGame,
  };
}
