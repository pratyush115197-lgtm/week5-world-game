import React from "react";
import Tile from "./Tile";
import { WORD_LENGTH } from "../data/words";

/**
 * A row of 5 tiles. Three modes:
 *  - submitted: `guess` + `statuses` supplied
 *  - active:    `guess` is the in-progress string (no statuses)
 *  - empty:     neither supplied
 */
export default function Row({ guess = "", statuses = [], shake = false }) {
  return (
    <div className={`row ${shake ? "shake" : ""}`}>
      {Array.from({ length: WORD_LENGTH }, (_, i) => (
        <Tile key={i} index={i} letter={guess[i] || ""} status={statuses[i] || ""} />
      ))}
    </div>
  );
}
