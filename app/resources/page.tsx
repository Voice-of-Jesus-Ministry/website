import type { Metadata } from "next";
import { shareImage } from "../../lib/ministry-public";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Free Bible Studies, Prayer & Christian Learning | Voice of Jesus Ministry",
  description: "Explore free Bible studies, prayer, and Scripture-based learning with Voice of Jesus Ministry. Join our Thursday 8 pm Eastern Bible study or learn at your own pace.",
  alternates: { canonical: "/resources" },
  openGraph: {
    images: [shareImage],
    title: "Voice of Jesus Ministry | Bible Study, Prayer & Discipleship",
    description: "Read, reflect, and grow in faith with free Bible studies and Christian resources.",
    type: "website",
  },
};

export default function Resources() {
  return (
    <div className="container">
      <section className="hero">
        <div>
          <p className="eyebrow">THE VOICE OF JESUS MINISTRY</p>
          <h1>
            Rooted in Scripture.
            <br />Growing in grace.
          </h1>
          <p className="lede">
            Explore the words of Jesus through Bible study, prayer, and thoughtful play.
            Learn at your own pace, then share the journey with our community.
          </p>
          <div className="actions">
            <Link className="text-link" href="/prayer">
              Read our featured prayer <span aria-hidden="true">→</span>
            </Link>
            <Link className="text-link" href="/bible-study">
              Explore free Bible studies <span aria-hidden="true">→</span>
            </Link>
            <Link className="text-link" href="/resources/music">
              Listen to instrumental music <span aria-hidden="true">→</span>
            </Link>
            <Link className="text-link" href="/arcade/bible-quiz">
              Try a Bible quiz <span aria-hidden="true">→</span>
            </Link>
            <a
              className="text-link"
              href="https://www.youtube.com/@VoiceofJesusMinistry"
            >
              Watch our teachings ↗
            </a>
          </div>
          <p className="quiet">
            Free to explore. No payment or account required.
          </p>
        </div>
        <figure className="ministry-photo">
          <Image
            src="/media/photos/2026/mission/m26.jpg"
            alt="Children and families gathered at a community event"
            width={4000}
            height={3000}
            sizes="(max-width: 620px) calc(100vw - 36px), (max-width: 700px) calc(100vw - 64px), (max-width: 1244px) 44vw, 520px"
            fetchPriority="high"
          />
        </figure>
      </section>

      <section className="section" aria-labelledby="bible-study-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">READ. REFLECT. GROW.</p>
            <h2 id="bible-study-heading">Bible Study</h2>
          </div>
          <Link className="text-link" href="/bible-study">Explore the studies →</Link>
        </div>
        <article className="home-editorial">
          <span className="tag">NEW · GALATIANS 3 BIBLE STUDY</span>
          <h3><Link href="/bible-study/galatians-3">Saved by Faith, Living as God's Family</Link></h3>
          <p>Explore God's promise to Abraham, why the law matters, and how we belong in Christ. Includes discussion questions, a five-day reading plan, and a closing prayer.</p>
          <Link className="text-link" href="/bible-study/galatians-3">Read the new study →</Link>
        </article>
        <article className="home-editorial">
          <span className="tag">GRACE &amp; DISCIPLESHIP</span>
          <h3><Link href="/bible-study/peters-failure-and-restoration">From the Courtyard to the Shore: Peter's Failure and Restoration</Link></h3>
          <p>Between two fires, Peter discovers the limits of his own strength and the restoring mercy of Jesus.</p>
        </article>
      </section>
      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">START SOMETHING GOOD</p>
            <h2>Read. Reflect. Put faith into practice.</h2>
          </div>
          <Link className="text-link" href="/arcade">
            See all games →
          </Link>
        </div>
        <div className="home-resources">
          <article><h3><Link href="/arcade/bible-quiz">Bible Study Quiz</Link></h3><p>Ten questions, thoughtful feedback, and Scripture references to keep exploring.</p></article>
          <article><h3><Link href="/arcade/matrix-of-conscience">Matrix of Conscience</Link></h3><p>Seven gameplay levels with Bible questions between missions. Spend earned points on your next level.</p></article>
        </div>
      </section>
      <section className="home-community">
        <div>
          <p className="eyebrow">GROW TOGETHER</p>
          <h2>There's a place for you here.</h2>
          <p>
            Join our online Bible study on Thursdays at 8 pm Eastern, or catch
            up with a teaching whenever you have a quiet moment.
          </p>
        </div>
        <div className="actions">
          <a className="text-link" href="https://m.me/cm/AbYwya7_jv6a4Y_v/?send_source=cm%3Acopy_invite_link">
            Join Bible study ↗
          </a>
          <a
            className="text-link"
            href="https://www.youtube.com/@VoiceofJesusMinistry"
          >
            Watch recordings ↗
          </a>
        </div>
      </section>
      <section className="section" aria-labelledby="ministry-photos">
        <h2 id="ministry-photos">More from the ministry</h2>
        <div className="resources-gallery">
          <figure className="ministry-photo">
            <img src="/media/photos/2026/mission/Allan.jpg" alt="Pastor Allen speaking with children in an open-air shelter" width="320" height="240" loading="lazy" decoding="async" />
          </figure>
          <figure className="ministry-photo">
            <img src="/media/photos/2026/mission/study.jpg" alt="Bible study gathering" width="320" height="240" loading="lazy" decoding="async" />
          </figure>
        </div>
      </section>
    </div>
  );
}
