"use client";

import { useMemo, useState, type RefObject } from "react";
import {
  missedQuizQuestions,
  type FillInBlank,
  type Question,
  type StudyPractice as StudyPracticeData,
} from "../lib/bible-study-games";
import styles from "./StudyGamePlayer.module.css";

const modes = [
  { id: "review", label: "Review what you missed" },
  { id: "flashcards", label: "Flashcards" },
  { id: "fill-in", label: "Fill in the blank" },
  { id: "matching", label: "Matching game" },
] as const;

export type StudyMode = (typeof modes)[number]["id"];

function shuffledIndexes(length: number) {
  const order = Array.from({ length }, (_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [order[index], order[swap]] = [order[swap], order[index]];
  }
  return order;
}

export default function StudyPractice({
  practice,
  quiz,
  answers,
  attempted,
  mode,
  onModeChange,
  onRetry,
  matches,
  matched,
  matchMessage,
  matchStatus,
  onMatch,
  onRestartMatch,
}: {
  practice: StudyPracticeData;
  quiz: readonly Question[];
  answers: Readonly<Record<number, number>>;
  attempted: boolean;
  mode: StudyMode;
  onModeChange: (mode: StudyMode) => void;
  onRetry: () => void;
  matches: readonly (readonly [string, string])[];
  matched: number;
  matchMessage: string;
  matchStatus: RefObject<HTMLParagraphElement | null>;
  onMatch: (reference: string) => void;
  onRestartMatch: () => void;
}) {
  const clue = matches[matched];
  const missed = missedQuizQuestions(quiz, answers);
  const [order, setOrder] = useState(() => practice.verses.map((_, index) => index));
  const [card, setCard] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [blankIndex, setBlankIndex] = useState(0);
  const [blankChoice, setBlankChoice] = useState<string | null>(null);
  const verse = practice.verses[order[card]];
  const blank: FillInBlank | undefined = practice.fillIns[blankIndex];
  const fullBlank = blank ? `${blank.before}${blank.answer}${blank.after}` : "";

  const tabIds = useMemo(() => modes.map((item) => `study-mode-${item.id}`), []);

  function moveTab(current: number, direction: number) {
    const next = (current + direction + modes.length) % modes.length;
    onModeChange(modes[next].id);
    document.getElementById(tabIds[next])?.focus();
  }

  return (
    <section className={styles.practice} aria-labelledby="study-this-title">
      <h3 id="study-this-title">Study this</h3>
      <div className={styles.tabs} role="tablist" aria-label="Study modes">
        {modes.map((item, index) => (
          <button
            key={item.id}
            id={tabIds[index]}
            type="button"
            role="tab"
            aria-selected={mode === item.id}
            aria-controls={`study-panel-${item.id}`}
            tabIndex={mode === item.id ? 0 : -1}
            className={mode === item.id ? "button" : "button secondary"}
            onClick={() => onModeChange(item.id)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                event.preventDefault();
                moveTab(index, 1);
              } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                event.preventDefault();
                moveTab(index, -1);
              } else if (event.key === "Home") {
                event.preventDefault();
                onModeChange(modes[0].id);
                document.getElementById(tabIds[0])?.focus();
              } else if (event.key === "End") {
                event.preventDefault();
                onModeChange(modes[modes.length - 1].id);
                document.getElementById(tabIds[modes.length - 1])?.focus();
              }
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {mode === "review" && (
        <div id="study-panel-review" role="tabpanel" aria-labelledby="study-mode-review">
          {!attempted ? (
            <p>Take the quiz first. After you check your answers, this review will show only the questions you missed.</p>
          ) : missed.length === 0 ? (
            <p>You did not miss any questions on this attempt.</p>
          ) : (
            <ol className={styles.reviewList}>
              {missed.map((item) => {
                const verseForQuestion = practice.verses[item.index];
                return (
                  <li key={item.prompt}>
                    <p><strong>{item.index + 1}. {item.prompt}</strong></p>
                    <p>Correct answer: {item.correct}</p>
                    <p>{item.explanation}</p>
                    {verseForQuestion && (
                      <blockquote>
                        {verseForQuestion.reference} (KJV): “{verseForQuestion.text}”
                      </blockquote>
                    )}
                  </li>
                );
              })}
            </ol>
          )}
          {attempted && (
            <button type="button" className="button" onClick={onRetry}>Try again</button>
          )}
        </div>
      )}

      {mode === "flashcards" && verse && (
        <div id="study-panel-flashcards" role="tabpanel" aria-labelledby="study-mode-flashcards">
          <p>Card {card + 1} of {practice.verses.length}</p>
          <button
            type="button"
            className={styles.flashcard}
            onClick={() => setFlipped((current) => !current)}
            aria-pressed={flipped}
          >
            <span className={styles.cardLabel}>{flipped ? "King James Version" : "Reference"}</span>
            <span>{flipped ? verse.text : verse.reference}</span>
          </button>
          <div className={styles.modeActions}>
            <button type="button" className="button secondary" onClick={() => setFlipped((current) => !current)}>Flip</button>
            <button
              type="button"
              className="button secondary"
              disabled={card === 0}
              onClick={() => {
                setCard((current) => current - 1);
                setFlipped(false);
              }}
            >
              Previous
            </button>
            <button
              type="button"
              className="button secondary"
              disabled={card === practice.verses.length - 1}
              onClick={() => {
                setCard((current) => current + 1);
                setFlipped(false);
              }}
            >
              Next
            </button>
            <button
              type="button"
              className="button secondary"
              onClick={() => {
                setOrder(shuffledIndexes(practice.verses.length));
                setCard(0);
                setFlipped(false);
              }}
            >
              Shuffle
            </button>
          </div>
        </div>
      )}

      {mode === "fill-in" && blank && (
        <div id="study-panel-fill-in" role="tabpanel" aria-labelledby="study-mode-fill-in">
          <p>Verse {blankIndex + 1} of {practice.fillIns.length}: {blank.reference}</p>
          <p className={styles.blankVerse}>
            {blank.before}
            <strong>{blankChoice ?? "______"}</strong>
            {blank.after}
          </p>
          <div className={styles.modeActions} role="group" aria-label={`Choices for ${blank.reference}`}>
            {blank.choices.map((choice) => (
              <button
                key={choice}
                type="button"
                className="button secondary"
                disabled={blankChoice != null}
                onClick={() => setBlankChoice(choice)}
              >
                {choice}
              </button>
            ))}
          </div>
          {blankChoice && (
            <p role="status">
              {blankChoice === blank.answer ? "Correct." : `The missing word is ${blank.answer}.`}
              {" "}
              {blank.reference} (KJV): “{fullBlank}”
            </p>
          )}
          <div className={styles.modeActions}>
            <button
              type="button"
              className="button secondary"
              disabled={blankIndex === 0}
              onClick={() => {
                setBlankIndex((current) => current - 1);
                setBlankChoice(null);
              }}
            >
              Previous verse
            </button>
            <button
              type="button"
              className="button"
              disabled={blankIndex === practice.fillIns.length - 1}
              onClick={() => {
                setBlankIndex((current) => current + 1);
                setBlankChoice(null);
              }}
            >
              Next verse
            </button>
          </div>
        </div>
      )}

      {mode === "matching" && (
        <div id="study-panel-matching" role="tabpanel" aria-labelledby="study-mode-matching">
          <p>Read the verse and choose the Scripture reference it describes. You can retry any match. This round covers all 10 quiz verses.</p>
          <p><strong>{matched} of {matches.length} verses matched</strong></p>
          {clue && (
            <>
              <p id="study-match-clue">{clue[1]}</p>
              <div className={styles.choices} role="group" aria-labelledby="study-match-clue">
                {[...matches.slice(1), matches[0]].map(([reference]) => (
                  <button
                    key={reference}
                    type="button"
                    className="button secondary"
                    aria-disabled={matches.slice(0, matched).some(([prior]) => prior === reference)}
                    onClick={() => {
                      if (!matches.slice(0, matched).some(([prior]) => prior === reference)) onMatch(reference);
                    }}
                  >
                    {reference}
                  </button>
                ))}
              </div>
            </>
          )}
          <p ref={matchStatus} role="status" tabIndex={-1}>{matchMessage}</p>
          <button type="button" className="button secondary" onClick={onRestartMatch}>Restart matching</button>
        </div>
      )}
    </section>
  );
}
