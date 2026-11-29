import type { Question } from "./questions";

export function quizMisses(round: readonly Question[], picks: readonly (number | undefined)[]) {
  return round.flatMap((question, index) => {
    const picked = picks[index];
    return typeof picked === "number" &&
      Number.isInteger(picked) &&
      picked >= 0 &&
      picked < question.choices.length &&
      picked !== question.answerIndex
      ? [{ question, picked }]
      : [];
  });
}
