export const ROUND_MOVES = 12;
export const MARATHON_MOVES = 24;

export const BEST_KEYS = {
  round: "voice-of-jesus-star-match-round-best-v1",
  marathon: "voice-of-jesus-star-match-marathon-best-v1",
} as const;

export type ScoredMode = keyof typeof BEST_KEYS;
export type Mode = ScoredMode | "practice";
export type PersonalBests = Record<ScoredMode, number>;

const MAX_BEST = 1_000_000;

export function readBestScore(raw: string | null): number {
  if (raw === null) return 0;
  const score = Number(raw);
  return Number.isSafeInteger(score) && score >= 0 && score <= MAX_BEST ? score : 0;
}

export function recordBestScore(
  bests: PersonalBests,
  mode: ScoredMode,
  score: number,
): { bests: PersonalBests; isNewBest: boolean } {
  if (!Number.isSafeInteger(score) || score <= bests[mode] || score > MAX_BEST) {
    return { bests, isNewBest: false };
  }
  return { bests: { ...bests, [mode]: score }, isNewBest: true };
}
