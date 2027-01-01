import type { MetadataRoute } from "next";

const siteUrl = "https://www.voiceofjesusministry.net";

const pages = [
  "/",
  "/resources",
  "/resources/music",
  "/about",
  "/team",
  "/prayer",
  "/prayer/god-is-my-refuge",
  "/blog",
  "/gallery",
  "/missions/2026",
  "/bible-study",
  "/bible-study/schedule",
  "/videos",
  "/bible-study/rich-man-and-lazarus",
  "/bible-study/pressing-forward",
  "/bible-study/becoming-a-neighbor",
  "/bible-study/listening-that-leads-to-action",
  "/bible-study/living-according-to-gods-word",
  "/bible-study/responsibility",
  "/comics",
  "/comics/faith-compassion-love",
  "/comics/responsibility-faithfulness-in-action",
  "/bible-study/galatians-1-2",
  "/bible-study/galatians-3",
  "/bible-study/galatians-4-6",
  "/bible-study/peters-failure-and-restoration",
  "/bible-study/strength-for-the-weary",
  "/bible-study/the-heart-of-biblical-justice-and-mercy",
  "/bible-study/seven-stars",
  "/arcade",
  "/matrix/index.html",
  "/arcade/bible-quiz",
  "/arcade/scripture-trail",
  "/arcade/star-match",
  "/arcade/quick-click",
  "/arcade/vim-defender",
  "/tools",
  "/donate",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: new URL(path, siteUrl).toString(),
  }));
}
