"use client";

import { useState } from "react";

const reelUrl = "https://www.facebook.com/reel/1861569071310396/";
const playerUrl = new URL("https://www.facebook.com/plugins/video.php");
playerUrl.searchParams.set("href", reelUrl);
playerUrl.searchParams.set("show_text", "false");
playerUrl.searchParams.set("width", "340");

export function FacebookReel() {
  const [loaded, setLoaded] = useState(false);

  return (
    <section id="facebook-reel" aria-labelledby="facebook-reel-heading">
      <h2 id="facebook-reel-heading">Facebook reel</h2>
      <p>Watch the reel here, or open it directly on Facebook.</p>
      <figure className="youtube-card" style={{ maxWidth: 380, margin: "1rem auto" }}>
        {loaded ? (
          <div className="video-frame" style={{ aspectRatio: "9 / 16" }}>
            <iframe
              title="Facebook reel by Gabe Poirot"
              src={playerUrl.toString()}
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        ) : (
          <div style={{ display: "grid", gap: "1rem", padding: "1.5rem 0.5rem", textAlign: "center" }}>
            <button type="button" className="button" onClick={() => setLoaded(true)}>
              Load Facebook reel
            </button>
            <small>Loading the player connects to Facebook, which may use cookies.</small>
          </div>
        )}
        <figcaption>
          <strong>Gabe Poirot · Facebook</strong>
          <a className="text-link" href={reelUrl}>Watch on Facebook ↗</a>
          <small>If the embedded player is unavailable, use this link.</small>
        </figcaption>
      </figure>
    </section>
  );
}
