import assert from "node:assert/strict";
import test from "node:test";
import {
  MARATHON_MOVES,
  readBestScore,
  recordBestScore,
  ROUND_MOVES,
} from "../lib/star-match-progression.ts";

test("Star Match keeps the standard round and Marathon move limits distinct", () => {
  assert.equal(ROUND_MOVES, 12);
  assert.equal(MARATHON_MOVES, 24);
});

test("saved best scores accept only bounded nonnegative integers", () => {
  assert.equal(readBestScore(null), 0);
  assert.equal(readBestScore("0"), 0);
  assert.equal(readBestScore("120"), 120);
  for (const invalid of ["-1", "1.5", "Infinity", "1000001", "not a score"]) {
    assert.equal(readBestScore(invalid), 0, invalid);
  }
});

test("round and Marathon records update independently and only improve", () => {
  const initial = { round: 120, marathon: 900 };
  const round = recordBestScore(initial, "round", 140);
  assert.deepEqual(round, {
    bests: { round: 140, marathon: 900 },
    isNewBest: true,
  });

  const lower = recordBestScore(round.bests, "round", 100);
  assert.equal(lower.isNewBest, false);
  assert.equal(lower.bests.round, 140);

  const marathon = recordBestScore(lower.bests, "marathon", 1100);
  assert.equal(marathon.isNewBest, true);
  assert.deepEqual(marathon.bests, { round: 140, marathon: 1100 });
});
