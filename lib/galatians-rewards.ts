import { quizMeetsPassThreshold, quizScorePercent } from "./bible-study-games.ts";

export const certificateVerse = {
  reference: "Galatians 6:9",
  text: "And let us not be weary in well doing: for in due season we shall reap, if we faint not.",
} as const;

export const fruitVerse = {
  reference: "Galatians 5:22–23",
  text: "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, Meekness, temperance: against such there is no law.",
} as const;

export const fruitOfTheSpirit = [
  "love",
  "joy",
  "peace",
  "longsuffering",
  "gentleness",
  "goodness",
  "faith",
  "meekness",
  "temperance",
] as const;

export const worksOfTheFlesh = [
  "hatred",
  "variance",
  "emulations",
  "wrath",
  "strife",
  "envyings",
] as const;

export type SortKind = "fruit" | "flesh";

export function certificateUnlocked(finished: boolean, score: number, total: number, passPercent = 70) {
  return finished && quizMeetsPassThreshold(score, total, passPercent);
}

export function certificateDisplayName(name: string) {
  const trimmed = name.trim().replace(/\s+/g, " ");
  return trimmed || "Faithful Student";
}

export function certificateScoreLabel(score: number, total: number) {
  return `${score} of ${total}, ${quizScorePercent(score, total)}%`;
}

export function sortKindForWord(word: string): SortKind | null {
  const normalized = word.trim().toLowerCase();
  if ((fruitOfTheSpirit as readonly string[]).includes(normalized)) return "fruit";
  if ((worksOfTheFlesh as readonly string[]).includes(normalized)) return "flesh";
  return null;
}

export function nextSortResult(score: number, streak: number, correct: boolean) {
  if (!correct) return { score, streak: 0 };
  const nextStreak = streak + 1;
  return { score: score + 10 + Math.min(nextStreak - 1, 5), streak: nextStreak };
}

export function fruitSortDeck() {
  return [
    ...fruitOfTheSpirit.map((word) => ({ word, kind: "fruit" as const })),
    ...worksOfTheFlesh.map((word) => ({ word, kind: "flesh" as const })),
  ];
}
