"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  emptyTrailJournal,
  readTrailJournal,
  recordTrailChoice,
  SCRIPTURE_TRAIL_KEY,
  trailEncounters,
} from "../../../lib/scripture-trail";
import type { TrailJournal } from "../../../lib/scripture-trail";
import styles from "./trail.module.css";

export function ScriptureTrail() {
  const [journal, setJournal] = useState<TrailJournal>(emptyTrailJournal);
  const [active, setActive] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [canSave, setCanSave] = useState(true);
  const [confirmReset, setConfirmReset] = useState(false);
  const sceneHeading = useRef<HTMLHeadingElement>(null);
  const feedbackHeading = useRef<HTMLHeadingElement>(null);
  const resetButton = useRef<HTMLButtonElement>(null);
  const shouldFocusScene = useRef(false);
  const encounter = trailEncounters[active];
  const done = journal.cleared.length === trailEncounters.length;

  useEffect(() => {
    try {
      setJournal(readTrailJournal(localStorage.getItem(SCRIPTURE_TRAIL_KEY)));
    } catch {
      setCanSave(false);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (shouldFocusScene.current) {
      sceneHeading.current?.focus();
      shouldFocusScene.current = false;
    }
  }, [active, choice]);

  useEffect(() => {
    if (choice !== null) feedbackHeading.current?.focus();
  }, [choice]);

  function save(next: TrailJournal) {
    setJournal(next);
    try {
      localStorage.setItem(SCRIPTURE_TRAIL_KEY, JSON.stringify(next));
      setCanSave(true);
    } catch {
      setCanSave(false);
    }
  }

  function visit(index: number) {
    if (active === index && choice === null) {
      sceneHeading.current?.focus();
      return;
    }
    shouldFocusScene.current = true;
    setActive(index);
    setChoice(null);
  }

  function answer(index: number) {
    if (!ready || choice !== null) return;
    setChoice(index);
    const next = recordTrailChoice(journal, encounter.id, index);
    if (next !== journal) save(next);
  }

  function finishReset() {
    save(emptyTrailJournal());
    setConfirmReset(false);
    visit(0);
  }

  return (
    <div className={styles.layout}>
      <section className={styles.map} aria-labelledby="trail-map-title">
        <h2 id="trail-map-title">Trail map</h2>
        <p className={styles.starTrack} aria-hidden="true">
          {trailEncounters.map((stop) => (
            <span key={stop.id} className={journal.cleared.includes(stop.id) ? styles.earnedStar : styles.emptyStar}>
              {journal.cleared.includes(stop.id) ? "★" : "☆"}
            </span>
          ))}
        </p>
        <p role="status">{done ? "Seven Star Trail complete! " : ""}{journal.cleared.length} of {trailEncounters.length} stars earned.</p>
        <p className={styles.note}>Earn one star at each stop by choosing the response that best fits the passage. Replay any stop without earning a duplicate star.</p>
        <ol className={styles.stops}>
          {trailEncounters.map((stop, index) => (
            <li key={stop.id}>
              <button type="button" aria-pressed={active === index} onClick={() => visit(index)}>
                <span>{index + 1}. {stop.title}</span>
                <small>
                  <span aria-hidden="true">{journal.cleared.includes(stop.id) ? "★ " : "☆ "}</span>
                  {journal.cleared.includes(stop.id) ? "Earned" : "Open"}
                </small>
              </button>
            </li>
          ))}
        </ol>
        <p className={styles.note}>{canSave ? "Progress stays on this device." : "This browser did not save progress. You can still play this round."}</p>
        <button type="button" ref={resetButton} disabled={!ready || journal.cleared.length === 0} onClick={() => setConfirmReset(true)}>Reset trail progress</button>
        {confirmReset && (
          <div className={styles.reset} role="group" aria-label="Confirm trail reset">
            <p>This clears the stars you earned on this device only.</p>
            <button type="button" onClick={finishReset}>Clear earned stars</button>
            <button type="button" onClick={() => { setConfirmReset(false); resetButton.current?.focus(); }}>Cancel</button>
          </div>
        )}
      </section>

      <section className={styles.scene} aria-labelledby="trail-scene-title">
        <p className="eyebrow">STOP {active + 1} / {trailEncounters.length}</p>
        <h2 id="trail-scene-title" ref={sceneHeading} tabIndex={-1}>{encounter.title}</h2>
        <p>{encounter.scene}</p>
        {choice === null ? (
          <div className={styles.choices} role="group" aria-label="Choose your response">
            {encounter.choices.map((text, index) => <button key={text} type="button" disabled={!ready} onClick={() => answer(index)}>{text}</button>)}
          </div>
        ) : (
          <div className={styles.feedback}>
            <h3 ref={feedbackHeading} tabIndex={-1}>{choice === encounter.answer ? "Stop complete" : "Take another look"}</h3>
            {choice === encounter.answer && <p><span className={styles.earnedStar} aria-hidden="true">★</span> Star earned for this stop.</p>}
            <p>Your choice: {encounter.choices[choice]}</p>
            {choice !== encounter.answer && <p><strong>A closer fit:</strong> {encounter.choices[encounter.answer]}</p>}
            <p><strong>{encounter.reference}:</strong> {encounter.explanation}</p>
            <p><strong>Discuss:</strong> {encounter.reflection}</p>
            {encounter.guide && <p><Link className="text-link" href={encounter.guide}>Open the {encounter.reference.split(" ")[0]} study guide →</Link></p>}
            <div className={styles.actions}>
              <button type="button" onClick={() => visit(active)}>{choice === encounter.answer ? "Replay this stop" : "Try this stop again"}</button>
              <button type="button" onClick={() => visit((active + 1) % trailEncounters.length)}>{active === trailEncounters.length - 1 ? "Return to the first stop" : "Next stop"}</button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
