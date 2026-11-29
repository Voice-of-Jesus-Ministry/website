import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { originalStudyGuides } from "../lib/bible-study-guides.ts";

const root = new URL("../", import.meta.url);
const source = (path: string) => readFileSync(new URL(path, root), "utf8");

test("the original study guides include sourced readings, group discussion, practice and published routes", () => {
  const sitemap = source("app/sitemap.ts");
  assert.deepEqual(originalStudyGuides.map((guide) => guide.passage), ["Luke 10:25–37", "James 1:19–27"]);
  assert.equal(new Set(originalStudyGuides.map((guide) => guide.slug)).size, originalStudyGuides.length);
  for (const guide of originalStudyGuides) {
    assert.equal(new URL(guide.scriptureUrl).protocol, "https:");
    assert.ok(guide.context.length > 100);
    assert.equal(guide.sections.length, 3);
    assert.ok(guide.questions.length >= 4);
    assert.equal(guide.steps.length, 3);
    assert.ok(guide.prayer.length > 50);
    assert.ok(existsSync(new URL(`app/bible-study/${guide.slug}/page.tsx`, root)));
    assert.ok(existsSync(new URL(`app${guide.nextStudy.href}/page.tsx`, root)));
    assert.ok(sitemap.includes(`/bible-study/${guide.slug}`));
  }
});

test("the study hub keeps the existing video, Pastor Lincoln study and a path to Scripture Trail", () => {
  const hub = source("app/bible-study/page.tsx");
  const article = source("app/bible-study/StudyGuideArticle.tsx");
  assert.match(hub, /Pastor Lincoln/);
  assert.match(hub, /href="\/bible-study\/responsibility"/);
  assert.ok(existsSync(new URL("public/ministry-media/living-according-to-gods-word-poster.webp", root)));
  assert.match(hub, /living-according-to-gods-word-poster\.webp/);
  assert.match(hub, /href="\/arcade\/scripture-trail"/);
  assert.match(article, /href="\/arcade\/scripture-trail"/);
  assert.ok(hub.indexOf('href="/bible-study/galatians-1-2"') < hub.indexOf('href="/bible-study/galatians-3"'));
});
