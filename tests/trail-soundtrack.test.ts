import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, statSync } from "node:fs";

const root = new URL("../public/media/music/scripture-trail/", import.meta.url);

test("all 29 licensed game tracks have unique public MP3s and no unrelated files ship", async () => {
  const { default: tracks } = await import("../app/arcade/scripture-trail/trail-music.json", { with: { type: "json" } });
  assert.equal(tracks.length, 29);
  assert.equal(new Set(tracks.map(track => track.file)).size, tracks.length);
  assert.deepEqual(readdirSync(root).sort(), tracks.map(track => track.file).sort());
  for (const track of tracks) {
    assert.match(track.file, /^(ocarina|mario)-[\d-]+\.mp3$/);
    assert.ok(track.title && track.game);
    assert.ok(statSync(new URL(track.file, root)).size > 8000);
  }
});
