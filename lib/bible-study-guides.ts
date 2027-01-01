export type StudyGuide = {
  slug: "pressing-forward" | "becoming-a-neighbor" | "listening-that-leads-to-action";
  title: string;
  pathway: string;
  passage: string;
  scriptureUrl: string;
  summary: string;
  readingPrompt: string;
  context: string;
  sections: readonly { title: string; reading: string; text: string }[];
  questions: readonly string[];
  steps: readonly { title: string; text: string }[];
  prayer: string;
  nextStudy: { title: string; href: string };
};

export const newYearGuide: StudyGuide = {
  slug: "pressing-forward",
  title: "Pressing Forward: A New Year’s Day Study",
  pathway: "New Year’s Day",
  passage: "Philippians 3:12–16",
  scriptureUrl: "https://www.biblegateway.com/passage/?search=Philippians%203%3A12-16&version=WEB",
  summary: "Begin the year with Paul’s words about letting go of what is behind, reaching for what is ahead, and trusting the One who already holds us.",
  readingPrompt: "Read Philippians 3:12–16 aloud, then read it again slowly. Mark what Paul admits about himself, and mark each word that shows him moving forward.",
  context: "Paul writes to the church in Philippi while he is imprisoned (Philippians 1:12–14). Just before this passage he lists the achievements he once relied on, then says that knowing Christ is worth more than all of them (Philippians 3:4–8). In verses 12–16 he pictures a runner who has not finished yet and keeps going.",
  sections: [
    {
      title: "Start with honesty",
      reading: "Philippians 3:12",
      text: "Paul says plainly that he has not arrived. He keeps going because Christ Jesus has already taken hold of him. Grace comes first, and his effort answers it. We can begin a new year the same way: honest about what is unfinished, and secure in the One who holds us.",
    },
    {
      title: "Let go and reach ahead",
      reading: "Philippians 3:13–14",
      text: "Paul forgets what is behind and stretches toward what is ahead. He has just described his own past, so forgetting does not mean pretending it never happened. It means that old successes and old failures no longer set his direction. If last year left harm to repair or grief to carry, this verse does not ask you to hide it. It invites you to bring it with you to Christ and take the next step.",
    },
    {
      title: "Keep walking, together",
      reading: "Philippians 3:15–16",
      text: "Paul now says “us.” He expects believers to see some things differently, trusts God to make things clear, and asks them to live up to what they have already learned. A new year does not need a brand new faith. It can begin with the next faithful step in the light we already have.",
    },
  ],
  questions: [
    "What does Paul admit about himself in verse 12? Why might that be good news on the first day of a year?",
    "What comes first in verse 12: Paul taking hold, or Christ taking hold of Paul? How does that order change the way you make a resolution?",
    "Which is harder for you to leave behind, a past success or a past failure? Share only what you are comfortable sharing.",
    "What have you already learned from God that you want to keep living out this year? Who could walk alongside you?",
  ],
  steps: [
    { title: "Look back with God", text: "Write down one thing from last year to thank God for and one thing to place in his hands. If you need to apologize or ask for help, choose a day to do it." },
    { title: "Choose one thing", text: "Paul says, “one thing I do.” Pick one simple practice for January, such as reading a short passage each morning or praying for one person each day." },
    { title: "Walk with someone", text: "Tell a friend or your study group what you chose. Agree to check in with each other before the end of the month." },
  ],
  prayer: "Lord Jesus, thank you for holding us through the year behind us. We give you what we finished, what we left undone, and what still hurts. Teach us to press on toward you, one faithful step at a time, and to help each other keep going. Amen.",
  nextStudy: { title: "Becoming a Neighbor", href: "/bible-study/becoming-a-neighbor" },
};

