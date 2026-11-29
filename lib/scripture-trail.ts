export const SCRIPTURE_TRAIL_KEY = "vojm-scripture-trail-v1";

type Encounter = {
  id: string;
  title: string;
  scene: string;
  choices: [string, string, string];
  answer: 0 | 1 | 2;
  reference: string;
  explanation: string;
  reflection: string;
  guide?: string;
};

export const trailEncounters: readonly Encounter[] = [
  {
    id: "road", title: "The roadside",
    scene: "You are late to a gathering when someone you do not know asks for help after a fall. The spot is safe to approach. What is a neighborly next step?",
    choices: ["Keep walking and assume someone else will help.", "Stop, ask what they need, and help them get appropriate support.", "Help only if they attend the same gathering."],
    answer: 1, reference: "Luke 10:25–37",
    explanation: "In Jesus’ parable, the Samaritan crosses a social divide and gives the injured traveler practical care. Jesus points to the person who showed mercy as the neighbor.",
    reflection: "Who might you overlook when you are busy, and what help can you actually offer?",
    guide: "/bible-study/becoming-a-neighbor",
  },
  {
    id: "meeting", title: "The noisy meeting",
    scene: "A friend explains why something you said hurt. Your first impulse is to defend yourself. What does James suggest you practice first?",
    choices: ["Listen carefully before answering, then put what you learn into practice.", "Interrupt so your position is clear before your friend finishes.", "Wait to speak, but change nothing about how you treat your friend."],
    answer: 0, reference: "James 1:19–27",
    explanation: "James teaches readiness to listen, restraint in speaking and anger, and action that follows hearing the word.",
    reflection: "What is one small action that would show your friend you listened?",
    guide: "/bible-study/listening-that-leads-to-action",
  },
  {
    id: "bridge", title: "The broken bridge",
    scene: "Two friends talk past each other over a shared responsibility. They are safe, willing to talk, and ask for your help. What does peacemaking look like here?",
    choices: ["Pick a winner before hearing either person's concerns.", "Avoid the conflict and tell both friends to ignore what happened.", "Help each friend be heard and ask what a fair repair would look like."],
    answer: 2, reference: "Matthew 5:9",
    explanation: "Jesus calls peacemakers blessed. In a conflict like this, peacemaking means helping people seek repair rather than just pretending the problem is gone.",
    reflection: "What is the difference between keeping a room quiet and making peace?",
  },
  {
    id: "quiet-room", title: "The quiet room",
    scene: "You want to pray about a decision, but you feel tempted to speak mainly to impress the people around you. What would follow Jesus’ teaching?",
    choices: ["Use elaborate words so others notice.", "Take time to pray honestly to God, without seeking an audience.", "Wait to pray until you can make it sound impressive."],
    answer: 1, reference: "Matthew 6:5–8",
    explanation: "Jesus warns against praying for public praise and invites sincere prayer in secret. The point is who the prayer is for, not a ban on praying together.",
    reflection: "What can you say honestly to God when no one else is listening?",
  },
  {
    id: "burden", title: "The steep hill",
    scene: "A friend is overwhelmed by a new responsibility. You cannot solve it all, but you have some time this week. How could you carry part of the burden?",
    choices: ["Offer one specific task you can genuinely help with, and ask if it would be useful.", "Take over everything without asking what they need.", "Explain that asking for help is a sign they lack faith."],
    answer: 0, reference: "Galatians 6:2",
    explanation: "Paul calls believers to carry one another’s burdens. A thoughtful, practical offer lets you share the load while respecting the person’s choices.",
    reflection: "What small, specific offer could make another person’s week easier?",
  },
  {
    id: "reply", title: "The last word",
    scene: "Someone makes a hostile comment about you in a group chat. You are not in immediate danger. Which response avoids returning harm for harm?",
    choices: ["Send an insult back so everyone sees you can defend yourself.", "Recruit friends to embarrass the person in return.", "Decline to retaliate and respond calmly, set a boundary, or step away."],
    answer: 2, reference: "Romans 12:17–21",
    explanation: "Paul rejects repayment of evil for evil and calls believers to overcome evil with good. When peace depends on you, pursue it; this does not require staying in an unsafe situation.",
    reflection: "What boundary could help you respond without escalating the conflict?",
  },
  {
    id: "encouragement", title: "The overlooked teammate",
    scene: "At a volunteer cleanup, a new teammate quietly takes on a messy job that no one else wants. At the end, only the people who worked up front are thanked. How could you build up your teammate?",
    choices: ["Thank them for the specific work they did and ask if they are comfortable having it recognized.", "Assume their work does not matter because it was out of sight.", "Take credit for their work so the group notices you instead."],
    answer: 0, reference: "1 Thessalonians 5:11",
    explanation: "Paul urges believers to encourage and build up one another. Noticing a specific contribution and thanking the person for it makes that encouragement concrete.",
    reflection: "Who does work that often goes unnoticed, and what could you thank them for this week?",
  },
];

export type TrailJournal = { version: 1; cleared: string[] };

export function emptyTrailJournal(): TrailJournal {
  return { version: 1, cleared: [] };
}

export function readTrailJournal(raw: string | null): TrailJournal {
  try {
    const value: unknown = raw ? JSON.parse(raw) : null;
    if (!value || typeof value !== "object" || !("version" in value) || value.version !== 1 ||
        !("cleared" in value) || !Array.isArray(value.cleared)) return emptyTrailJournal();
    const saved = new Set(value.cleared);
    return { version: 1, cleared: trailEncounters.filter(item => saved.has(item.id)).map(item => item.id) };
  } catch {
    return emptyTrailJournal();
  }
}

export function recordTrailChoice(journal: TrailJournal, encounterId: string, choice: number): TrailJournal {
  const encounter = trailEncounters.find(item => item.id === encounterId);
  if (!encounter || encounter.answer !== choice || journal.cleared.includes(encounterId)) return journal;
  return { version: 1, cleared: [...journal.cleared, encounterId] };
}
