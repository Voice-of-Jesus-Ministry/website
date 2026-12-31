import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Voice of Jesus Ministry",
  description: "This page has moved or no longer exists. Find Bible studies, prayer, and outreach from Voice of Jesus Ministry.",
};

export default function NotFound() {
  return (
    <div className="container page narrow">
      <p className="eyebrow">PAGE NOT FOUND</p>
      <h1>We couldn&apos;t find that page.</h1>
      <p className="lede">It may have moved, or the address may have a typo. These pages are a good place to start.</p>
      <div className="actions">
        <a className="text-link" href="/">Ministry home →</a>
        <Link className="text-link" href="/bible-study">Bible studies →</Link>
        <Link className="text-link" href="/prayer">Prayer →</Link>
        <Link className="text-link" href="/missions/2026">Mission 2026 →</Link>
      </div>
      <p className="section">Still can&apos;t find it? <a className="text-link" href="mailto:contact@voiceofjesusministry.net">Email the ministry</a>.</p>
    </div>
  );
}
