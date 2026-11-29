import test from "node:test";
import assert from "node:assert/strict";
import { emptyTrailJournal, readTrailJournal, recordTrailChoice, trailEncounters } from "../lib/scripture-trail.ts";

test("six unique trail encounters provide three choices, a passage, and a discussion prompt", () => {
  assert.equal(trailEncounters.length, 6);
  assert.equal(new Set(trailEncounters.map(encounter => encounter.id)).size, 6);
  for (const encounter of trailEncounters) {
    assert.equal(new Set(encounter.choices).size, 3);
    assert.ok(encounter.choices[encounter.answer]);
    assert.match(encounter.reference, /\d+:\d+/);
    assert.ok(encounter.explanation.length > 40);
    assert.ok(encounter.reflection.endsWith("?"));
  }
});

test("an incorrect answer and invalid stop cannot mark a stop explored", () => {
  const journal = emptyTrailJournal();
  const first = trailEncounters[0];
  assert.equal(recordTrailChoice(journal, first.id, (first.answer + 1) % 3), journal);
  assert.equal(recordTrailChoice(journal, first.id, -1), journal);
  assert.equal(recordTrailChoice(journal, "missing", first.answer), journal);
});

test("out-of-order correct choices persist and replay cannot duplicate progress", () => {
  const last = trailEncounters.at(-1)!;
  const first = trailEncounters[0];
  const journal = recordTrailChoice(emptyTrailJournal(), last.id, last.answer);
  const replay = recordTrailChoice(journal, last.id, last.answer);
  assert.equal(replay, journal);
  const both = recordTrailChoice(journal, first.id, first.answer);
  assert.deepEqual(readTrailJournal(JSON.stringify(both)).cleared, [first.id, last.id]);
  assert.deepEqual(journal.cleared, [last.id]);
});

test("journal recovery safely drops invalid and duplicate records and resets cleanly", () => {
  for (const raw of [null, "{oops", '{"version":2,"cleared":["road"]}', '{"version":1,"cleared":true}']) {
    assert.deepEqual(readTrailJournal(raw), emptyTrailJournal());
  }
  assert.deepEqual(readTrailJournal('{"version":1,"cleared":["road","road",null,14,"bogus"]}').cleared, ["road"]);
  assert.deepEqual(readTrailJournal(JSON.stringify(emptyTrailJournal())), emptyTrailJournal());
});
