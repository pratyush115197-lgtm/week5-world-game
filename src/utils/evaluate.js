/**
 * Evaluate a guess against the solution using classic Wordle rules.
 * Returns an array of statuses: "correct" | "present" | "absent".
 * Two passes make duplicate letters behave correctly:
 *   1. mark exact (green) matches and count leftover solution letters
 *   2. mark yellow only while leftover copies of that letter remain
 */
export function evaluateGuess(guess, solution) {
  const result = Array(guess.length).fill("absent");
  const remaining = {};

  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === solution[i]) {
      result[i] = "correct";
    } else {
      remaining[solution[i]] = (remaining[solution[i]] || 0) + 1;
    }
  }

  for (let i = 0; i < guess.length; i++) {
    if (result[i] === "correct") continue;
    const ch = guess[i];
    if (remaining[ch] > 0) {
      result[i] = "present";
      remaining[ch]--;
    }
  }
  return result;
}

const RANK = { absent: 1, present: 2, correct: 3 };

/** Build a { LETTER: status } map; a key keeps its best status ever seen. */
export function buildKeyStatuses(pastGuesses, solution) {
  const map = {};
  for (const guess of pastGuesses) {
    const statuses = evaluateGuess(guess, solution);
    guess.split("").forEach((ch, i) => {
      if (!map[ch] || RANK[statuses[i]] > RANK[map[ch]]) map[ch] = statuses[i];
    });
  }
  return map;
}
