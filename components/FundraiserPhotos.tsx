import Image from "next/image";

type Photo = { file: string; caption: string; alt: string; landscape?: boolean };

const featured: Photo[] = [
  { file: "learning-together", caption: "Learning together", alt: "Children drawing with colored pencils at a wooden table" },
  { file: "sharing-and-listening", caption: "Sharing time together", alt: "Children gathered in a circle under the trees", landscape: true },
  { file: "serving-with-care", caption: "Serving with care", alt: "Adults working together beside a large cooking pot" },
];
const additional: Photo[] = [
  { file: "guiding-young-learners", caption: "Encouraging young learners", alt: "A leader helping children with a drawing activity" },
  { file: "outdoor-circle", caption: "Time to listen and learn", alt: "A group of children seated on the grass with a leader", landscape: true },
  { file: "community-kitchen", caption: "Care in everyday moments", alt: "Adults gathered beside a pot of food" },
];

function PhotoGrid({ photos }: { photos: Photo[] }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 160px), 1fr))", gap: "1rem" }}>
      {photos.map((photo) => (
        <figure key={photo.file} style={{ margin: 0, minWidth: 0 }}>
          <Image
            src={`/images/fundraiser/christmas-2026/${photo.file}.webp`}
            alt={photo.alt}
            width={photo.landscape ? 1536 : 1152}
            height={photo.landscape ? 1152 : 1536}
            sizes="(max-width: 480px) 90vw, (max-width: 800px) 42vw, 240px"
            style={{ width: "100%", height: "auto", aspectRatio: "4 / 5", objectFit: "contain", background: "#111", borderRadius: "0.5rem", display: "block" }}
          />
          <figcaption style={{ fontSize: "0.9rem", lineHeight: 1.4, marginTop: "0.4rem" }}>{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function FundraiserPhotos() {
  return (
    <section aria-labelledby="fundraiser-photos-heading" style={{ marginTop: "2rem" }}>
      <h3 id="fundraiser-photos-heading">Faith, fellowship, and practical care</h3>
      <p>See moments from the community outreach: children learning together, gathering in fellowship, and neighbors serving others.</p>
      <PhotoGrid photos={featured} />
      <details style={{ marginTop: "1rem" }}>
        <summary style={{ cursor: "pointer", padding: "0.5rem 0" }}>See more outreach photos</summary>
        <PhotoGrid photos={additional} />
      </details>
    </section>
  );
}
