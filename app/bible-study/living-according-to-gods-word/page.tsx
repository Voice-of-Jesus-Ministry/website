import BibleStudyGame from "../../../components/BibleStudyGame";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Living According to God's Word | Voice of Jesus Ministry",
  description: "Watch Living According to God's Word, a Bible study from Voice of Jesus Ministry.",
  alternates: { canonical: "/bible-study/living-according-to-gods-word" },
};

export default function LivingAccordingToGodsWord() {
  return (
    <article className="container page study-article">
      <Link className="text-link study-back" href="/bible-study">← All Bible studies</Link>
      <header className="study-header">
        <p className="eyebrow">BIBLE STUDY VIDEO</p>
        <h1>Living According to God&apos;s Word</h1>
        <p className="lede">Watch this Bible study from Voice of Jesus Ministry.</p>
      </header>
      <video controls playsInline preload="none" aria-label="Living According to God's Word" poster="/ministry-media/living-according-to-gods-word-poster.webp" style={{ display: "block", width: "100%", maxWidth: "900px", height: "auto", margin: "1.5rem 0" }}>
        <source src="/media/Bible%20Study/google_screen_recording_2025-02-03T12-51_47.803Z.webm" type="video/webm" />
        Your browser does not support embedded video. <a href="/media/Bible%20Study/google_screen_recording_2025-02-03T12-51_47.803Z.webm">Download the video</a>.
      </video>
    <p>Read alongside the video: <a href="https://www.biblegateway.com/passage/?search=Psalm%20119%3A105%3B%20James%201%3A22-25%3B%20Matthew%207%3A24-27&version=KJV">Psalm 119:105, James 1:22–25, and Matthew 7:24–27</a>.</p>
    <BibleStudyGame lesson="living-according-to-gods-word"/>
    </article>
  );
}
