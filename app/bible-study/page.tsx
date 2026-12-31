import type { Metadata } from "next";
import Link from "next/link";
import { MinistryTaxStatus } from "../../components/MinistryTaxStatus";
import { lessonAudio } from "../../lib/ministry-public";
import { originalStudyGuides } from "../../lib/bible-study-guides";
import styles from "./study-hub.module.css";

export const metadata: Metadata = {
  title: "Bible Study | Voice of Jesus Ministry",
  description: "Free Bible study guides for personal reading or groups. Explore the Good Samaritan, James, and Galatians, listen to a lesson, or practice with Scripture Trail.",
  alternates: { canonical: "/bible-study" },
};

type StudyCardProps = { href: string; label: string; title: string; summary: string; action: string };

function StudyCard({ href, label, title, summary, action }: StudyCardProps) {
  return (
    <Link className="feature-card" href={href}>
      <span className="tag">{label}</span>
      <h3>{title}</h3>
      <p>{summary}</p>
      <span className="card-link">{action} →</span>
    </Link>
  );
}

const otherStudies: StudyCardProps[] = [
  {
    href: "/bible-study/rich-man-and-lazarus",
    label: "Compassion & responsibility · Luke 16:19–31",
    title: "The Rich Man and Lazarus",
    summary: "Reflect on compassion, responsibility, and the cost of neglect, with discussion questions and a closing reflection.",
    action: "Read the study",
  },
  {
    href: "/bible-study/strength-for-the-weary",
    label: "Hope & renewal · Isaiah 40:28–31",
    title: "Strength for the Weary",
    summary: "Reflect on the meaning of waiting on God when faith or energy runs low. Includes group questions and prayer.",
    action: "Read the study",
  },
  {
    href: "/bible-study/the-heart-of-biblical-justice-and-mercy",
    label: "Justice & mercy · Exodus 22:21–25",
    title: "The Heart of Biblical Justice and Mercy",
    summary: "Explore how God calls his people to treat strangers and others who are vulnerable.",
    action: "Read the study",
  },
  {
    href: "/bible-study/peters-failure-and-restoration",
    label: "Grace & discipleship · 5 minute read",
    title: "From the Courtyard to the Shore: Peter’s Failure and Restoration",
    summary: "Follow Peter’s story from denial to a renewed calling. Includes reflection questions and a closing prayer.",
    action: "Read the study",
  },
  {
    href: "/bible-study/seven-stars",
    label: "Scripture & reflection · Revelation 1–2",
    title: "The Mystery of the Seven Stars",
    summary: "Explore John’s vision, faithful witness, and the way Christ’s light shapes ordinary choices.",
    action: "Read the study",
  },
];

