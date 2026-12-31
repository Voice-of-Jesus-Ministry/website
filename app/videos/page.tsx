import type { Metadata } from "next";
import Link from "next/link";
import { FacebookReel } from "../../components/FacebookReel";
import { lessonVideo, youtubeChannel, youtubeVideos } from "../../lib/ministry-public";

export const metadata: Metadata = {
  title: "Ministry Videos | Voice of Jesus Ministry",
  description: "Watch Voice of Jesus Ministry Bible study recordings, mission videos, and the Living According to God's Word lesson.",
  alternates: { canonical: "/videos" },
};

const videoGroups = [
  { category: "bible-study", heading: "Bible study recordings" },
  { category: "outreach", heading: "Mission and outreach" },
] as const;

export default function VideosPage() {
  return (
    <article className="container page narrow prose">
      <p className="eyebrow">WATCH AND STUDY</p>
      <h1>Ministry videos</h1>
      <p className="lede">
        Bible study recordings, mission videos, and lessons from Voice of Jesus Ministry.
      </p>

      <FacebookReel />

      <section aria-labelledby="youtube-heading">
        <h2 id="youtube-heading">{youtubeChannel.name}</h2>
        <p>
          Bible study recordings and mission videos from the ministry YouTube channel. Each video plays here; YouTube sets its cookies only after you press play.
        </p>
        <p><a className="text-link" href={youtubeChannel.url}>Open the channel on YouTube ↗</a></p>
        {videoGroups.map((group) => (
          <section key={group.category} aria-labelledby={`${group.category}-heading`}>
            <h3 id={`${group.category}-heading`}>{group.heading}</h3>
            <div className="youtube-grid">
              {youtubeVideos
                .filter((video) => video.category === group.category)
                .map((video) => (
                  <figure className="youtube-card" key={video.id}>
                    <div className="video-frame">
                      <iframe
                        title={`${video.title} (YouTube video)`}
                        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?rel=0`}
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                    <figcaption>
                      <strong>{video.title}</strong>{" "}
                      <a
                        className="text-link"
                        href={`https://www.youtube.com/watch?v=${encodeURIComponent(video.id)}`}
                        aria-label={`Watch ${video.title} on YouTube`}
                      >
                        Watch on YouTube ↗
                      </a>
                    </figcaption>
                  </figure>
                ))}
            </div>
          </section>
        ))}
      </section>

      <section aria-labelledby="lesson-heading">
        <h2 id="lesson-heading">{lessonVideo.title}</h2>
        <p>This lesson is hosted on the ministry site.</p>
        <video
          className="lesson-video"
          controls
          playsInline
          preload="none"
          poster={lessonVideo.poster}
          aria-labelledby="lesson-heading"
        >
          <source src={lessonVideo.src} type="video/webm" />
          Your browser does not support embedded video. <a href={lessonVideo.src}>Download the lesson</a>.
        </video>
        <p><Link className="text-link" href={lessonVideo.href}>Open the written lesson →</Link></p>
      </section>

      <p>
        <Link className="text-link" href="/#ministry-media">Outreach videos on the homepage →</Link>
        {" · "}
        <Link className="text-link" href="/bible-study/schedule">Weekly Bible study schedule →</Link>
      </p>
    </article>
  );
}
