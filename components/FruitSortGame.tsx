"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  fruitSortDeck,
  fruitVerse,
  nextSortResult,
  type SortKind,
} from "../lib/galatians-rewards";
import styles from "./StudyGamePlayer.module.css";

function shuffle<T>(items: readonly T[]) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

export default function FruitSortGame({ unlocked }: { unlocked: boolean }) {
  const [deck, setDeck] = useState(() => fruitSortDeck());
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [message, setMessage] = useState("");
  const [reduceMotion, setReduceMotion] = useState(false);
  const current = deck[index];
  const finished = started && index >= deck.length;
  const state = useRef({ current, finished, score, streak, started });
  state.current = { current, finished, score, streak, started };

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!started || finished) return;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [started, finished]);

  const prompt = useMemo(() => current?.word ?? "", [current]);

  function start() {
    setDeck(shuffle(fruitSortDeck()));
    setIndex(0);
    setScore(0);
    setStreak(0);
    setSeconds(0);
    setStarted(true);
    setMessage("Sort the word.");
  }

  function choose(kind: SortKind) {
    const snapshot = state.current;
    if (!snapshot.current || snapshot.finished) return;
    const correct = snapshot.current.kind === kind;
    const next = nextSortResult(snapshot.score, snapshot.streak, correct);
    setScore(next.score);
    setStreak(next.streak);
    setMessage(correct ? `Correct. Streak ${next.streak}.` : "Not that group. Streak reset.");
    setIndex((value) => value + 1);
  }

  useEffect(() => {
    if (!unlocked) return;
    const onKey = (event: KeyboardEvent) => {
      if (!state.current.started || state.current.finished) return;
      if (event.key === "1" || event.key === "ArrowLeft") choose("fruit");
      if (event.key === "2" || event.key === "ArrowRight") choose("flesh");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [unlocked]);

  if (!unlocked) {
    return (
      <section className={styles.bonus} aria-labelledby="bonus-game-title">
        <h3 id="bonus-game-title">Bonus game: Fruit of the Spirit</h3>
        <p>Pass the quiz to unlock.</p>
      </section>
    );
  }

  return (
    <section className={`${styles.bonus} ${reduceMotion ? styles.still : ""}`} aria-labelledby="bonus-game-title">
      <h3 id="bonus-game-title">Bonus game: Fruit of the Spirit</h3>
      <p>Sort each word from Galatians 5:19–23. Use the buttons, tap, or press 1 for Fruit of the Spirit and 2 for Works of the flesh.</p>
      {!started ? (
        <button type="button" className="button" onClick={start}>Start bonus game</button>
      ) : finished ? (
        <div>
          <p role="status">Finished. Score {score}. Time {seconds} seconds.</p>
          <blockquote>
            {fruitVerse.reference} (KJV): “{fruitVerse.text}”
          </blockquote>
          <button type="button" className="button" onClick={start}>Play again</button>
        </div>
      ) : (
        <div>
          <p>Score {score} · Streak {streak} · Time {seconds}s · Word {index + 1} of {deck.length}</p>
          <p className={styles.sortWord}>{prompt}</p>
          <div className={styles.modeActions}>
            <button type="button" className="button" onClick={() => choose("fruit")}>Fruit of the Spirit</button>
            <button type="button" className="button secondary" onClick={() => choose("flesh")}>Works of the flesh</button>
          </div>
          <p role="status" aria-live="polite">{message}</p>
        </div>
      )}
    </section>
  );
}
