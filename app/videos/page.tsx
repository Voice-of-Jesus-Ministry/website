import type { Metadata } from "next";
import Link from "next/link";
import { lessonVideo, youtubeChannel, youtubeVideos } from "../../lib/ministry-public";

export const metadata: Metadata = {
  title: "Ministry Videos | Voice of Jesus Ministry",
  description: "Watch the Living According to God's Word lesson and find the Voice of Jesus Network channel. Individual YouTube embeds appear here only when a video address is published in the site configuration.",
  alternates: { canonical: "/videos" },
};

export default function VideosPage() {
  return (
    <article className="container page narrow prose">
      <p className="eyebrow">WATCH AND STUDY</p>
      <h1>Ministry videos</h1>
      <p className="lede">
        Lesson recordings from Voice of Jesus Ministry, plus the teaching channel the site already links to.
      </p>

      <section aria-labelledby="youtube-heading">
        <h2 id="youtube-heading">{youtubeChannel.name}</h2>
            <p>
              Teaching videos are published on the ministry YouTube channel. This page links to that channel. A lesson is embedded here only after its video address is added to the site.
            </p>
        <p><a className="text-link" href={youtubeChannel.url}>Open {youtubeChannel.name} on YouTube ↗</a></p>
        {youtubeVideos.length > 0 ? (
          <div className="card-grid">
            {youtubeVideos.map((video) => (
              <figure className="feature-card" key={video.id}>
                <h3>{video.title}</h3>
                <div className="video-frame">
                  <iframe
                    title={video.title}
                    src={`https://www.youtube.com/embed/${encodeURIComponent(video.id)}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </figure>
            ))}
          </div>
        ) : (
          <p className="notice">Individual lesson embeds will appear here when a specific video address from the channel is published on this site. Until then, use the channel link above.</p>
        )}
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
