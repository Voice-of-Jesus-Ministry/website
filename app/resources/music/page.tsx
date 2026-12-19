import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Instrumental Music | Voice of Jesus Ministry",
  description: "Listen to a small collection of gentle instrumental demo tracks from Voice of Jesus Ministry.",
  alternates: { canonical: "/resources/music" },
};

const tracks = [
  { title: "Morning Light", style: "Piano", file: "morning-light" },
  { title: "Porchside", style: "Acoustic", file: "porchside" },
  { title: "Blue Horizon", style: "Ambient", file: "blue-horizon" },
  { title: "Quiet Pines", style: "Ambient", file: "quiet-pines" },
  { title: "Still Keys", style: "Piano", file: "still-keys" },
  { title: "Golden Hour", style: "Acoustic", file: "golden-hour" },
];

const audioOrigin = "https://amazing-grace-music-center.gulfnexus.chatgpt.site/assets";

export default async function MusicPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; style?: string }>;
}) {
  const params = await searchParams;
  const query = (params.q ?? "").trim().toLowerCase();
  const style = params.style ?? "All";
  const filtered = tracks.filter((track) =>
    (style === "All" || track.style === style) &&
    (!query || track.title.toLowerCase().includes(query) || track.style.toLowerCase().includes(query))
  );

  return (
    <main className="container">
      <section className="hero">
        <div>
          <p className="eyebrow">VOICE OF JESUS MINISTRY · MUSIC</p>
          <h1>Instrumental music for a quiet moment.</h1>
          <p className="lede">
            Browse gentle piano, acoustic, and ambient demo tracks. These are instrumental recordings, not worship songs or ministry teachings.
          </p>
          <div className="actions">
            <Link className="text-link" href="/resources">Back to resources <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="music-library">
        <div className="section-heading">
          <div>
            <p className="eyebrow">LISTEN &amp; REFLECT</p>
            <h2 id="music-library">Music library</h2>
          </div>
        </div>
        <form action="/resources/music" method="get" className="actions" role="search">
          <label>
            Search tracks
            <input type="search" name="q" defaultValue={params.q} placeholder="Search by title or style" />
          </label>
          <label>
            Style
            <select name="style" defaultValue={style}>
              <option>All</option><option>Acoustic</option><option>Ambient</option><option>Piano</option>
            </select>
          </label>
          <button type="submit">Filter</button>
        </form>
        <div className="home-resources">
          {filtered.map((track) => {
            const src = `${audioOrigin}/${track.file}.mp3`;
            return (
              <article key={track.file}>
                <p className="eyebrow">{track.style}</p>
                <h3>{track.title}</h3>
                <audio controls preload="none" src={src} aria-label={`Play ${track.title}`}>
                  Your browser does not support audio playback.
                </audio>
                <p><a className="text-link" href={src} download>Download track</a></p>
              </article>
            );
          })}
          {filtered.length === 0 && <p>No tracks match those filters.</p>}
        </div>
        <p className="quiet">Audio files are currently served from the original music app while the library is hosted here.</p>
      </section>
    </main>
  );
}
