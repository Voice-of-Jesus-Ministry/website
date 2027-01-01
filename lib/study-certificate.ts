import { quizMeetsPassThreshold, quizScorePercent } from "./bible-study-games.ts";

export const CERTIFICATE_NAME_STORAGE_KEY = "voj-certificate-learner-name";
export const CERTIFICATE_PAPER_STORAGE_KEY = "voj-certificate-paper-size";
export const DEFAULT_CERTIFICATE_NAME = "Faithful Student";

export type CertificateVerse = {
  reference: string;
  text: string;
  translation?: string;
};

export type CertificatePaperSize = "letter" | "a4";

export type StudyCertificateConfig = {
  lessonTitle: string;
  fileStem: string;
  verse?: CertificateVerse;
};

export type StudyBonusId = "fruit-sort";

export type StudyBonusConfig = {
  id: StudyBonusId;
  title: string;
  lockedMessage: string;
};

export function lessonRewardUnlocked(
  finished: boolean,
  score: number,
  total: number,
  passPercent?: number,
) {
  if (!finished || total <= 0) return false;
  if (passPercent == null) return true;
  return quizMeetsPassThreshold(score, total, passPercent);
}

export function certificateDisplayName(name: string) {
  const trimmed = name.trim().replace(/\s+/g, " ");
  return trimmed || DEFAULT_CERTIFICATE_NAME;
}

export function certificateScoreLabel(score: number, total: number) {
  return `${score} of ${total}, ${quizScorePercent(score, total)}%`;
}

export function certificateDateLabel(date: Date = new Date()) {
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export function certificateUnlockMessage(passPercent?: number) {
  return passPercent == null
    ? "Finish the quiz to unlock your certificate."
    : "Pass the quiz to unlock your certificate.";
}

export function readStoredCertificateName(storage: Pick<Storage, "getItem"> | null | undefined) {
  if (!storage) return "";
  try {
    return storage.getItem(CERTIFICATE_NAME_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function storeCertificateName(storage: Pick<Storage, "setItem"> | null | undefined, name: string) {
  if (!storage) return;
  try {
    storage.setItem(CERTIFICATE_NAME_STORAGE_KEY, name);
  } catch {
    // Private mode can block storage; the typed name still stays on the page.
  }
}

export function readStoredPaperSize(storage: Pick<Storage, "getItem"> | null | undefined): CertificatePaperSize {
  if (!storage) return "letter";
  try {
    return storage.getItem(CERTIFICATE_PAPER_STORAGE_KEY) === "a4" ? "a4" : "letter";
  } catch {
    return "letter";
  }
}

export function storePaperSize(storage: Pick<Storage, "setItem"> | null | undefined, size: CertificatePaperSize) {
  if (!storage) return;
  try {
    storage.setItem(CERTIFICATE_PAPER_STORAGE_KEY, size);
  } catch {
    // Keep the in-memory choice if storage is unavailable.
  }
}

export function verseAttribution(verse: CertificateVerse) {
  return `${verse.reference} (${verse.translation ?? "KJV"})`;
}

export function escapeCertificateText(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function renderCertificateMarkup({
  lessonTitle,
  learnerName,
  scoreLabel,
  dateLabel,
  verse,
}: {
  lessonTitle: string;
  learnerName: string;
  scoreLabel: string;
  dateLabel: string;
  verse?: CertificateVerse;
}) {
  const verseMarkup = verse
    ? `<blockquote>“${escapeCertificateText(verse.text)}”<footer>${escapeCertificateText(verseAttribution(verse))}</footer></blockquote>`
    : "";
  return [
    `<article aria-label="Certificate of completion">`,
    `<img src="/ministry-media/ministry-mark-144.png" width="72" height="72" alt="Voice of Jesus Ministry mark" />`,
    `<p>Voice of Jesus Ministry</p>`,
    `<h4>Certificate of Completion</h4>`,
    `<p>Personal study certificate</p>`,
    `<p>${escapeCertificateText(learnerName)}</p>`,
    `<p>${escapeCertificateText(lessonTitle)}</p>`,
    `<p>Score: ${escapeCertificateText(scoreLabel)}</p>`,
    `<p>${escapeCertificateText(dateLabel)}</p>`,
    verseMarkup,
    `</article>`,
  ].join("");
}
