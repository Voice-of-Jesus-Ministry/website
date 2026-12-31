import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";

const read = (file: string) => readFileSync(new URL(file, import.meta.url), "utf8");

test("production audit override keeps websocket-driver on a patched release", () => {
  const pkg = JSON.parse(read("../package.json"));
  assert.match(pkg.overrides["websocket-driver"], /0\.8\.3/);
});

test("homepage publishes social cards, church structured data, and the Thursday study", () => {
  const home = read("../public/ministry-home.html");
  for (const tag of [
    'property="og:title"',
    'property="og:image:alt"',
    'name="twitter:card"',
    'name="twitter:title"',
    'name="twitter:description"',
    'name="twitter:image"',
    '"@type": ["NGO", "Church"]',
    '"@type": "Event"',
    "https://schema.org/Thursday",
    '"startTime": "20:00:00"',
    "America/New_York",
  ]) assert.ok(home.includes(tag), tag);
  assert.match(home, /<picture><source type="image\/avif"/);
  assert.match(home, /45 students reached/);
});

test("account and sign-in have distinct titles and public pages name a canonical URL", () => {
  const account = read("../app/account/page.tsx");
  const signIn = read("../app/sign-in/[[...sign-in]]/page.tsx");
  assert.match(account, /Practice progress \| Voice of Jesus Ministry/);
  assert.match(signIn, /Sign in \| Voice of Jesus Ministry/);
  assert.notEqual(
    account.match(/title: "([^"]+)"/)?.[1],
    signIn.match(/title: "([^"]+)"/)?.[1],
  );
  for (const file of [
    "../app/donate/page.tsx",
    "../app/gallery/page.tsx",
    "../app/bible-study/schedule/page.tsx",
    "../app/videos/page.tsx",
    "../app/about/page.tsx",
    "../app/missions/2026/page.tsx",
  ]) {
    assert.match(read(file), /alternates:\s*\{[^}]*canonical:/, file);
  }
});

test("schedule, videos, and donation impact use details already published in the repo", () => {
  const schedule = read("../app/bible-study/schedule/page.tsx");
  const videos = read("../app/videos/page.tsx");
  const donate = read("../app/donate/page.tsx");
  const config = read("../lib/ministry-public.ts");
  assert.match(schedule, /weeklyBibleStudy\.timeLabel/);
  assert.match(config, /8:00 p\.m\. Eastern Time/);
  assert.match(config, /m\.me\/cm\/AbYwya7_jv6a4Y_v/);
  assert.match(config, /youtubeVideos: readonly YoutubeVideo\[\] = \[/);
  assert.match(config, /id: "STS1U18Gls4"/);
  assert.match(videos, /youtube-nocookie\.com\/embed/);
  assert.match(config, /https:\/\/www\.youtube\.com\/@VoiceofJesusMinistry/);
  assert.match(videos, /youtubeChannel\.url/);
  assert.match(videos, /Living According to God's Word/);
  assert.match(donate, /missionImpact\.studentsReached/);
  assert.match(donate, /missionImpact\.mealsServed/);
  assert.doesNotMatch(donate, /gofundme|gofund\.me/i);
});

test("replaced logo files are sized for the web", () => {
  assert.ok(statSync(new URL("../public/favicon.png", import.meta.url)).size < 80_000);
  assert.ok(statSync(new URL("../public/icon.png", import.meta.url)).size < 80_000);
  assert.ok(statSync(new URL("../public/logo.png", import.meta.url)).size < 400_000);
});

test("every image and media file named in site code exists", () => {
  const root = new URL("../", import.meta.url);
  const missing: string[] = [];
  for (const dir of ["app", "components", "lib", "content"]) {
    for (const entry of readdirSync(new URL(dir, root), { recursive: true, encoding: "utf8" })) {
      if (!/\.(tsx?|json)$/.test(entry)) continue;
      const file = `${dir}/${entry}`;
      for (const [, path] of read(`../${file}`).matchAll(/["'](\/(?:media|ministry-media|images|music)\/[^"'$?#]+\.\w+)["']/g)) {
        if (!existsSync(new URL("public" + encodeURI(decodeURI(path)), root))) missing.push(`${file}: ${path}`);
      }
    }
  }
  assert.deepEqual(missing, []);
});

test("every page has a share picture", () => {
  assert.match(read("../app/layout.tsx"), /images: \[shareImage\]/);
  for (const entry of readdirSync(new URL("../app", import.meta.url), { recursive: true, encoding: "utf8" })) {
    if (!entry.endsWith("page.tsx")) continue;
    const source = read(`../app/${entry}`);
    if (/openGraph:/.test(source)) assert.match(source, /images:/, entry);
  }
});

test("portraits, gallery previews, and comic share pictures stay light", () => {
  const files = [...read("../lib/ministry-team.ts").matchAll(/image: "([^"]+)"/g)].map((match) => match[1]);
  for (const photo of JSON.parse(read("../content/gallery.json"))) if (photo.preview) files.push(photo.preview);
  for (const page of ["responsibility-faithfulness-in-action", "faith-compassion-love"]) {
    files.push(read(`../app/comics/${page}/page.tsx`).match(/images:\[\{url:"([^"]+)"/)![1]);
  }
  assert.equal(files.length, 9);
  for (const file of files) {
    assert.ok(statSync(new URL("../public" + file, import.meta.url)).size < 600_000, file);
  }
});

test("visitors who reach a missing page get links back into the site", () => {
  const page = read("../app/not-found.tsx");
  for (const href of ["/", "/bible-study", "/prayer"]) assert.ok(page.includes(`href="${href}"`), href);
});
