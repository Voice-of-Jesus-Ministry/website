import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("music library serves all tracks from the ministry site and offers downloads", () => {
  const page = readFileSync(new URL("../app/resources/music/page.tsx", import.meta.url), "utf8");
  assert.match(page, /const audioOrigin = "\/music"/);
  assert.match(page, /href=\{src\} download/);
  assert.doesNotMatch(page, /amazing-grace-music-center/);
  for (const name of ["morning-light","porchside","blue-horizon","quiet-pines","still-keys","golden-hour"]) {
    const audio = readFileSync(new URL(`../public/music/${name}.mp3`, import.meta.url));
    assert.ok(audio.length > 10000, `${name} is not empty`);
    assert.ok(audio.subarray(0, 3).toString("ascii") === "ID3" || (audio[0] === 0xff && (audio[1] & 0xe0) === 0xe0), `${name} has an MP3 header`);
  }
});
