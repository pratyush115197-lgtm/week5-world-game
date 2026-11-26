import React from "react";

/** One letter square. `status` drives the CSS class (correct | present | absent | "" ). */
export default function Tile({ letter = "", status = "", index = 0 }) {
  const classes = ["tile"];
  if (status) classes.push(status, "flip");
  else if (letter) classes.push("filled");

  return (
    <div
      className={classes.join(" ")}
      style={{ animationDelay: status ? `${index * 120}ms` : undefined }}
      aria-label={letter ? `${letter} ${status || "tentative"}` : "empty"}
    >
      {letter}
    </div>
  );
}
