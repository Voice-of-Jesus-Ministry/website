import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const component = readFileSync("components/FacebookReel.tsx", "utf8");
const page = readFileSync("app/videos/page.tsx", "utf8");

test("Videos includes Facebook reel without replacing YouTube content", () => {
  assert.match(page, /<FacebookReel\s*\/>/);
  assert.match(page, /youtube-nocookie\.com\/embed\//);
  assert.match(component, /https:\/\/www\.facebook\.com\/reel\/1861569071310396\//);
  assert.match(component, /https:\/\/www\.facebook\.com\/plugins\/video\.php/);
  assert.match(component, /href=\{reelUrl\}/);
});

test("Facebook embed is opt-in and portrait sized", () => {
  assert.match(component, /useState\(false\)/);
  assert.match(component, /loaded\s*\?\s*\([\s\S]*?<iframe/);
  assert.match(component, /onClick=\{\(\) => setLoaded\(true\)\}/);
  assert.match(component, /aspectRatio: "9 \/ 16"/);
});
