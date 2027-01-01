"use client";

import { useState } from "react";
import StudyCertificate from "../../../components/StudyCertificate";
import { lessonRewardUnlocked } from "../../../lib/study-certificate";
import { responsibilityCertificate } from "../../../lib/study-rewards";

const questions = [
  { q: "How should we use our gifts?", a: ["For recognition", "To serve others as faithful stewards", "Only when convenient"], c: 1, e: "1 Peter 4:10 calls us to minister to others." },
  { q: "What does Romans 14:12 teach?", a: ["We are accountable to God", "Only pastors are accountable", "Choices do not matter"], c: 0, e: "Every one of us shall give account of himself to God." },
  { q: "When should we practice integrity?", a: ["Only at church", "Only when watched", "At all times"], c: 2, e: "Colossians 3:23 encourages us to work as unto the Lord." },
  { q: "What does Luke 16:10 teach?", a: ["Small responsibilities matter", "Only great achievements matter", "Faithfulness depends on wealth"], c: 0, e: "Faithfulness in little things matters." },
  { q: "What is responsibility?", a: ["Seeking recognition", "Faithfulness in action", "Comparing ourselves with others"], c: 1, e: "Responsibility means putting faith into practice." },
];

export default function Quiz() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);
  const score = questions.filter((q, i) => answers[i] === q.c).length;
  const unlocked = lessonRewardUnlocked(finished, score, questions.length);

  return (
    <section className="game-panel">
      <h2>Interactive Bible study quiz</h2>
      <p>No account required. Choose one answer for each question.</p>
      <progress aria-label="Quiz progress" max={questions.length} value={Object.keys(answers).length} />
      {questions.map((q, i) => (
        <fieldset key={q.q} style={{ marginBlock: "1rem", padding: "1rem" }}>
          <legend>{i + 1}. {q.q}</legend>
          {q.a.map((a, j) => (
            <label key={a} style={{ display: "block", padding: "0.5rem" }}>
              <input
                type="radio"
                name={"responsibility-" + i}
                checked={answers[i] === j}
                disabled={finished}
                onChange={() => setAnswers((old) => ({ ...old, [i]: j }))}
              /> {a}
            </label>
          ))}
          {answers[i] !== undefined && <p role="status">{answers[i] === q.c ? "Correct. " : "Review this verse. "}{q.e}</p>}
        </fieldset>
      ))}
      {finished ? (
        <>
          <p role="status">Lesson complete: {score} of {questions.length} correct.</p>
          <button
            type="button"
            className="button"
            onClick={() => {
              setAnswers({});
              setFinished(false);
              try { localStorage.removeItem("responsibility-quiz-result"); } catch { /* local-only score */ }
            }}
          >
            Retake quiz
          </button>
          {unlocked && (
            <StudyCertificate
              lessonTitle={responsibilityCertificate.lessonTitle}
              fileStem={responsibilityCertificate.fileStem}
              score={score}
              total={questions.length}
              verse={responsibilityCertificate.verse}
            />
          )}
        </>
      ) : (
        <button
          type="button"
          className="button"
          disabled={Object.keys(answers).length !== questions.length}
          onClick={() => {
            setFinished(true);
            try { localStorage.setItem("responsibility-quiz-result", String(score)); } catch { /* local-only score */ }
          }}
        >
          Finish quiz
        </button>
      )}
    </section>
  );
}
