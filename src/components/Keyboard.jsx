import React from "react";

const ROWS = [
  ["Q","W","E","R","T","Y","U","I","O","P"],
  ["A","S","D","F","G","H","J","K","L"],
  ["ENTER","Z","X","C","V","B","N","M","BACKSPACE"],
];

/** On-screen keyboard; key colours mirror the board via `keyStatuses`. */
export default function Keyboard({ onKey, keyStatuses }) {
  return (
    <div className="keyboard">
      {ROWS.map((row, i) => (
        <div className="kb-row" key={i}>
          {row.map((k) => {
            const wide = k === "ENTER" || k === "BACKSPACE";
            return (
              <button
                key={k}
                type="button"
                className={`key ${wide ? "wide" : ""} ${keyStatuses[k] || ""}`}
                onClick={(e) => { onKey(k); e.currentTarget.blur(); }}
                aria-label={k === "BACKSPACE" ? "Backspace" : k}
              >
                {k === "BACKSPACE" ? "⌫" : k}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
