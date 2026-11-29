import type { Metadata } from "next";
import Link from "next/link";
import BibleStudyGame from "../../components/BibleStudyGame";
import type { StudyGuide } from "../../lib/bible-study-guides";

export function studyGuideMetadata(guide: StudyGuide): Metadata {
  return {
    title: `${guide.title} (${guide.passage}) | Voice of Jesus Ministry`,
    description: guide.summary,
    alternates: { canonical: `/bible-study/${guide.slug}` },
  };
}

export default function StudyGuideArticle({ guide }: { guide: StudyGuide }) {
  return (
    <article className="container page study-article">
      <Link className="text-link study-back" href="/bible-study#start-here">← All Bible studies</Link>
      <header className="study-header">
        <p className="eyebrow">{guide.pathway} · {guide.passage} · 20–25 minute study</p>
        <h1>{guide.title}</h1>
        <p className="lede">{guide.summary}</p>
        <p><a className="text-link" href="#study-game">Jump to the lesson game and quiz →</a></p>
      </header>
      <aside className="notice study-readings" aria-label="Scripture reading">
        <strong>Read the passage first</strong>
        <p><a href={guide.scriptureUrl}>{guide.passage} (World English Bible)</a></p>
        <p>{guide.readingPrompt}</p>
      </aside>
      <div className="prose study-prose">
        <section aria-labelledby="setting">
          <h2 id="setting">The setting</h2>
          <p>{guide.context}</p>
        </section>
        {guide.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p><strong>Read: {section.reading}</strong></p>
            <p>{section.text}</p>
          </section>
        ))}
        <section className="study-reflection" aria-labelledby="discussion">
          <h2 id="discussion">Discussion and reflection</h2>
          <p>On your own, write a few sentences in response. In a group, choose two or three questions and give everyone time to think before sharing.</p>
          <ol>{guide.questions.map((question) => <li key={question}>{question}</li>)}</ol>
        </section>
        <section aria-labelledby="next-steps">
          <h2 id="next-steps">Put it into practice this week</h2>
          <ol>{guide.steps.map((step) => <li key={step.title}><strong>{step.title}:</strong> {step.text}</li>)}</ol>
        </section>
        <section aria-labelledby="closing-prayer">
          <h2 id="closing-prayer">Closing prayer</h2>
          <p>{guide.prayer}</p>
        </section>
        <BibleStudyGame lesson={guide.slug} />
        <aside className="notice" aria-label="Continue learning">
          <strong>Keep reading and practicing</strong>
          <p><Link href={guide.nextStudy.href}>Next study: {guide.nextStudy.title} →</Link></p>
          <p><Link href="/arcade/scripture-trail">Practice what you read in Scripture Trail →</Link></p>
        </aside>
      </div>
    </article>
  );
}
