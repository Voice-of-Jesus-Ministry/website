import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { originalStudyGuides } from "../lib/bible-study-guides.ts";
import { missedQuizQuestions, quizMeetsPassThreshold, quizResultMessage, studyGames } from "../lib/bible-study-games.ts";
import {
  certificateUnlocked,
  fruitOfTheSpirit,
  fruitVerse,
  nextSortResult,
  worksOfTheFlesh,
} from "../lib/galatians-rewards.ts";

const root = new URL("../", import.meta.url);
const source = (path: string) => readFileSync(new URL(path, root), "utf8");

test("the original study guides include sourced readings, group discussion, practice and published routes", () => {
  const sitemap = source("app/sitemap.ts");
  assert.deepEqual(originalStudyGuides.map((guide) => guide.passage), ["Luke 10:25–37", "James 1:19–27"]);
  assert.equal(new Set(originalStudyGuides.map((guide) => guide.slug)).size, originalStudyGuides.length);
  for (const guide of originalStudyGuides) {
    assert.equal(new URL(guide.scriptureUrl).protocol, "https:");
    assert.ok(guide.context.length > 100);
    assert.equal(guide.sections.length, 3);
    assert.ok(guide.questions.length >= 4);
    assert.equal(guide.steps.length, 3);
    assert.ok(guide.prayer.length > 50);
    assert.ok(existsSync(new URL(`app/bible-study/${guide.slug}/page.tsx`, root)));
    assert.ok(existsSync(new URL(`app${guide.nextStudy.href}/page.tsx`, root)));
    assert.ok(sitemap.includes(`/bible-study/${guide.slug}`));
  }
});

test("the study hub plays the lesson audio and keeps the Pastor Lincoln study and a path to Scripture Trail", () => {
  const hub = source("app/bible-study/page.tsx");
  const article = source("app/bible-study/StudyGuideArticle.tsx");
  assert.match(hub, /Pastor Lincoln/);
  assert.match(hub, /href="\/bible-study\/responsibility"/);
  const config = source("lib/ministry-public.ts");
  for (const [, path] of config.matchAll(/(?:src|artwork): "(\/ministry-media\/living-[^"]+)"/g)) {
    assert.ok(existsSync(new URL(`public${path}`, root)), path);
  }
  assert.match(config, /living-according-to-gods-word\.mp3/);
  assert.match(hub, /<audio[^>]*lessonAudio\.src/);
  assert.match(hub, /href="\/arcade\/scripture-trail"/);
  assert.match(article, /href="\/arcade\/scripture-trail"/);
  assert.ok(hub.indexOf('href="/bible-study/galatians-1-2"') < hub.indexOf('href="/bible-study/galatians-3"'));
  assert.ok(hub.indexOf('href="/bible-study/galatians-3"') < hub.indexOf('href="/bible-study/galatians-4-6"'));
});

test("Galatians 4–6 is published with a matching game, quiz, sitemap route, and a forward link from Part Two", () => {
  const page = source("app/bible-study/galatians-4-6/page.tsx");
  const partTwo = source("app/bible-study/galatians-3/page.tsx");
  const sitemap = source("app/sitemap.ts");
  const { matches, quiz } = studyGames["galatians-4-6"];
  assert.ok(existsSync(new URL("app/bible-study/galatians-4-6/page.tsx", root)));
  assert.match(page, /Galatians 4–6: Free to Love, Led by the Spirit/);
  assert.match(page, /Practice this week/);
  assert.match(page, /<BibleStudyGame lesson="galatians-4-6"\/>/);
  assert.doesNotMatch(page, /Private draft|Notes for review|implementation notes/i);
  assert.match(partTwo, /href="\/bible-study\/galatians-4-6"/);
  assert.ok(sitemap.includes("/bible-study/galatians-4-6"));
  assert.equal(matches.length, 10);
  assert.equal(quiz.length, 10);
  assert.equal(studyGames["galatians-4-6"].passPercent, 70);
  assert.ok(matches.every(([reference]) => reference.startsWith("Galatians")));
  assert.ok(quiz.every(([, choices, answer, explanation]) => Boolean(choices[answer]) && explanation.includes("Galatians")));
  assert.ok(quiz.some(([prompt]) => prompt.includes("Galatians 4:")));
  assert.ok(quiz.some(([prompt]) => prompt.includes("Galatians 5:")));
  assert.ok(quiz.some(([prompt]) => prompt.includes("Galatians 6:")));
});

