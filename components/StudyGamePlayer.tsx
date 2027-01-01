"use client";

import { useRef, useState } from "react";
import { quizMeetsPassThreshold, quizResultMessage, type StudyGame, type StudyGameId } from "../lib/bible-study-games";
import { lessonRewardUnlocked, type StudyBonusConfig } from "../lib/study-certificate";
import { bonusForLesson, certificateForLesson } from "../lib/study-rewards";
import StudyPractice, { type StudyMode } from "./StudyPractice";
import StudyCertificate from "./StudyCertificate";
import FruitSortGame from "./FruitSortGame";
import BonusActivity from "./BonusActivity";
import styles from "./StudyGamePlayer.module.css";

function BonusGame({ bonus, unlocked }: { bonus: StudyBonusConfig; unlocked: boolean }) {
  switch (bonus.id) {
    case "fruit-sort":
      return (
        <BonusActivity unlocked={unlocked} title={bonus.title} lockedMessage={bonus.lockedMessage}>
          <FruitSortGame unlocked={unlocked} />
        </BonusActivity>
      );
    default: {
      const exhaustive: never = bonus.id;
      return exhaustive;
    }
  }
}

export default function StudyGamePlayer({ game, lesson }: { game: StudyGame; lesson: StudyGameId }) {
  const { matches, quiz, passPercent, studyPractice } = game;
  const certificate = certificateForLesson(lesson);
  const bonus = bonusForLesson(lesson);
  const [matched, setMatched] = useState(0);
  const [matchMessage, setMatchMessage] = useState("");
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);
  const [studyMode, setStudyMode] = useState<StudyMode>("review");
  const matchStatus = useRef<HTMLParagraphElement>(null);
  const result = useRef<HTMLParagraphElement>(null);
  const quizStart = useRef<HTMLHeadingElement>(null);
  const clue = matches[matched];
  const score = quiz.filter(([, , answer], index) => answers[index] === answer).length;
  const passed = passPercent == null || quizMeetsPassThreshold(score, quiz.length, passPercent);
  const rewardsUnlocked = lessonRewardUnlocked(finished, score, quiz.length, passPercent);

  function retryQuiz() {
    setAnswers({});
    setFinished(false);
    setStudyMode("review");
    quizStart.current?.scrollIntoView({ block: "start" });
    quizStart.current?.focus();
  }

  function openStudyMode(mode: StudyMode) {
    setStudyMode(mode);
    document.getElementById("study-this-title")?.scrollIntoView({ block: "start" });
  }

  function match(reference: string) {
    if (!clue) return;
    if (reference !== clue[0]) {
      setMatchMessage(`Try again. Look for the passage that fits clue ${matched + 1}.`);
      return;
    }
    const next = matched + 1;
    setMatched(next);
    if (next === matches.length) matchStatus.current?.focus();
    setMatchMessage(next === matches.length
      ? `Correct. All ${matches.length} clues matched.`
      : `Correct. Next clue: ${matches[next][1]}`);
  }

  return (
    <section id="study-game" className={`game-panel ${styles.panel}`} aria-labelledby="study-game-title">
      <h2 id="study-game-title">Bible study game</h2>
      {!studyPractice && (
        <>
          <h3>Match the passage</h3>
          <p>Read the clue and choose the Scripture reference it describes. You can retry any match.</p>
          <p><strong>{matched} of {matches.length} clues matched</strong></p>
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
                      if (!matches.slice(0, matched).some(([prior]) => prior === reference)) match(reference);
                    }}
                  >
                    {reference}
                  </button>
                ))}
              </div>
            </>
          )}
          <p ref={matchStatus} role="status" tabIndex={-1}>{matchMessage}</p>
          <button type="button" className="button secondary" onClick={() => {
            setMatched(0);
            setMatchMessage("New matching round started.");
          }}>Restart matching</button>
        </>
      )}

      {quiz.length > 0 && (
        <form aria-labelledby="study-quiz-title" onSubmit={event => {
          event.preventDefault();
          if (Object.keys(answers).length !== quiz.length) return;
          setFinished(true);
          result.current?.focus();
        }}>
          <h3 id="study-quiz-title" ref={quizStart} tabIndex={-1}>Lesson quiz</h3>
          <p>
            Choose one answer per question, then check your score and review the references.
            {passPercent != null ? ` Score ${passPercent}% or higher to pass.` : ""}
          </p>
          {quiz.map(([prompt, choices, correct, explanation], index) => (
            <fieldset key={prompt} className={styles.question} disabled={finished}>
              <legend>{index + 1}. {prompt}</legend>
              {choices.map((choice, option) => (
                <label key={choice}>
                  <input type="radio" name={`study-question-${index}`}
                    checked={answers[index] === option}
                    onChange={() => setAnswers(current => ({ ...current, [index]: option }))} />
                  {choice}
                </label>
              ))}
              {finished && <p>
                <strong>{answers[index] === correct ? "Correct." : `Correct answer: ${choices[correct]}.`}</strong> {explanation}
              </p>}
            </fieldset>
          ))}
          <p ref={result} tabIndex={-1} role="status" aria-live="polite">
            {finished ? quizResultMessage(score, quiz.length, passPercent) : `${Object.keys(answers).length} of ${quiz.length} answered.`}
          </p>
          {finished ? (
            <div className={styles.modeActions}>
              <button type="button" className="button" onClick={retryQuiz}>
                {studyPractice ? "Try again" : "Retake quiz"}
              </button>
              {studyPractice && (
                <>
                  {!passed && (
                    <p>Review what you missed, or use the flashcards, then try the quiz again.</p>
                  )}
                  <button type="button" className="button secondary" onClick={() => openStudyMode("review")}>
                    Review what you missed
                  </button>
                  <button type="button" className="button secondary" onClick={() => openStudyMode("flashcards")}>
                    Flashcards
                  </button>
                  <button type="button" className="button secondary" onClick={() => openStudyMode("fill-in")}>
                    Fill in the blank
                  </button>
                  <button type="button" className="button secondary" onClick={() => openStudyMode("matching")}>
                    Matching game
                  </button>
                </>
              )}
            </div>
          ) : (
            <button type="submit" className="button" disabled={Object.keys(answers).length !== quiz.length}>Check answers</button>
          )}
        </form>
      )}
      {studyPractice && (
        <StudyPractice
          practice={studyPractice}
          quiz={quiz}
          answers={answers}
          attempted={finished}
          mode={studyMode}
          onModeChange={setStudyMode}
          onRetry={retryQuiz}
          matches={matches}
          matched={matched}
          matchMessage={matchMessage}
          matchStatus={matchStatus}
          onMatch={match}
          onRestartMatch={() => {
            setMatched(0);
            setMatchMessage("New matching round started.");
          }}
        />
      )}
      {certificate && rewardsUnlocked && (
        <StudyCertificate
          lessonTitle={certificate.lessonTitle}
          fileStem={certificate.fileStem}
          score={score}
          total={quiz.length}
          verse={certificate.verse}
        />
      )}
      {bonus && <BonusGame bonus={bonus} unlocked={rewardsUnlocked} />}
    </section>
  );
}
