import type { Metadata } from "next";
import Link from "next/link";
import { MissionPhoto, publicAssetSrc } from "../../components/MissionPhoto";
import photos from "../../content/gallery.json";

export const metadata: Metadata = {
  title: "Photo Gallery | Voice of Jesus Ministry",
  description: "Mission 2026 photos from Voice of Jesus Ministry: the journey, students, and fellowship in a coastal community.",
  alternates: { canonical: "/gallery" },
};

const groups = ["The journey of faith", "Reaching the next generation", "Inspirational moments"];

export default function Gallery() {
  return (
    <article className="container page mission-page">
      <header className="mission-heading">
        <p className="eyebrow">PHOTO GALLERY</p>
        <h1>Mission 2026 in photos</h1>
        <p className="lede">
          Pictures from the ministry&apos;s coastal outreach: travel, Bible teaching, and time with students.
        </p>
        <p>
          <Link className="text-link" href="/missions/2026">Read the Mission 2026 letter →</Link>
        </p>
      </header>
      <section className="mission-gallery" aria-labelledby="gallery-heading">
        <h2 id="gallery-heading">The people. The journey. The fellowship.</h2>
        {groups.map((group) => (
          <section key={group} className="mission-album" aria-label={group}>
            <h3>{group}</h3>
            <div className="mission-photo-grid">
              {photos.filter((photo) => photo.category === group).map((photo) => (
                <figure key={photo.id}>
                  <a href={publicAssetSrc(photo.src)} target="_blank" rel="noopener noreferrer" aria-label={`View full photo: ${photo.title}`}>
                    <MissionPhoto src={photo.src} preview={photo.preview} alt={photo.alt} width={photo.width} height={photo.height} />
                  </a>
                  <figcaption>
                    <h4>{photo.title}</h4>
                    <p>{photo.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </section>
    </article>
  );
}
