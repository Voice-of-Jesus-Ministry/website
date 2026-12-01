'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import styles from './VimDefender.module.css';

const WIDTH = 900;
const HEIGHT = 500;
const MAX_WAVES = 5;
const MAX_DRONES = 5;

type Stage = 'menu' | 'playing' | 'quiz' | 'complete';

type Bullet = {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  color: string;
};

type Enemy = { x: number; y: number; width: number; height: number };
type Question = { question: string; answer: string; options: string[] };

type Engine = {
  player: { x: number; y: number; width: number; height: number; speed: number };
  bullets: Bullet[];
  enemies: Enemy[];
  keys: Set<string>;
  animationId: number;
  droneFireTimer: number;
};

const QUESTIONS: Question[] = [
  { question: 'Which key moves left in Vim?', answer: 'h', options: ['h', 'j', 'k', 'l'] },
  { question: 'Which key moves right in Vim?', answer: 'l', options: ['h', 'j', 'k', 'l'] },
  { question: 'Which key moves down in Vim?', answer: 'j', options: ['h', 'j', 'k', 'l'] },
  { question: 'Which key moves up in Vim?', answer: 'k', options: ['h', 'j', 'k', 'l'] },
  { question: 'How do you enter insert mode?', answer: 'i', options: ['i', 'a', 'o', 'e'] },
  { question: 'How do you undo in Vim?', answer: 'u', options: ['u', 'Ctrl+Z', 'r', 'Backspace'] },
];

function makeWave(wave: number): Enemy[] {
  const rows = Math.min(3 + Math.floor(wave / 2), 6);
  return Array.from({ length: rows * 8 }, (_, index) => {
    const row = Math.floor(index / 8);
    const column = index % 8;
    return { x: 80 + column * 90, y: 50 + row * 50, width: 30, height: 20 };
  });
}

function makeQuestion(): Question {
  const source = QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)];
  const options = [...source.options];
  for (let i = options.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return { ...source, options };
}

function advanceEngine(engine: Engine, drones: number): number {
  if (engine.keys.has('h') || engine.keys.has('arrowleft')) engine.player.x -= engine.player.speed;
  if (engine.keys.has('l') || engine.keys.has('arrowright')) engine.player.x += engine.player.speed;
  engine.player.x = Math.max(0, Math.min(WIDTH - engine.player.width, engine.player.x));

  engine.droneFireTimer += 1;
  if (drones > 0 && engine.droneFireTimer >= 60) {
    for (let i = 0; i < drones; i += 1) {
      engine.bullets.push({
        x: engine.player.x + 20 + (Math.random() * 80 - 40),
        y: engine.player.y,
        width: 3,
        height: 8,
        speed: 10,
        color: '#ffd166',
      });
    }
    engine.droneFireTimer = 0;
  }

  const survivors: Bullet[] = [];
  let points = 0;
  for (const bullet of engine.bullets) {
    bullet.y -= bullet.speed;
    if (bullet.y + bullet.height <= 0) continue;

    const hitIndex = engine.enemies.findIndex((enemy) =>
      bullet.x < enemy.x + enemy.width &&
      bullet.x + bullet.width > enemy.x &&
      bullet.y < enemy.y + enemy.height &&
      bullet.y + bullet.height > enemy.y,
    );

    if (hitIndex === -1) survivors.push(bullet);
    else {
      engine.enemies.splice(hitIndex, 1);
      points += 10;
    }
  }

  engine.bullets = survivors;
  return points;
}