export const neighborGuide: StudyGuide = {
  slug: "becoming-a-neighbor",
  title: "Becoming a Neighbor",
  pathway: "Mercy in action",
  passage: "Luke 10:25–37",
  scriptureUrl: "https://www.biblegateway.com/passage/?search=Luke%2010%3A25-37&version=WEB",
  summary: "Read the Good Samaritan as a call to notice a need, cross a boundary, and follow through with practical mercy.",
  readingPrompt: "Read the passage aloud. On a second reading, listen for who sees the injured traveler and what each person does next.",
  context: "An expert in the law asks Jesus about eternal life. Together they name the commands to love God and love one's neighbor, echoing Deuteronomy 6:5 and Leviticus 19:18. The expert then asks whom he must count as a neighbor. Jesus answers by telling a story about a traveler attacked on the road from Jerusalem to Jericho.",
  sections: [
    {
      title: "Noticing is only the beginning",
      reading: "Luke 10:30–33",
      text: "The priest, the Levite, and the Samaritan all see the injured man. The first two pass by; the Samaritan moves toward him. Jesus does not tell us why they pass by, so resist giving them motives the text does not supply. The contrast is in their response to what they see.",
    },
    {
      title: "Make mercy tangible",
      reading: "Luke 10:33–35",
      text: "The Samaritan tends wounds, uses his own transport, arranges lodging, and pays for continued care. He does not have to do everything alone: he enlists the innkeeper and commits to return. Compassion takes shape in a series of practical choices, not just in a generous feeling.",
    },
    {
      title: "Become the neighbor",
      reading: "Luke 10:36–37",
      text: "Jesus changes the question. Instead of sorting people into those who qualify for our help and those who do not, he asks who acted as a neighbor to the injured man. The answer is the person who showed mercy. Jesus sends the listener to put that answer into practice.",
    },
  ],
  questions: [
    "What does Jesus ask at the end of the story? How is his question different from the one he was asked?",
    "What did the Samaritan give besides money? Which detail about his help is easiest to overlook?",
    "Where do convenience, discomfort, or an assumption about someone make it tempting to keep walking?",
    "What would helping with dignity look like when the person asking for help wants something different from what we first planned to give?",
  ],
  steps: [
    { title: "Notice", text: "Name one unmet need close to you. Ask the person, or a trusted local group, what would actually help." },
    { title: "Respond", text: "Choose one action you can complete this week: deliver a meal they requested, offer a ride if appropriate, or take a shift with an established outreach." },
    { title: "Follow through", text: "Set a day to check back. If the need is beyond your capacity, ask whether they would like help finding someone equipped to respond." },
  ],
  prayer: "Lord Jesus, help us notice people we are tempted to overlook. Give us courage to act with mercy and enough humility to ask what help is wanted. Teach us to keep the commitments we make. Amen.",
  nextStudy: { title: "Listening That Leads to Action", href: "/bible-study/listening-that-leads-to-action" },
};

export const listeningGuide: StudyGuide = {
  slug: "listening-that-leads-to-action",
  title: "Listening That Leads to Action",
  pathway: "Faith in ordinary life",
  passage: "James 1:19–27",
  scriptureUrl: "https://ebible.org/engwebp/JAS01.htm",
  summary: "Use James's advice on listening, speech, and care for vulnerable people to turn one insight from Scripture into an action this week.",
  readingPrompt: "Read James 1:19–27 slowly. Mark one instruction about listening or speaking and one instruction about doing.",
  context: "James opens his letter by addressing scattered communities. The chapter connects endurance under pressure, asking God for wisdom, and receiving God's word. In verses 19–27, James brings those ideas down to ordinary life: how we speak, what we remember after hearing Scripture, and whom we care for.",
  sections: [
    {
      title: "Listen before you answer",
      reading: "James 1:19–21",
      text: "James calls for attentive listening and restraint in speech and anger. He connects that posture to receiving God's word with humility. Slowing down is not the same as ignoring harm or avoiding a hard conversation. It makes room to understand what happened before deciding how to respond.",
    },
    {
      title: "Do not walk away from the mirror",
      reading: "James 1:22–25",
      text: "James describes someone who looks in a mirror, walks away, and forgets what they saw. Hearing Scripture without responding can work the same way. The contrast is a person who looks carefully, stays with what they heard, and lets it change a real decision.",
    },
    {
      title: "Test devotion in everyday care",
      reading: "James 1:26–27",
      text: "James puts controlled speech beside care for orphans and widows in their distress. These are not competing tests. How we speak to people and whether we show up for people in need both reveal whether faith is shaping our ordinary life.",
    },
  ],
  questions: [
    "What is the connection between receiving the word with humility and being slow to speak?",
    "Describe an ordinary conversation where listening first might change what you say next. What question could you ask before replying?",
    "In James's mirror example, what does the hearer forget? What helps you remember and act on what you read?",
    "Why do you think James names both the use of the tongue and practical care for vulnerable people? What might a small group do differently after reading this?",
  ],
  steps: [
    { title: "Pause", text: "In one conversation this week, wait for the other person to finish and paraphrase what you heard before offering your response." },
    { title: "Act", text: "Pair one verse from James 1 with a specific act of care. Choose a day to complete it and ask what would be welcome before acting." },
    { title: "Reflect", text: "At your next study, share what you learned about listening and following through. Keep other people's private details out of the discussion." },
  ],
  prayer: "Father, give us ears that are ready to listen and words that are patient and honest. Help us act on what we learn from Scripture and make room for people who need care. Amen.",
  nextStudy: { title: "Responsibility: Faithfulness in Action", href: "/bible-study/responsibility" },
};

export const originalStudyGuides = [newYearGuide, neighborGuide, listeningGuide] as const;
