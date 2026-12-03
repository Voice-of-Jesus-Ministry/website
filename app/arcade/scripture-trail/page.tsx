import type { Metadata } from "next";
import Link from "next/link";
import { ScriptureTrail } from "./ScriptureTrail";
import { TrailMusic } from "./TrailMusic";
import styles from "./trail.module.css";

export const metadata: Metadata = {
  title: "Scripture Trail | Voice of Jesus Ministry",
  description: "Earn seven stars by applying seven Bible passages to everyday decisions.",
};

export default function ScriptureTrailPage() {
  return (
    <div className="container page">
      <nav className={styles.links} aria-label="Scripture Trail navigation">
        <Link className="text-link" href="/arcade">← All games</Link>
        <Link className="text-link" href="/bible-study">Open Bible study</Link>
      </nav>
      <p className="eyebrow">SEVEN STAR CHALLENGE</p>
      <h1>Scripture Trail</h1>
      <p className="lede">Seven everyday encounters turn Bible reading into decisions you can practice. Choose any stop, earn a star, and reflect on the passage. No timer or account required.</p>
      <TrailMusic />
      <ScriptureTrail />
      <p><Link className="text-link" href="/bible-study/seven-stars">Read The Mystery of the Seven Stars →</Link></p>
    </div>
  );
}
