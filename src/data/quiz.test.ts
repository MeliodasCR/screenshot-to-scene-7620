import { describe, it, expect } from "vitest";
import { quiz, scoreQuiz, performanceMessage } from "./quiz";

describe("quiz", () => {
  it("has exactly 15 questions with 4 options", () => {
    expect(quiz).toHaveLength(15);
    quiz.forEach((q) => expect(q.options).toHaveLength(4));
  });
  it("uses the specified answer key", () => {
    expect(quiz.map((q) => "ABCD"[q.correct]).join("")).toBe("BCABCBAABCABBAC");
  });
  it("scores answers", () => {
    const r = scoreQuiz(quiz.map((q, i) => (i < 10 ? q.correct : (q.correct + 1) % 4)));
    expect(r).toEqual({ correct: 10, incorrect: 5, total: 15, percent: 67 });
  });
  it("picks performance message bands", () => {
    expect(performanceMessage(13)).toMatch(/^Excellent/);
    expect(performanceMessage(12)).toMatch(/^Great job/);
    expect(performanceMessage(10)).toMatch(/^Great job/);
    expect(performanceMessage(9)).toMatch(/^Good effort/);
    expect(performanceMessage(7)).toMatch(/^Good effort/);
    expect(performanceMessage(6)).toMatch(/^Keep practising/);
  });
});