test("a lesson pass threshold fails below 70 percent and passes at 70 percent", () => {
  assert.equal(quizMeetsPassThreshold(69, 100, 70), false);
  assert.equal(quizMeetsPassThreshold(70, 100, 70), true);
  assert.equal(quizMeetsPassThreshold(6, 10, 70), false);
  assert.equal(quizMeetsPassThreshold(7, 10, 70), true);
  assert.equal(quizResultMessage(8, 10, 70), "You passed! 8 of 10 correct (80%).");
  assert.equal(
    quizResultMessage(6, 10, 70),
    "6 of 10 correct (60%). You need 70% to pass. Review the references and try again.",
  );
  assert.equal(quizResultMessage(2, 3), "Quiz complete: 2 of 3 correct.");
  assert.equal("passPercent" in studyGames["galatians-3"], false);
  assert.match(source("components/StudyGamePlayer.tsx"), /quizResultMessage/);
  assert.match(source("components/StudyGamePlayer.tsx"), /aria-live="polite"/);
});

test("Galatians 4–6 study modes include verse text, fill-in answers, and missed-question review", () => {
  const game = studyGames["galatians-4-6"];
  const practice = game.studyPractice;
  assert.ok(practice);
  assert.equal(practice.verses.length, 10);
  assert.equal(game.matches.length, practice.verses.length);
  assert.deepEqual(
    practice.verses.map((verse) => verse.reference),
    game.matches.map(([reference]) => reference),
  );
  assert.ok(practice.verses.every((verse) => verse.text.length > 20 && game.matches.some(([reference, text]) => reference === verse.reference && text === verse.text)));
  assert.ok(practice.fillIns.length >= 5);
  assert.ok(practice.fillIns.some((item) => item.reference === "Galatians 5:22–23"));
  for (const item of practice.fillIns) {
    assert.ok(item.choices.includes(item.answer), item.reference);
    assert.equal(new Set(item.choices).size, 3);
    assert.ok(`${item.before}${item.answer}${item.after}`.includes(item.answer));
  }
  const missed = missedQuizQuestions(game.quiz, { 0: 1, 1: 0, 2: 1 });
  assert.deepEqual(missed.map((item) => item.index), [1, 3, 4, 5, 6, 7, 8, 9]);
  assert.equal(missed[0].correct, game.quiz[1][1][game.quiz[1][2]]);
  assert.equal(missedQuizQuestions(game.quiz, Object.fromEntries(game.quiz.map((question, index) => [index, question[2]]))).length, 0);
  assert.match(source("components/StudyGamePlayer.tsx"), /Try again/);
  assert.match(source("components/StudyPractice.tsx"), /Review what you missed/);
  assert.match(source("components/StudyPractice.tsx"), /Flashcards/);
  assert.match(source("components/StudyPractice.tsx"), /Fill in the blank/);
  assert.equal("studyPractice" in studyGames["galatians-3"], false);
});

test("Galatians 4–6 certificate unlocks at 70 percent and the bonus game uses KJV word lists", () => {
  assert.equal(certificateUnlocked(false, 10, 10), false);
  assert.equal(certificateUnlocked(true, 6, 10), false);
  assert.equal(certificateUnlocked(true, 7, 10), true);
  assert.deepEqual([...fruitOfTheSpirit], ["love", "joy", "peace", "longsuffering", "gentleness", "goodness", "faith", "meekness", "temperance"]);
  assert.deepEqual([...worksOfTheFlesh], ["hatred", "variance", "emulations", "wrath", "strife", "envyings"]);
  for (const word of fruitOfTheSpirit) assert.match(fruitVerse.text.toLowerCase(), new RegExp(`\\b${word}\\b`));
  assert.equal(fruitVerse.text, "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, Meekness, temperance: against such there is no law.");
  assert.deepEqual(nextSortResult(0, 0, true), { score: 10, streak: 1 });
  assert.deepEqual(nextSortResult(10, 1, true), { score: 21, streak: 2 });
  assert.deepEqual(nextSortResult(21, 2, false), { score: 21, streak: 0 });
  assert.match(source("components/StudyGamePlayer.tsx"), /StudyCertificate/);
  assert.match(source("components/StudyGamePlayer.tsx"), /FruitSortGame/);
  assert.match(source("components/FruitSortGame.tsx"), /Pass the quiz to unlock/);
  assert.doesNotMatch(source("app/bible-study/galatians-3/page.tsx"), /Get your certificate/);
});


test("each new guide includes a three-match and three-question lesson game", () => {
  for (const guide of originalStudyGuides) {
    const { matches, quiz } = studyGames[guide.slug];
    const book = guide.passage.split(" ")[0];
    assert.equal(matches.length, 3);
    assert.equal(quiz.length, 3);
    assert.ok(matches.every(([reference]) => reference.startsWith(book)));
    assert.ok(quiz.every(([, choices, answer, explanation]) => Boolean(choices[answer]) && explanation.includes(book)));
  }
});
