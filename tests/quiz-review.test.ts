import assert from "node:assert/strict";
import test from "node:test";
import { questions } from "../lib/games/questions.ts";
import { quizMisses } from "../lib/games/quiz-review.ts";

test("review keeps only valid missed answers in their original order", () => {
  const round = questions.slice(0, 5);
  const picks = [
    round[0].answerIndex,
    (round[1].answerIndex + 1) % round[1].choices.length,
    -1,
    undefined,
    (round[4].answerIndex + 1) % round[4].choices.length,
  ];
  assert.deepEqual(quizMisses(round, picks).map(({ question }) => question.id), ["heart", "bethlehem"]);
  assert.equal(quizMisses(round, picks)[0].picked, picks[1]);
  assert.deepEqual(quizMisses(round, round.map((question) => question.answerIndex)), []);
});
