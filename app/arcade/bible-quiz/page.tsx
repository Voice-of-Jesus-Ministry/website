import Link from "next/link";
import type { Metadata } from "next";
import { BibleQuiz } from "../../../components/BibleQuiz";
export const metadata: Metadata = {
  title: "Bible Study Quiz | Voice of Jesus Ministry",
  description: "Try ten Scripture questions, review each passage, and practice the questions you miss.",

  alternates: { canonical: "/arcade/bible-quiz" },
};

export default function QuizPage() {
  return (
    <div className="container page narrow">
      <Link className="text-link" href="/arcade">
        ← All games
      </Link>
      <p className="eyebrow">LEARN AT YOUR OWN PACE</p>
      <h1>A closer look at Scripture.</h1>
      <BibleQuiz />
    </div>
  );
}
