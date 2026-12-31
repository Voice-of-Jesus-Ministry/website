import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { donationLink } from "../lib/donation-links.ts";

const read = (file: string) => readFileSync(new URL(file, import.meta.url), "utf8");
const source = read("../app/donate/page.tsx");

test("only stable live Stripe links pass the payment and portal shape checks", () => {
  assert.equal(donationLink(" https://buy.stripe.com/abc123 "), "https://buy.stripe.com/abc123");
  assert.equal(donationLink("https://billing.stripe.com/p/login/abc123", "portal"), "https://billing.stripe.com/p/login/abc123");
  assert.equal(donationLink("https://billing.stripe.com/p/login/test_abc123", "portal"), null);
  for (const value of [
    undefined, "", "https://buy.stripe.com/test_abc", "http://buy.stripe.com/abc",
    "https://checkout.stripe.com/c/pay/cs_test_abc", "https://buy.stripe.com.attacker.example/abc",
    "https://buy.stripe.com:444/abc", "https://office@buy.stripe.com/abc",
    "https://buy.stripe.com/abc?sample=1", "https://buy.stripe.com/abc#sample",
    "https://billing.stripe.com/p/login/abc123", "https://buy.stripe.com/",
  ]) assert.equal(donationLink(value), null, value);
});

test("donation tiers render only when their Stripe link is configured", () => {
  assert.doesNotMatch(source, /gofundme|gofund\.me|lemonsqueezy/i);
  for (const variable of [
    "STRIPE_DONATION_LINK_STUDENT_MONTHLY",
    "STRIPE_DONATION_LINK_STUDENT_ONETIME",
    "STRIPE_DONATION_LINK_CHROMEBOOK",
    "STRIPE_DONATION_LINK_FOUNDER_MONTHLY",
  ]) assert.ok(source.includes(variable), `missing tier: ${variable}`);
  assert.match(source, /href: donationLink\(process\.env\[gift\.variable\]\)/);
  assert.match(source, /\.filter\([^\n]*Boolean\(gift\.href\)\)/);
  assert.match(source, /options\.length > 0 &&/);
  assert.doesNotMatch(source, /being finalized|still being set up/i);
  assert.match(source, /donorPortal \?/);
  assert.match(source, /To change or cancel a recurring gift/);
});

test("About and Donate use the same separately verified tax status", () => {
  assert.match(source, /<MinistryTaxStatus donorPage \/>/);
  assert.match(read("../app/about/page.tsx"), /<MinistryTaxStatus \/>/);
  const tax = read("../components/MinistryTaxStatus.tsx");
  assert.match(tax, /process\.env\.MINISTRY_IRS_501C3_VERIFIED === "true"/);
  assert.match(tax, /received notice of tax-exempt approval/);
  assert.match(tax, /Request a donation acknowledgment/);
  assert.match(tax, /goods or services/);
  for (const page of [source, read("../app/layout.tsx"), read("../public/ministry-home.html")]) {
    assert.match(page, /EIN 43-2759368/);
  }
});

test("Bible study pages follow the same tax status setting", () => {
  for (const file of ["../app/bible-study/page.tsx", "../app/bible-study/rich-man-and-lazarus/page.tsx"]) {
    assert.match(read(file), /<MinistryTaxStatus \/>/, file);
    assert.doesNotMatch(read(file), /received (notice of )?tax-exempt approval/, file);
  }
});

test("the outreach section stays current and offers PayPal and the main Stripe options", () => {
  const home = read("../public/ministry-home.html");
  assert.match(home, /href="\/donate">Donate/);
  assert.equal([...home.matchAll(/href="\/donate(?:#[^"]*)?"/g)].length, 1);
  assert.match(home, /href="\/bible-study\/schedule"/);
  assert.match(source, /id="outreach-fundraiser" aria-labelledby="outreach-heading"/);
  assert.match(source, /id="ways-to-give"/);
  assert.match(source, /href="#ways-to-give"/);
  assert.doesNotMatch(source, /CHRISTMAS 2026|this fundraiser|so far in/);
  assert.match(source, /href="https:\/\/www\.paypal\.com\/ncp\/payment\/PLB-FP3CMEY565P6">\s*Donate \$5 with PayPal/);
  assert.match(source, /PayPal gifts are \$5 each/);
  assert.match(source, /Choose a different gift amount on Stripe/);
  assert.match(source, /href="#impact-heading"/);
  const mission = read("../app/missions/2026/page.tsx");
  assert.match(mission, /href="\/donate#ways-to-give"/);
  assert.doesNotMatch(mission, /gofundme|gofund\.me/i);
  assert.match(source, /STRIPE_DONATION_LINK_CUSTOM_ONETIME/);
});


test("nine new outreach photos are distributed across the homepage and fundraiser without duplicates", () => {
  assert.match(source, /<FundraiserPhotos \/>/);
  const gallery = read("../components/FundraiserPhotos.tsx");
  const home = read("../public/ministry-home.html");
  const grid = home.match(/<div class="gallery-grid" id="galleryGrid">[\s\S]*?<\/div>/)?.[0];
  assert.ok(grid);
  const fundraiser = [...gallery.matchAll(/file: "([^"]+)"/g)].map((match) => match[1]);
  const homepage = [...grid.matchAll(/src="\/images\/fundraiser\/christmas-2026\/([^"]+)\.webp"/g)].map((match) => match[1]);
  assert.equal(fundraiser.length, 6);
  assert.equal(homepage.length, 3);
  assert.equal(new Set([...fundraiser, ...homepage]).size, 9);
  assert.equal([...gallery.matchAll(/alt: "[^"]+"/g)].length, 6);
  assert.equal([...grid.matchAll(/<button class="g-item/g)].length, 6);
  assert.doesNotMatch(grid, /gallery-ca23027e2295|gallery-28f3971eb296/);
  assert.match(gallery, /<figcaption/);
  assert.match(gallery, /<details/);
  for (const file of [...fundraiser, ...homepage]) {
    const bytes = readFileSync(new URL("../public/images/fundraiser/christmas-2026/" + file + ".webp", import.meta.url));
    assert.equal(bytes.toString("ascii", 0, 4), "RIFF");
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
  }
});

test("fundraiser navigation excludes game progress while Arcade retains access", () => {
  const layout = read("../app/layout.tsx");
  assert.doesNotMatch(layout, /href="\/account"/);
  assert.match(layout, /href="\/donate">Donate/);
  assert.match(read("../app/arcade/page.tsx"), /href="\/account">View practice progress/);
});

test("homepage navigation is streamlined and duplicate donation buttons are removed", () => {
  const home = read("../public/ministry-home.html");
  const nav = home.match(/<nav class="topnav"[\s\S]*?<\/nav>/)?.[0];
  assert.ok(nav);
  const menus = [...nav.matchAll(/<div class="navlinks">([\s\S]*?)<\/div>/g)];
  assert.equal(menus.length, 1);
  for (const menu of menus) {
    const destinations = [...menu[1].matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(destinations, ["/donate", "#feeding", "#gallery", "#bible-study", "/resources"]);
  }
  assert.doesNotMatch(nav, /<details|mobile-sections/);
  assert.match(nav, /ministry-mark-144\.png/);
  assert.match(home, /\.navlinks\{[^}]*flex-wrap:nowrap/);
  assert.match(home, /id="help"/);
  assert.match(home, /id="feeding"/);
  const layout = read("../app/layout.tsx");
  assert.equal([...layout.matchAll(/href="\/donate"/g)].length, 1);
});