function drawEngine(ctx: CanvasRenderingContext2D, engine: Engine, drones: number) {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = '#61f3a5';
  ctx.fillRect(engine.player.x, engine.player.y, engine.player.width, engine.player.height);

  for (const bullet of engine.bullets) {
    ctx.fillStyle = bullet.color;
    ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
  }

  ctx.fillStyle = '#ff5364';
  for (const enemy of engine.enemies) ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);

  ctx.fillStyle = '#ffd166';
  for (let i = 0; i < drones; i += 1) {
    const x = engine.player.x + 20 + Math.cos(Date.now() / 500 + i) * 40;
    const y = engine.player.y + Math.sin(Date.now() / 500 + i) * 20;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function VimDefender() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const quizHeadingRef = useRef<HTMLHeadingElement>(null);
  const stageRef = useRef<Stage>('menu');
  const dronesRef = useRef(0);
  const [stage, setStage] = useState<Stage>('menu');
  const [score, setScore] = useState(0);
  const [drones, setDrones] = useState(0);
  const [wave, setWave] = useState(1);
  const [combo, setCombo] = useState(0);
  const [question, setQuestion] = useState<Question | null>(null);
  const [announcement, setAnnouncement] = useState('VIM Defender ready. Initialize defense to begin.');
  const engineRef = useRef<Engine>({
    player: { x: WIDTH / 2 - 20, y: HEIGHT - 50, width: 40, height: 20, speed: 6 },
    bullets: [],
    enemies: [],
    keys: new Set(),
    animationId: 0,
    droneFireTimer: 0,
  });

  const transition = (next: Stage) => {
    stageRef.current = next;
    setStage(next);
  };

  const updateDrones = (next: number) => {
    dronesRef.current = next;
    setDrones(next);
  };

  const startGame = () => {
    const engine = engineRef.current;
    engine.player.x = WIDTH / 2 - engine.player.width / 2;
    engine.bullets = [];
    engine.enemies = makeWave(1);
    engine.keys.clear();
    engine.droneFireTimer = 0;
    updateDrones(0);
    setScore(0);
    setCombo(0);
    setWave(1);
    setQuestion(null);
    setAnnouncement('Wave 1. Clear the enemies. Use H or L, arrow keys, or tap the arena to move; use Space or Enter to fire.');
    transition('playing');
  };

  const fire = () => {
    const player = engineRef.current.player;
    engineRef.current.bullets.push({
      x: player.x + player.width / 2 - 2,
      y: player.y,
      width: 4,
      height: 10,
      speed: 8,
      color: '#53d7ff',
    });
  };

  const beginQuiz = () => {
    if (stageRef.current !== 'playing') return;
    setQuestion(makeQuestion());
    setAnnouncement(`Wave ${wave} cleared. Answer the Vim question to continue.`);
    transition('quiz');
  };

  const answerQuestion = (answer: string) => {
    if (stageRef.current !== 'quiz' || !question) return;

    if (answer === question.answer) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      updateDrones(Math.min(MAX_DRONES, dronesRef.current + 1));
      setScore((current) => current + 50 * nextCombo);
      setAnnouncement(`Correct. Combo ${nextCombo}; support drones ${Math.min(MAX_DRONES, dronesRef.current)}.`);
    } else {
      setCombo(0);
      setAnnouncement('Not quite. Your streak has reset; the next wave is ready.');
    }

    setQuestion(null);
    if (wave >= MAX_WAVES) {
      setAnnouncement(`Defense complete. You cleared all ${MAX_WAVES} waves with a score of ${score + (answer === question.answer ? 50 * (combo + 1) : 0)}.`);
      transition('complete');
      return;
    }

    const nextWave = wave + 1;
    setWave(nextWave);
    engineRef.current.enemies = makeWave(nextWave);
    engineRef.current.bullets = [];
    transition('playing');
  };

  useEffect(() => {
    if (stage === 'quiz') quizHeadingRef.current?.focus();
    if (stage !== 'playing') return;

    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    canvas.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (document.activeElement !== canvas) return;
      const key = event.key.toLowerCase();
      if (['arrowleft', 'arrowright', ' ', 'enter'].includes(key)) event.preventDefault();
      engineRef.current.keys.add(key);
      if (!event.repeat && (key === ' ' || key === 'enter')) fire();
    };
    const onKeyUp = (event: KeyboardEvent) => engineRef.current.keys.delete(event.key.toLowerCase());
    const clearKeys = () => engineRef.current.keys.clear();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearKeys);

    const frame = () => {
      const engine = engineRef.current;
      const points = advanceEngine(engine, dronesRef.current);
      if (points > 0) setScore((current) => current + points);
      drawEngine(context, engine, dronesRef.current);
      if (engine.enemies.length === 0) beginQuiz();
      if (stageRef.current === 'playing') engine.animationId = requestAnimationFrame(frame);
    };
    engineRef.current.animationId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(engineRef.current.animationId);
      engineRef.current.keys.clear();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearKeys);
    };
  }, [stage]);

  const moveAndFire = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (stageRef.current !== 'playing') return;
    const canvas = event.currentTarget;
    const bounds = canvas.getBoundingClientRect();
    const targetX = ((event.clientX - bounds.left) / bounds.width) * WIDTH;
    const player = engineRef.current.player;
    player.x = Math.max(0, Math.min(WIDTH - player.width, targetX - player.width / 2));
    fire();
    canvas.focus();
  };

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.backLink} href="/arcade">← Back to Arcade</Link>
        <p className={styles.wordmark}>VIM DEFENDER</p>
      </header>

      <p className={styles.srOnly} role="status" aria-live="polite">{announcement}</p>

      {stage === 'menu' && (
        <section className={styles.panel} aria-labelledby="vim-title">
          <p className={styles.eyebrow}>Five-wave keyboard arcade</p>
          <h1 id="vim-title" className={styles.title}>VIM DEFENDER</h1>
          <p className={styles.lede}>Defend the Spark Network. Learn Vim as you play.</p>
          <div className={styles.infoGrid}>
            <div>
              <h2>Controls</h2>
              <p><kbd className={styles.keycap}>H</kbd> / <kbd className={styles.keycap}>←</kbd> move left · <kbd className={styles.keycap}>L</kbd> / <kbd className={styles.keycap}>→</kbd> move right</p>
              <p><kbd className={styles.keycap}>Space</kbd> or <kbd className={styles.keycap}>Enter</kbd> fires. On touch screens, tap the arena to move and fire.</p>
            </div>
            <div>
              <h2>How to play</h2>
              <p>Clear five enemy waves. Answer one Vim question between waves. Correct answers build your streak and add a support drone.</p>
            </div>
          </div>
          <button className={styles.primaryButton} onClick={startGame}>Initialize defense</button>
        </section>
      )}

      {stage === 'playing' && (
        <section className={styles.game} aria-label="VIM Defender game">
          <div className={styles.hud} aria-label="Current game score">
            <p>Score <strong>{score}</strong></p>
            <p>Wave <strong>{wave} / {MAX_WAVES}</strong></p>
            <p>Support drones <strong>{drones}</strong></p>
          </div>
          <canvas
            ref={canvasRef}
            className={styles.canvas}
            width={WIDTH}
            height={HEIGHT}
            role="img"
            aria-label={`Game arena. Wave ${wave} of ${MAX_WAVES}, score ${score}, ${drones} support drones. Focus this arena to use H or L, arrow keys, Space, or Enter. Tap or click to move and fire.`}
            tabIndex={0}
            onPointerDown={moveAndFire}
          />
          <p className={styles.help}>Focus the arena, then use H/L or ←/→ to move and Space or Enter to fire. Tap or click the arena to move and fire.</p>
        </section>
      )}

      {stage === 'quiz' && question && (
        <section className={styles.panel} aria-labelledby="quiz-title">
          <p className={styles.eyebrow}>Wave {wave} cleared</p>
          <h1 ref={quizHeadingRef} id="quiz-title" className={styles.title} tabIndex={-1}>Vim checkpoint</h1>
          <p className={styles.lede}>{question.question}</p>
          <p className={styles.combo}>Current streak: {combo} · Drones: {drones}</p>
          <div className={styles.answers}>
            {question.options.map((option) => (
              <button className={styles.answerButton} key={option} onClick={() => answerQuestion(option)}>
                {option}
              </button>
            ))}
          </div>
          <p className={styles.help}>Every answer continues the campaign. A correct answer adds a drone; an incorrect answer resets your streak.</p>
        </section>
      )}

      {stage === 'complete' && (
        <section className={styles.panel} aria-labelledby="complete-title">
          <p className={styles.eyebrow}>Campaign complete</p>
          <h1 id="complete-title" className={styles.title}>Defense complete</h1>
          <p className={styles.lede}>You cleared all {MAX_WAVES} waves.</p>
          <p className={styles.result}>Final score <strong>{score}</strong> · Support drones <strong>{drones}</strong></p>
          <div className={styles.actions}>
            <button className={styles.primaryButton} onClick={startGame}>Play again</button>
            <Link className={styles.secondaryButton} href="/arcade">Back to the arcade</Link>
          </div>
        </section>
      )}
    </main>
  );
}
