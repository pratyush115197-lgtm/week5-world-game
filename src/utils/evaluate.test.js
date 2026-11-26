import { describe, it, expect } from "vitest";
import { evaluateGuess, buildKeyStatuses } from "./evaluate";

describe("evaluateGuess", () => {
  it("marks an exact match all correct", () => {
    expect(evaluateGuess("CRANE", "CRANE")).toEqual(Array(5).fill("correct"));
  });
  it("marks absent letters", () => {
    expect(evaluateGuess("BBBBB", "CRANE")).toEqual(Array(5).fill("absent"));
  });
  it("marks present letters in wrong slots", () => {
    expect(evaluateGuess("ECRAN", "CRANE")).toEqual(Array(5).fill("present"));
  });
  it("handles duplicate letters correctly", () => {
    expect(evaluateGuess("LLAMA", "PLANT")).toEqual([
      "absent", "correct", "correct", "absent", "absent",
    ]);
    expect(evaluateGuess("SPEED", "ABIDE")).toEqual([
      "absent", "absent", "present", "absent", "present",
    ]);
  });
});

describe("buildKeyStatuses", () => {
  it("keeps the best status for each key", () => {
    const m = buildKeyStatuses(["ECRAN", "CRANE"], "CRANE");
    expect(m.C).toBe("correct");
  });
});
