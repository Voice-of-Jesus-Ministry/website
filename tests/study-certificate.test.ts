import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { studyGames } from "../lib/bible-study-games.ts";
import {
  CERTIFICATE_NAME_STORAGE_KEY,
  certificateDateLabel,
  certificateDisplayName,
  certificateScoreLabel,
  lessonRewardUnlocked,
  readStoredCertificateName,
  renderCertificateMarkup,
  storeCertificateName,
} from "../lib/study-certificate.ts";
import {
  loveInActionCertificate,
  responsibilityCertificate,
  studyBonuses,
  studyCertificates,
} from "../lib/study-rewards.ts";

const root = new URL("../", import.meta.url);
const source = (path: string) => readFileSync(new URL(path, root), "utf8");

test("lesson rewards stay locked until the quiz is finished and any pass mark is met", () => {
  assert.equal(lessonRewardUnlocked(false, 10, 10, 70), false);
  assert.equal(lessonRewardUnlocked(true, 6, 10, 70), false);
  assert.equal(lessonRewardUnlocked(true, 7, 10, 70), true);
  assert.equal(lessonRewardUnlocked(true, 0, 3), true);
  assert.equal(lessonRewardUnlocked(false, 3, 3), false);
  assert.equal(lessonRewardUnlocked(true, 0, 0), false);
});

test("certificate helpers keep a local display name, score, and date", () => {
  assert.equal(certificateDisplayName("  Ada   Lovelace  "), "Ada Lovelace");
  assert.equal(certificateDisplayName("   "), "Faithful Student");
  assert.equal(certificateScoreLabel(7, 10), "7 of 10, 70%");
  assert.equal(certificateDateLabel(new Date(2027, 0, 1)), "January 1, 2027");
  const memory = new Map<string, string>();
  const storage = {
    getItem: (key: string) => memory.get(key) ?? null,
    setItem: (key: string, value: string) => {
      memory.set(key, value);
    },
  };
  storeCertificateName(storage, "Grace Hopper");
  assert.equal(memory.get(CERTIFICATE_NAME_STORAGE_KEY), "Grace Hopper");
  assert.equal(readStoredCertificateName(storage), "Grace Hopper");
});

test("every lesson quiz has a certificate, and Galatians 4–6 keeps its bonus game", () => {
  for (const [lesson, game] of Object.entries(studyGames)) {
    if (game.quiz.length === 0) {
      assert.equal(studyCertificates[lesson as keyof typeof studyCertificates], undefined, lesson);
      continue;
    }
    const certificate = studyCertificates[lesson as keyof typeof studyCertificates];
    assert.ok(certificate, lesson);
    assert.ok(certificate.lessonTitle.length > 0);
    assert.match(certificate.fileStem, /certificate$/);
  }
  assert.equal(studyBonuses["galatians-4-6"]?.id, "fruit-sort");
  assert.equal(studyBonuses["galatians-3"], undefined);
  assert.equal(responsibilityCertificate.lessonTitle, "Responsibility: Faithfulness in Action");
  assert.equal(loveInActionCertificate.verse?.reference, "1 John 3:18");
  assert.match(source("app/bible-study/responsibility/quiz.tsx"), /StudyCertificate/);
  assert.match(source("app/comics/faith-compassion-love/activities.tsx"), /StudyCertificate/);
  assert.match(source("components/StudyCertificate.tsx"), /never sent to a server/);
  assert.match(source("components/StudyCertificate.module.css"), /letter landscape/);
  assert.match(source("components/StudyCertificate.module.css"), /A4 landscape/);
  assert.match(source("components/StudyCertificate.tsx"), /alt="Voice of Jesus Ministry mark"/);
});

test("certificate markup renders the ministry design, learner, score, date, and optional verse", () => {
  const html = renderCertificateMarkup({
    lessonTitle: "Galatians 4-6: Free to Love, Led by the Spirit",
    learnerName: "Faithful Student",
    scoreLabel: "8 of 10, 80%",
    dateLabel: "January 1, 2027",
    verse: {
      reference: "Galatians 6:9",
      text: "And let us not be weary in well doing: for in due season we shall reap, if we faint not.",
    },
  });
  assert.match(html, /Certificate of Completion/);
  assert.match(html, /Voice of Jesus Ministry/);
  assert.match(html, /Faithful Student/);
  assert.match(html, /Galatians 4-6: Free to Love, Led by the Spirit/);
  assert.match(html, /Score: 8 of 10, 80%/);
  assert.match(html, /January 1, 2027/);
  assert.match(html, /Galatians 6:9 \(KJV\)/);
  assert.match(html, /alt="Voice of Jesus Ministry mark"/);
  assert.doesNotMatch(html, /<script/i);

  const withoutVerse = renderCertificateMarkup({
    lessonTitle: "Becoming a Neighbor",
    learnerName: "<Ada>",
    scoreLabel: "3 of 3, 100%",
    dateLabel: "January 1, 2027",
  });
  assert.match(withoutVerse, /&lt;Ada&gt;/);
  assert.doesNotMatch(withoutVerse, /<blockquote>/);
});
