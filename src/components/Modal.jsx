import React from "react";

/** Game-over dialog. Reveals the solution on a loss. */
export default function Modal({ gameStatus, solutionWord, guesses, onRestart }) {
  if (gameStatus === "IN_PROGRESS") return null;
  const won = gameStatus === "WON";
  return (
    <div className="overlay" role="dialog" aria-modal="true">
      <div className="modal">
        <h2>{won ? "🎉 You Won!" : "Game Over"}</h2>
        {won ? (
          <p>You found <strong>{solutionWord}</strong> in {guesses} {guesses === 1 ? "guess" : "guesses"}.</p>
        ) : (
          <p>The hidden word was <strong className="reveal">{solutionWord}</strong>.</p>
        )}
        <button className="btn" onClick={onRestart}>Play Again</button>
      </div>
    </div>
  );
}
