"use client";

import { useEffect, useRef, useState } from "react";
import { adjacent, findMove, openingBoard, playSwap, SIDE, TILES } from "../../../lib/star-match";
import { gridFocusIndex } from "../../../lib/games/grid-navigation";
import styles from "./star-match.module.css";

const ROUND_MOVES = 12;
const MARATHON_MOVES = 24;
const BEST_KEYS = {
  round: "voice-of-jesus-star-match-round-best-v1",
  marathon: "voice-of-jesus-star-match-marathon-best-v1",
};
type Mode = "round" | "marathon" | "practice";
type ScoredMode = Exclude<Mode, "practice">;
const location = (index: number) => `row ${Math.floor(index / SIDE) + 1}, column ${index % SIDE + 1}`;

function readBest(key: string) {
  const saved = Number(localStorage.getItem(key));
  return Number.isSafeInteger(saved) && saved >= 0 && saved <= 1000000 ? saved : 0;
}

export default function StarMatch() {
  const [board, setBoard] = useState(openingBoard);
  const cells = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeCell, setActiveCell] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [hint, setHint] = useState<[number, number] | null>(null);
  const [mode, setMode] = useState<Mode>("round");
  const [moves, setMoves] = useState(ROUND_MOVES);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("");
  const [bests, setBests] = useState<Record<ScoredMode, number>>({ round: 0, marathon: 0 });

  const roundOver = mode === "round" && moves === 0;
  const marathonOver = mode === "marathon" && moves === 0;

  useEffect(() => {
    try {
      setBests({
        round: readBest(BEST_KEYS.round),
        marathon: readBest(BEST_KEYS.marathon),
      });
    } catch {
      setMessage("Best scores are unavailable in this browser. You can still play.");
    }
  }, []);

  function choose(index: number) {
    if (roundOver || marathonOver) return;
    setHint(null);
    if (selected === index) {
      setSelected(null);
      setMessage("Tile deselected.");
      return;
    }
    if (selected === null || !adjacent(selected, index)) {
      setSelected(index);
      setMessage(`${TILES[board[index]].name} selected at ${location(index)}. Choose a neighboring tile.`);
      return;
    }
    const result = playSwap(board, selected, index);
    if (!result) {
      setMessage("That swap makes no match. Try another neighboring tile.");
      return;
    }
    const nextScore = score + result.points;
    setSelected(null);
    setBoard(result.board);
    if (mode !== "practice") setMoves(moves - 1);
    setScore(nextScore);
    if (mode !== "practice" && moves === 1) {
      const label = mode === "marathon" ? "Marathon" : "Round";
      const scoredMode = mode;
      if (nextScore > bests[scoredMode]) {
        setBests(previous => ({ ...previous, [scoredMode]: nextScore }));
        try {
          localStorage.setItem(BEST_KEYS[scoredMode], String(nextScore));
          setMessage(`${label} complete. You cleared ${nextScore} tiles: a new personal best!`);
        } catch {
          setMessage(`${label} complete. You cleared ${nextScore} tiles, but this browser could not save your new best.`);
        }
      } else {
        setMessage(`${label} complete. You cleared ${nextScore} tiles.`);
      }
    } else {
      const remaining = mode !== "practice" ? ` ${moves - 1} moves left.` : "";
      setMessage(`Cleared ${result.points} tiles.${remaining}${result.refreshed ? " Board refreshed." : ""}`);
    }
  }

  function showHint() {
    const move = findMove(board);
    if (!move) return;
    setSelected(null);
    setHint(move);
    setMessage(`Try swapping ${location(move[0])} with ${location(move[1])}.`);
  }

  function restart(nextMode = mode) {
    setMode(nextMode);
    setBoard(openingBoard(Math.floor(Math.random() * TILES.length)));
    setSelected(null);
    setHint(null);
    setActiveCell(0);
    setMoves(nextMode === "marathon" ? MARATHON_MOVES : ROUND_MOVES);
    setScore(0);
    setMessage(nextMode === "practice" ? "New practice board. No move limit."
      : nextMode === "marathon" ? "New 24-move marathon started." : "New 12-move round started.");
  }

  return (
    <section className="game-panel" aria-label="Star Match game">
      <div className="actions" role="group" aria-label="Star Match mode">
        <button className="button secondary" type="button" aria-pressed={mode === "round"} onClick={() => { if (mode !== "round") restart("round"); }}>12-move round</button>
        <button className="button secondary" type="button" aria-pressed={mode === "marathon"} onClick={() => { if (mode !== "marathon") restart("marathon"); }}>24-move marathon</button>
        <button className="button secondary" type="button" aria-pressed={mode === "practice"} onClick={() => { if (mode !== "practice") restart("practice"); }}>Open practice</button>
      </div>
      <p><strong>{score}</strong> tiles cleared · {mode === "practice" ? "No move limit" : <><strong>{moves}</strong> moves left</>}</p>
      <p>{mode === "practice"
        ? <>Personal bests: 12-move round <strong>{bests.round}</strong> · 24-move marathon <strong>{bests.marathon}</strong></>
        : <>Personal best: <strong>{bests[mode]}</strong> tiles</>}</p>
      <p id="star-match-keyboard">Use arrow keys to move between tiles; Enter or Space selects. Home and End move to the row edges. Tab leaves the board.</p>
      <div aria-describedby="star-match-keyboard" className={styles.board} role="group" aria-label="Six by six tile board">
        {board.map((tile, index) => (
          <button
            key={index}
            type="button"
            ref={node => { cells.current[index] = node; }}
            tabIndex={activeCell === index ? 0 : -1}
            onFocus={() => setActiveCell(index)}
            onKeyDown={event => {
              if (event.altKey || event.metaKey) return;
              const next = gridFocusIndex(index, event.key, SIDE, event.ctrlKey);
              if (next === null) return;
              event.preventDefault();
              cells.current[next]?.focus();
            }}
            aria-label={`${TILES[tile].name}, ${location(index)}`}
            aria-pressed={selected === index}
            data-hint={hint?.includes(index) || undefined}
            aria-disabled={roundOver || marathonOver || undefined}
            onClick={() => choose(index)}
            className={styles.tile}
            style={{ color: TILES[tile].color }}
          >
            <span aria-hidden="true">{TILES[tile].symbol}</span>
          </button>
        ))}
      </div>
      <p className={styles.status} role="status">{message}</p>
      <div className="actions">
        <button className="button secondary" type="button" onClick={showHint} disabled={roundOver || marathonOver}>Show a move</button>
        <button className="button" type="button" onClick={() => restart()}>{mode === "practice" ? "New practice board" : mode === "marathon" ? "New marathon" : "New round"}</button>
      </div>
    </section>
  );
}
