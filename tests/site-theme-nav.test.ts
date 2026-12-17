import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (file: string) => readFileSync(new URL(file, import.meta.url), "utf8");

test("homepage has an accessible mobile menu button", () => {
  const home = read("../public/ministry-home.html");
  const nav = home.match(/<nav class="topnav"[\s\S]*?<\/nav>/)?.[0] ?? "";
  assert.match(nav, /<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-links">/);
  assert.match(home, /links\.id = 'primary-links'/);
  assert.match(home, /e\.key === 'Escape'/);
  assert.match(home, /classList\.add\("js"\)/, "links stay visible without JavaScript");
});

test("app header uses the shared mobile menu", () => {
  const layout = read("../app/layout.tsx");
  assert.match(layout, /<MobileNav label="Main navigation">/);
  const nav = read("../components/MobileNav.tsx");
  assert.match(nav, /aria-expanded=\{open\}/);
  assert.match(nav, /aria-controls=\{navId\}/);
  assert.match(nav, /event\.key === "Escape"/);
});

test("site uses a true black theme without green surface tints", () => {
  const home = read("../public/ministry-home.html");
  const css = read("../app/globals.css");
  assert.match(home, /--bg:#000000;/);
  assert.match(home, /<meta name="color-scheme" content="dark" \/>/);
  assert.match(css, /body \{ background: #000000; \}/);
  for (const tint of ["#060909", "#15302b", "#10231d", "#0d1513", "#365145", "#a5d9d0"]) {
    assert.ok(!css.toLowerCase().includes(tint), `globals.css still uses ${tint}`);
    assert.ok(!home.toLowerCase().includes(tint), `homepage still uses ${tint}`);
  }
});
