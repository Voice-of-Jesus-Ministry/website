import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { noticeIsCurrent, studyNotice } from "../lib/study-notice.ts";

const read = (file: string) => readFileSync(new URL(file, import.meta.url), "utf8");

test("the study notice stops at midnight Eastern Time", () => {
  assert.equal(noticeIsCurrent(Date.parse("2026-12-31T23:59:00-05:00")), true);
  assert.equal(noticeIsCurrent(Date.parse("2027-01-01T00:00:00-05:00")), false);
});

test("the home page and schedule page carry the same notice, hidden until it is known to be current", () => {
  const home = read("../public/ministry-home.html");
  assert.ok(home.includes(`data-until="${studyNotice.until}" hidden>${studyNotice.text}</p>`));
  assert.match(read("../app/bible-study/schedule/page.tsx"), /<StudyNotice \/>/);
});
