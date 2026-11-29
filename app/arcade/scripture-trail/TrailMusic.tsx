"use client";

import { useEffect, useRef, useState } from "react";
import soundtrack from "./trail-music.json";
import styles from "./trail.module.css";

export function TrailMusic() {
  const audio = useRef<HTMLAudioElement>(null);
  const request = useRef(0);
  const wantsMusic = useRef(false);
  const [state, setState] = useState<"off" | "loading" | "on" | "error">("off");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const player = audio.current;
    return () => {
      ++request.current;
      wantsMusic.current = false;
      player?.pause();
    };
  }, []);

  function stop() {
    ++request.current;
    wantsMusic.current = false;
    audio.current?.pause();
    setState("off");
  }

  async function play(track: number) {
    const player = audio.current;
    if (!player) return;
    const currentRequest = ++request.current;
    wantsMusic.current = true;
    setState("loading");
    const src = `/media/music/scripture-trail/${soundtrack[track].file}`;
    if (player.getAttribute("src") !== src || player.error) player.src = src;
    try {
      await player.play();
      if (request.current === currentRequest) setState("on");
    } catch {
      if (request.current !== currentRequest) return;
      wantsMusic.current = false;
      setState("error");
    }
  }

  function select(next: number) {
    setIndex(next);
    if (wantsMusic.current) void play(next);
    else setState("off");
  }

  const nextTrack = () => select((index + 1) % soundtrack.length);

  return (
    <section className={styles.music} aria-label="Scripture Trail audio">
      <button className={styles.musicToggle} type="button" aria-pressed={state === "on"} onClick={() => wantsMusic.current ? stop() : void play(index)}>
        Background music<span aria-hidden="true">: {state === "on" ? "On" : state === "loading" ? "Starting…" : "Off"}</span>
      </button>
      <button className={styles.musicToggle} type="button" onClick={nextTrack}>Next track</button>
      <label className={styles.trackPicker}>
        Soundtrack
        <select value={index} onChange={event => select(Number(event.currentTarget.value))}>
          {soundtrack.map((track, number) => <option key={track.file} value={number}>{track.title} ({track.game})</option>)}
        </select>
      </label>
      {state === "error" && <p className={styles.musicNotice} role="status">This track couldn’t play. Try again or choose another track.</p>}
      <audio ref={audio} preload="none" onEnded={nextTrack} onError={() => {
        if (!wantsMusic.current) return;
        wantsMusic.current = false;
        ++request.current;
        setState("error");
      }} />
    </section>
  );
}
