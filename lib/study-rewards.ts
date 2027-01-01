import type { StudyGameId } from "./bible-study-games.ts";
import { certificateVerse } from "./galatians-rewards.ts";
import type { StudyBonusConfig, StudyCertificateConfig } from "./study-certificate.ts";

export const studyCertificates: Partial<Record<StudyGameId, StudyCertificateConfig>> = {
  "pressing-forward": {
    lessonTitle: "Pressing Forward: A New Year's Day Study",
    fileStem: "pressing-forward-certificate",
    verse: {
      reference: "Philippians 3:14",
      text: "I press toward the mark for the prize of the high calling of God in Christ Jesus.",
    },
  },
  "becoming-a-neighbor": {
    lessonTitle: "Becoming a Neighbor",
    fileStem: "becoming-a-neighbor-certificate",
    verse: {
      reference: "Luke 10:37",
      text: "Go, and do thou likewise.",
    },
  },
  "listening-that-leads-to-action": {
    lessonTitle: "Listening That Leads to Action",
    fileStem: "listening-that-leads-to-action-certificate",
    verse: {
      reference: "James 1:22",
      text: "But be ye doers of the word, and not hearers only, deceiving your own selves.",
    },
  },
  "galatians-1-2": {
    lessonTitle: "Galatians 1-2: Standing Firm in the True Gospel",
    fileStem: "galatians-1-2-certificate",
    verse: {
      reference: "Galatians 2:20",
      text: "I am crucified with Christ: nevertheless I live; yet not I, but Christ liveth in me: and the life which I now live in the flesh I live by the faith of the Son of God, who loved me, and gave himself for me.",
    },
  },
  "galatians-3": {
    lessonTitle: "Galatians 3: Saved by Faith, Living as God's Family",
    fileStem: "galatians-3-certificate",
    verse: {
      reference: "Galatians 3:26",
      text: "For ye are all the children of God by faith in Christ Jesus.",
    },
  },
  "galatians-4-6": {
    lessonTitle: "Galatians 4-6: Free to Love, Led by the Spirit",
    fileStem: "galatians-4-6-certificate",
    verse: certificateVerse,
  },
  "living-according-to-gods-word": {
    lessonTitle: "Living According to God's Word",
    fileStem: "living-according-to-gods-word-certificate",
    verse: {
      reference: "Psalm 119:105",
      text: "Thy word is a lamp unto my feet, and a light unto my path.",
    },
  },
  "peters-failure-and-restoration": {
    lessonTitle: "From the Courtyard to the Shore: Peter's Failure and Restoration",
    fileStem: "peters-failure-and-restoration-certificate",
    verse: {
      reference: "John 21:17",
      text: "Jesus saith unto him, Feed my sheep.",
    },
  },
  "seven-stars": {
    lessonTitle: "The Mystery of the Seven Stars",
    fileStem: "seven-stars-certificate",
    verse: {
      reference: "Matthew 5:16",
      text: "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.",
    },
  },
  "strength-for-the-weary": {
    lessonTitle: "Strength for the Weary",
    fileStem: "strength-for-the-weary-certificate",
    verse: {
      reference: "Isaiah 40:31",
      text: "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.",
    },
  },
  "the-heart-of-biblical-justice-and-mercy": {
    lessonTitle: "The Heart of Biblical Justice and Mercy",
    fileStem: "biblical-justice-and-mercy-certificate",
    verse: {
      reference: "Micah 6:8",
      text: "He hath shewed thee, O man, what is good; and what doth the LORD require of thee, but to do justly, and to love mercy, and to walk humbly with thy God?",
    },
  },
};

export const responsibilityCertificate: StudyCertificateConfig = {
  lessonTitle: "Responsibility: Faithfulness in Action",
  fileStem: "responsibility-certificate",
  verse: {
    reference: "1 Peter 4:10",
    text: "As every man hath received the gift, even so minister the same one to another, as good stewards of the manifold grace of God.",
  },
};

export const loveInActionCertificate: StudyCertificateConfig = {
  lessonTitle: "Faith, Compassion & Love in Action",
  fileStem: "love-in-action-certificate",
  verse: {
    reference: "1 John 3:18",
    text: "My little children, let us not love in word, neither in tongue; but in deed and in truth.",
  },
};

export const studyBonuses: Partial<Record<StudyGameId, StudyBonusConfig>> = {
  "galatians-4-6": {
    id: "fruit-sort",
    title: "Bonus game: Fruit of the Spirit",
    lockedMessage: "Pass the quiz to unlock.",
  },
};

export function certificateForLesson(lesson: StudyGameId) {
  return studyCertificates[lesson];
}

export function bonusForLesson(lesson: StudyGameId) {
  return studyBonuses[lesson];
}
