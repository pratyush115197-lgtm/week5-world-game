import React, { useMemo } from "react";
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import Modal from "./components/Modal";
import { useWordle } from "./hooks/useWordle";
import { buildKeyStatuses } from "./utils/evaluate";

export default function App() {
  const {
    solutionWord, currentGuess, pastGuesses, gameStatus,
    message, shakeRow, handleKey, resetGame,
  } = useWordle();

  const keyStatuses = useMemo(
    () => buildKeyStatuses(pastGuesses, solutionWord),
    [pastGuesses, solutionWord]
  );

  return (
    <div className="app">
      <header>
        <h1>WORDLE</h1>
        <p className="sub">Guess the hidden 5-letter word in 6 tries</p>
      </header>

      <div className="toast-slot">{message && <div className="toast">{message}</div>}</div>

      <GameBoard
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
        solutionWord={solutionWord}
        gameStatus={gameStatus}
        shakeRow={shakeRow}
      />
      <Keyboard onKey={handleKey} keyStatuses={keyStatuses} />
      <Modal
        gameStatus={gameStatus}
        solutionWord={solutionWord}
        guesses={pastGuesses.length}
        onRestart={resetGame}
      />
    </div>
  );
}
