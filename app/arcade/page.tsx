import Link from "next/link";
import { PracticeSummary } from "../../components/PracticeSummary";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Arcade | Voice of Jesus Ministry",
  description: "Explore Scripture Trail, Bible quizzes, Star Match, Quick Click, VIM Defender, and the Matrix of Conscience campaign.",

  alternates: { canonical: "/arcade" },
};

export default function Arcade() {
  return (
    <div className="container page" aria-label="Arcade home">
      <p className="eyebrow">THE ARCADE</p>
      <h1>Play with purpose.</h1>
      <p className="lede">
        Explore Scripture, solve a puzzle, or play the seven-chapter Matrix of Conscience campaign.
      </p>
      <p><Link className="text-link" href="/tools">Open your study notes →</Link></p>
      <PracticeSummary />
      <p><Link className="text-link" href="/account">View practice progress →</Link></p>
      <div className="card-grid two section">
        <Link className="feature-card" href="/arcade/scripture-trail">
          <span className="card-icon gold" aria-hidden="true">✦</span>
          <h2>Scripture Trail</h2>
          <p>Earn one star in each of seven everyday encounters. Follow the Scripture behind each decision and revisit any stop.</p>
          <span className="card-link">Explore the trail →</span>
        </Link>
        <Link className="feature-card" href="/arcade/bible-quiz" aria-label="Play Bible Study Quiz">
          <span className="card-icon" aria-hidden="true">Aa</span>
          <h2>Bible Study Quiz</h2>
          <p>Explore Scripture questions at your own pace. Review every answer with a reference.</p>
          <span className="card-link">Play Bible Quiz →</span>
        </Link>
        <Link className="feature-card" href="/arcade/star-match">
          <span className="card-icon gold" aria-hidden="true">★</span>
          <h2>Star Match</h2>
          <p>Line up matching shapes in a 12-move round or a 24-move marathon, or open practice. Cascading tiles, optional hints, and your saved personal best keep each run moving.</p>
          <span className="card-link">Play Star Match →</span>
        </Link>
        <Link className="feature-card" href="/arcade/quick-click" aria-label="Play Quick Click game">
          <span className="card-icon gold" aria-hidden="true">✦</span>
          <h2>Quick Click</h2>
          <p>Catch as many stars as you can in 20 seconds. Use touch, a mouse, or Tab and Enter.</p>
          <span className="card-link">Play Quick Click →</span>
        </Link>
        <Link className="feature-card" href="/arcade/vim-defender">
          <span className="card-icon" aria-hidden="true">⌨</span>
          <h2>VIM Defender</h2>
          <p>Clear five waves, practice Vim movement keys, and answer quick checkpoints to earn support drones.</p>
          <span className="card-link">Play VIM Defender →</span>
        </Link>
        <Link className="feature-card" href="/arcade/matrix-of-conscience" aria-label="Enter Matrix of Conscience campaign">
          <span className="card-icon gold" aria-hidden="true">✦</span>
          <h2>Matrix of Conscience</h2>
          <p>Follow one seven‑chapter story through defense, matching, space flight, and a maze. Answer Bible questions between levels and spend bonus points on the next mission.</p>
          <span className="card-link">Enter the campaign →</span>
        </Link>
      </div>
    </div>
  );
}
