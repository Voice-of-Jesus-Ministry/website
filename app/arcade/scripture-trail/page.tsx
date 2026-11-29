import type { Metadata } from "next";
import Link from "next/link";
import { ScriptureTrail } from "./ScriptureTrail";
import styles from "./trail.module.css";

export const metadata: Metadata = {
  title: "Scripture Trail | Voice of Jesus Ministry",
  description: "Follow six everyday encounters, make choices, and reflect on the Bible passages behind them.",
};

export default function ScriptureTrailPage() {
  return (
    <div className="container page">
      <nav className={styles.links} aria-label="Scripture Trail navigation">
        <Link className="text-link" href="/arcade">← All games</Link>
        <Link className="text-link" href="/bible-study">Open Bible study</Link>
      </nav>
      <p className="eyebrow">PLAY AND REFLECT</p>
      <h1>Scripture Trail</h1>
      <p className="lede">Six encounters turn Bible reading into everyday decisions. Choose any stop, reflect on the passage, and replay whenever you like. No timer or account required.</p>
      <ScriptureTrail />
    </div>
  );
}
