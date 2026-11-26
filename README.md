# Wordle Clone (React + Vite)

A functional Wordle clone built with React hooks.

## Run
```bash
npm install
npm run dev      # development server
npm test         # unit tests for the evaluation logic
npm run build    # production build
```

## Structure
- `src/App.jsx` – composes the game
- `src/hooks/useWordle.js` – game state (solutionWord, currentGuess, pastGuesses, gameStatus) and input handling
- `src/components/` – GameBoard, Row, Tile, Keyboard, Modal
- `src/utils/evaluate.js` – green/yellow/gray evaluation (handles duplicate letters)
- `src/styles.css` – conditional `.correct`, `.present`, `.absent` classes
