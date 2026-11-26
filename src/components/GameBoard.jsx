import React from "react";
import Row from "./Row";
import { evaluateGuess } from "../utils/evaluate";
import { MAX_GUESSES } from "../data/words";

/** Renders the 6x5 grid: past guesses, the active row, then empty rows. */
export default function GameBoard({ pastGuesses, currentGuess, solutionWord, gameStatus, shakeRow }) {
  return (
    <div className="board" role="grid" aria-label="Wordle board">
      {Array.from({ length: MAX_GUESSES }, (_, r) => {
        if (r < pastGuesses.length) {
          return (
            <Row key={r} guess={pastGuesses[r]} statuses={evaluateGuess(pastGuesses[r], solutionWord)} />
          );
        }
        if (r === pastGuesses.length && gameStatus === "IN_PROGRESS") {
          return <Row key={r} guess={currentGuess} shake={shakeRow} />;
        }
        return <Row key={r} />;
      })}
    </div>
  );
}
