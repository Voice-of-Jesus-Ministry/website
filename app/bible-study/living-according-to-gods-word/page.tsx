import BibleStudyGame from "../../../components/BibleStudyGame";
import type { Metadata } from "next";
import Link from "next/link";
import { lessonAudio } from "../../../lib/ministry-public";

export const metadata: Metadata = {
  title: "Living According to God's Word | Voice of Jesus Ministry",
  description: "Listen to Living According to God's Word, a Bible study from Voice of Jesus Ministry.",
  alternates: { canonical: "/bible-study/living-according-to-gods-word" },
};

export default function LivingAccordingToGodsWord() {
  return (
    <article className="container page study-article">
      <Link className="text-link study-back" href="/bible-study">← All Bible studies</Link>
      <header className="study-header">
        <p className="eyebrow">BIBLE STUDY AUDIO</p>
        <h1>Living According to God&apos;s Word</h1>
        <p className="lede">Listen to this Bible study from Voice of Jesus Ministry.</p>
      </header>
      <img className="lesson-art" src={lessonAudio.artwork} alt="" width={1200} height={675} />
      <audio className="lesson-audio" controls preload="none" src={lessonAudio.src} aria-label={lessonAudio.title} />
      <p><a className="text-link" href={lessonAudio.src} download>Download the audio</a> ({lessonAudio.length})</p>
    <p>Read along as you listen: <a href="https://www.biblegateway.com/passage/?search=Psalm%20119%3A105%3B%20James%201%3A22-25%3B%20Matthew%207%3A24-27&version=KJV">Psalm 119:105, James 1:22–25, and Matthew 7:24–27</a>.</p>
    <BibleStudyGame lesson="living-according-to-gods-word"/>
    </article>
  );
}
