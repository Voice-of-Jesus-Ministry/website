import { shareImage } from "../../../lib/ministry-public";
import BibleStudyGame from "../../../components/BibleStudyGame";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Galatians 3 Bible Study: Saved by Faith, Living as God's Family | Voice of Jesus Ministry",
  description:
    "Study Galatians 3 verse by verse: Abraham's faith, the purpose of the law, God's promise, and our identity in Christ. Includes questions, prayer, and a 5-day reading plan.",
  alternates: { canonical: "/bible-study/galatians-3" },
  openGraph: {
    images: [shareImage],
    title: "Galatians 3 Bible Study: Faith, Promise, and Belonging",
    description: "A guided Galatians 3 study with Scripture, practical application, discussion questions, and prayer.",
    type: "article",
  },
};

export default function GalatiansThreeStudy() {
  return (
    <article className="container page study-article">
      <Link className="text-link study-back" href="/bible-study">
        ← All Bible studies
      </Link>
      <header className="study-header">
        <p className="eyebrow">GALATIANS SERIES · CHAPTER 3 · 30–40 MINUTE GROUP STUDY</p>
        <h1>Galatians 3: Saved by Faith, Living as God's Family</h1>
        <p className="lede">
          What makes someone right with God? Paul points us away from earning acceptance and
          toward trusting Jesus Christ, the promised blessing of Abraham.
        </p>
      </header>

      <aside className="notice study-readings" aria-label="Scripture readings">
        <strong>Start with Scripture</strong>
        <p>
          Read <a href="https://www.biblegateway.com/passage/?search=Galatians%203&version=KJV">Galatians 3 (KJV)</a> before the study.
          For background, compare <a href="https://www.biblegateway.com/passage/?search=Genesis%2015%3A1-6&version=KJV">Genesis 15:1–6</a> and
          <a href="https://www.biblegateway.com/passage/?search=Romans%204%3A1-8&version=KJV"> Romans 4:1–8</a>.
        </p>
        <p><strong>Key verse:</strong> Galatians 3:26 — “For ye are all the children of God by faith in Christ Jesus.” (KJV)</p>
      </aside>

      <div className="prose study-prose">
        <h2>Why Paul wrote this chapter</h2>
        <p>
          The churches in Galatia were being pressured to treat observance of the Mosaic law,
          especially circumcision, as a requirement for full belonging among God's people.
          Paul had already explained in <Link href="/bible-study/galatians-1-2">Galatians 1–2</Link> that
          people are justified through faith in Christ, not by works of the law.
          In chapter 3 he asks the Galatians to remember how their life with God began.
        </p>
        <p>
          This is not a rejection of good works or of the Old Testament. It is an argument about
          the <em>basis</em> of acceptance with God: the promise fulfilled in Christ is received by
          faith, and a faithful life grows from that relationship.
        </p>

        <h2>1. Begin where you began: faith (Galatians 3:1–5)</h2>
        <p>
          Paul reminds his readers that they received the Spirit through hearing with faith,
          not by proving themselves through rule-keeping. He challenges the assumption that
          they can now finish, by their own effort, what God began by grace.
        </p>
        <p><strong>Pause and consider:</strong> Where do we quietly replace dependence on God with a need to prove our worth?</p>

        <h2>2. Abraham believed God's promise (Galatians 3:6–9)</h2>
        <p>
          Paul reaches back to Genesis 15:6, where Abraham trusts God before the law of Moses
          was given. Those who share Abraham's faith share in the blessing promised to him.
          God's purpose always reached beyond one nation to the nations of the world.
        </p>
        <p>
          Grace does not mean that actions no longer matter. It means that faithful action is a
          response to God's goodness rather than a way to purchase it.
        </p>

        <h2>3. Christ bears the curse and opens the blessing (Galatians 3:10–14)</h2>
        <p>
          Paul explains why relying on law-keeping for righteousness cannot bring the life
          it promises: human obedience is incomplete. He then points to Christ's sacrificial
          death as the place where redemption is accomplished and Abraham's blessing reaches
          the Gentiles. The gift of the Spirit is received through faith.
        </p>
        <p>
          When guilt or spiritual exhaustion returns, this passage invites us to look first
          to Christ's work, rather than to a record of our successes and failures.
        </p>

        <h2>4. The promise is older than the law (Galatians 3:15–22)</h2>
        <p>
          Paul reasons that the law, given later, did not cancel God's earlier promise to
          Abraham. The law reveals transgression, while the promised inheritance depends
          on God's faithfulness. Paul identifies Christ as the promised offspring through
          whom the blessing comes.
        </p>
        <p>
          The law has a real purpose, but it cannot replace the promise. Both passages need
          to be read within the larger story of God's covenant and rescue.
        </p>

        <h2>5. A guardian until Christ; one family in Him (Galatians 3:23–29)</h2>
        <p>
          Paul describes the law as a guardian leading toward Christ. Now, through faith in
          Jesus, believers are called children of God. Baptism marks belonging to Christ,
          and distinctions that once divided people cannot determine who receives this
          inheritance.
        </p>
        <p>
          Galatians 3:28 is not a claim that everyone has identical backgrounds or
          experiences. It declares a shared standing in Christ across ethnic, social,
          and gender divisions. A community that believes this should make room at the
          table for people who might otherwise be overlooked.
        </p>

        <section className="study-reflection" aria-labelledby="discussion-heading">
          <h2 id="discussion-heading">Discussion questions</h2>
          <ol>
            <li>What did the Galatians receive through faith in verses 1–5, and why does Paul remind them?</li>
            <li>What does Abraham's example teach us about trusting God's promise?</li>
            <li>How can we honor God's commands without treating obedience as the price of salvation?</li>
            <li>Where do divisions or favoritism still affect our church or community?</li>
            <li>What is one specific way we could welcome someone as part of God's family this week?</li>
          </ol>
          <Link className="text-link" href="/tools">Save your reflections in the study workspace →</Link>
        </section>

        <h2>Suggested small-group outline</h2>
        <ol>
          <li><strong>5 minutes:</strong> Open with prayer and read Galatians 3 together.</li>
          <li><strong>10 minutes:</strong> Trace the movement from Abraham's promise to Christ.</li>
          <li><strong>15 minutes:</strong> Discuss faith, the law, and belonging.</li>
          <li><strong>5 minutes:</strong> Choose one act of faith expressed through love.</li>
        </ol>

        <h2>A five-day reading plan</h2>
        <ol>
          <li><strong>Day 1 — Galatians 3:1–5:</strong> Thank God for the gift of His Spirit.</li>
          <li><strong>Day 2 — Galatians 3:6–9:</strong> Write down a promise of God you need to remember.</li>
          <li><strong>Day 3 — Galatians 3:10–14:</strong> Reflect on the meaning of Christ's redemption.</li>
          <li><strong>Day 4 — Galatians 3:15–25:</strong> Ask how Scripture guides you toward Christ.</li>
          <li><strong>Day 5 — Galatians 3:26–29:</strong> Encourage or welcome someone who feels excluded.</li>
        </ol>

        <h2>Closing prayer</h2>
        <p>
          Father, thank You that our hope rests on Your faithful promise and not on our
          ability to earn Your love. Teach us to trust Jesus more deeply, to obey out of
          gratitude, and to welcome others as members of Your family. Let our faith be
          visible in humility, compassion, and love. In Jesus' name, amen.
        </p>

        <aside className="notice">
          <strong>Continue learning</strong>
          <p>
            Start with <Link href="/bible-study/galatians-1-2">Galatians 1–2</Link> if you missed
            the background. Continue with <Link href="/bible-study/galatians-4-6">Galatians 4–6</Link>.
            Our online Bible study meets Thursdays at 8 pm Eastern.
            Browse <Link href="/bible-study">all Bible studies</Link> or
            <a href="https://www.youtube.com/@VoiceofJesusMinistry"> watch ministry teaching videos</a>.
          </p>
        </aside>
      </div>
    <BibleStudyGame lesson="galatians-3"/>
    </article>
  );
}
