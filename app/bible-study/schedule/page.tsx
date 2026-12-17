import type { Metadata } from "next";
import Link from "next/link";
import { ministryStructuredData, weeklyBibleStudy, youtubeChannel } from "../../../lib/ministry-public";

export const metadata: Metadata = {
  title: "Bible Study Schedule | Voice of Jesus Ministry",
  description: "Join the weekly Voice of Jesus Ministry Bible study on Messenger, Thursdays at 8:00 p.m. Eastern Time, or study the free guides at your own pace.",
  alternates: { canonical: "/bible-study/schedule" },
};

export default function BibleStudySchedule() {
  const structuredData = ministryStructuredData();
  return (
    <article className="container page narrow prose">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <p className="eyebrow">WEEKLY GATHERING</p>
      <h1>Bible study schedule</h1>
      <p className="lede">
        The ministry meets online every {weeklyBibleStudy.day} at {weeklyBibleStudy.timeLabel} for {weeklyBibleStudy.summary.toLowerCase()}
      </p>
      <dl className="card-grid">
        <div className="feature-card">
          <h3>When</h3>
          <p>{weeklyBibleStudy.day}s at {weeklyBibleStudy.timeLabel}</p>
        </div>
        <div className="feature-card">
          <h3>Where</h3>
          <p>Online on {weeklyBibleStudy.place}</p>
        </div>
        <div className="feature-card">
          <h3>What we do</h3>
          <p>{weeklyBibleStudy.summary}</p>
        </div>
      </dl>
      <h2>How to join</h2>
      <p>Email the ministry or message Pastor Allen, then use the Messenger invite for the group.</p>
      <p>
        <a className="text-link" href={weeklyBibleStudy.messengerUrl}>Join on Messenger ↗</a>
        {" · "}
        <a className="text-link" href={weeklyBibleStudy.emailHref}>Email the ministry</a>
        {" · "}
        <a className="text-link" href={weeklyBibleStudy.pastorFacebook}>Message Pastor Allen on Facebook ↗</a>
      </p>
      <h2>Study at your own pace</h2>
      <p>The weekly meeting is optional. The guides on this site are free and do not require an account.</p>
      <p>
        <Link className="text-link" href="/bible-study">Browse Bible study guides →</Link>
        {" · "}
        <a className="text-link" href={youtubeChannel.url}>Voice of Jesus Ministry on YouTube ↗</a>
        {" · "}
        <Link className="text-link" href="/videos">Ministry videos →</Link>
      </p>
    </article>
  );
}