export default function BibleStudy() {
  return (
    <div className="container page narrow">
      <header>
        <p className="eyebrow">READ. REFLECT. GROW.</p>
        <h1>Bible Study</h1>
        <p className="lede">Find a free guide for personal reading or group discussion. Start with a passage, talk through what it means, and choose one way to put it into practice. Most studies include a Scripture matching game and a quiz.</p>
        <p>Join our weekly online Bible study on Thursdays at 8 pm Eastern, or study here at your own pace. No account or payment is required to use these guides.</p>
        <p>
          <Link className="text-link" href="/bible-study/schedule">See the Thursday schedule →</Link>
          {" · "}
          <Link className="text-link" href="/videos">Watch ministry videos →</Link>
        </p>
      </header>
      <aside className="notice" aria-labelledby="ministry-announcement">
        <h2 id="ministry-announcement">A joyful announcement</h2>
        <MinistryTaxStatus />
        <p>Thank you for helping us share God&apos;s Word and support education and community outreach.</p>
        <p>Keep your donation receipt for your records. To request an acknowledgment or the ministry&apos;s current tax-exemption documentation, visit our donation page. Deductibility depends on applicable law and your circumstances.</p>
        <Link className="text-link" href="/donate">Support the ministry and learn about donation acknowledgments →</Link>
      </aside>
      <nav className={styles.pathways} aria-label="Bible Study sections">
        <a href="#start-here">Start here</a>
        <a href="#listen-and-study">Listen and study</a>
        <a href="#galatians">Galatians series</a>
        <a href="#more-studies">More studies</a>
      </nav>

      <section className="section" aria-labelledby="start-here">
        <h2 className={styles.sectionHeading} id="start-here">Start here: Put faith into practice</h2>
        <p>Each guide takes about 20–25 minutes and includes Scripture, discussion, a weekly practice, and prayer.</p>
        <div className="card-grid two">
          {originalStudyGuides.map((guide) => (
            <StudyCard
              key={guide.slug}
              href={`/bible-study/${guide.slug}`}
              label={`${guide.pathway} · ${guide.passage}`}
              title={guide.title}
              summary={guide.summary}
              action="Start the guide"
            />
          ))}
        </div>
        <aside className={`notice ${styles.practice}`} aria-label="Practice Scripture">
          <strong>Try what you’ve learned</strong>
          <p>Earn seven stars on Scripture Trail as you practice applying Bible passages to everyday decisions.</p>
          <Link className="text-link" href="/arcade/scripture-trail">Play Scripture Trail →</Link>
        </aside>
      </section>

      <section className="section" aria-labelledby="listen-and-study">
        <h2 className={styles.sectionHeading} id="listen-and-study">Listen and study</h2>
        <div className="card-grid two">
          <article className="feature-card">
            <span className="tag">Bible study audio</span>
            <h3 id="study-audio-title">Living According to God&apos;s Word</h3>
            <img className="lesson-art" src={lessonAudio.artwork} alt="" width={1200} height={675} loading="lazy" />
            <audio className="lesson-audio" controls preload="none" src={lessonAudio.src} aria-labelledby="study-audio-title" />
            <Link className="text-link" href="/bible-study/living-according-to-gods-word">Open the lesson →</Link>
          </article>
          <StudyCard
            href="/bible-study/responsibility"
            label="Pastor Lincoln · Christian living · 15–20 minutes"
            title="Responsibility: Faithfulness in Action"
            summary="Study stewardship, accountability, service, and integrity with Pastor Lincoln. Includes a sermon, discussion, prayer, and an interactive quiz."
            action="Start the study"
          />
        </div>
        <p className={styles.comics}><Link className="text-link" href="/comics">Explore the ministry comics →</Link></p>
      </section>

      <section className="section" aria-labelledby="galatians">
        <h2 className={styles.sectionHeading} id="galatians">Galatians: Grace, faith, and life in Christ</h2>
        <p>Read Paul’s letter in order. Start with the gospel of grace, then consider God’s promise, what it means to belong to Christ, and how freedom is lived by the Spirit.</p>
        <div className="card-grid two">
          <StudyCard
            href="/bible-study/galatians-1-2"
            label="Part one · Galatians 1–2"
            title="Standing Firm in the True Gospel"
            summary="Read Paul’s message about justification by faith, the unity of believers, and life in Christ."
            action="Begin the series"
          />
          <StudyCard
            href="/bible-study/galatians-3"
            label="Part two · Galatians 3 · 30–40 minutes"
            title="Saved by Faith, Living as God’s Family"
            summary="Explore Abraham, the purpose of the law, and our identity in Christ. Includes a five-day reading plan and group questions."
            action="Study Galatians 3"
          />
          <StudyCard
            href="/bible-study/galatians-4-6"
            label="Part three · Galatians 4–6 · 30–40 minutes"
            title="Free to Love, Led by the Spirit"
            summary="Explore adoption as God’s children, freedom that serves in love, the fruit of the Spirit, and new creation. Includes a five-day reading plan and group questions."
            action="Study Galatians 4–6"
          />
        </div>
      </section>

      <section className="section" aria-labelledby="more-studies">
        <h2 className={styles.sectionHeading} id="more-studies">More Bible studies</h2>
        <div className="card-grid two">
          {otherStudies.map((study) => <StudyCard key={study.href} {...study} />)}
        </div>
      </section>
    </div>
  );
}
