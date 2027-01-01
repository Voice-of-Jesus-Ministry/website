type Match = readonly [reference: string, clue: string];
export type Question = readonly [prompt: string, choices: readonly [string, string, string], answer: 0 | 1 | 2, explanation: string];
export type StudyVerse = { reference: string; text: string };
export type FillInBlank = {
  reference: string;
  before: string;
  answer: string;
  after: string;
  choices: readonly [string, string, string];
};
export type StudyPractice = {
  verses: readonly StudyVerse[];
  fillIns: readonly FillInBlank[];
};
export type StudyGame = {
  matches: readonly Match[];
  quiz: readonly Question[];
  passPercent?: number;
  studyPractice?: StudyPractice;
};

export function missedQuizQuestions(quiz: readonly Question[], answers: Readonly<Record<number, number>>) {
  return quiz.flatMap((question, index) => (
    answers[index] === question[2]
      ? []
      : [{
          index,
          prompt: question[0],
          correct: question[1][question[2]],
          explanation: question[3],
        }]
  ));
}

export function quizScorePercent(score: number, total: number) {
  return total === 0 ? 0 : Math.round((score / total) * 100);
}

export function quizMeetsPassThreshold(score: number, total: number, passPercent: number) {
  return total > 0 && score * 100 >= passPercent * total;
}

export function quizResultMessage(score: number, total: number, passPercent?: number) {
  if (passPercent == null) return `Quiz complete: ${score} of ${total} correct.`;
  const percent = quizScorePercent(score, total);
  if (quizMeetsPassThreshold(score, total, passPercent)) {
    return `You passed! ${score} of ${total} correct (${percent}%).`;
  }
  return `${score} of ${total} correct (${percent}%). You need ${passPercent}% to pass. Review the references and try again.`;
}

export const studyGames = {
  'pressing-forward': {
    matches: [
      ['Philippians 3:12', 'Paul says he has not arrived, and presses on because Christ took hold of him.'],
      ['Philippians 3:13–14', 'Paul leaves what is behind and stretches toward the goal ahead.'],
      ['Philippians 3:15–16', 'Believers are asked to live up to what they have already learned.'],
    ],
    quiz: [
      ['What does Paul say about himself in Philippians 3:12?', ['He has already reached the goal', 'He has not yet arrived, but he presses on', 'He has decided to stop running'], 1, 'In Philippians 3:12, Paul says he has not already obtained the goal, yet he presses on.'],
      ['Why does Paul keep pressing on?', ['Christ Jesus has taken hold of him', 'He wants to outrun other believers', 'He hopes to win back his old achievements'], 0, 'Philippians 3:12 says Paul presses on to take hold of that for which Christ Jesus took hold of him.'],
      ['What does Paul ask believers to do in Philippians 3:16?', ['Wait until they understand everything', 'Start over with a new teaching', 'Live by what they have already attained'], 2, 'Philippians 3:16 calls believers to keep walking by what they have already attained.'],
    ],
  },
  'becoming-a-neighbor': {
    matches: [
      ['Luke 10:25–29', 'A question about eternal life leads to a question about who counts as a neighbor.'],
      ['Luke 10:33–35', 'The Samaritan cares for the traveler and arranges continued care at the inn.'],
      ['Luke 10:36–37', 'Jesus asks who acted as a neighbor and calls the listener to do likewise.'],
    ],
    quiz: [
      ['Which action shows the Samaritan following through?', ['He promises to cover additional costs when he returns', 'He asks the injured traveler to repay him', 'He tells the innkeeper not to get involved'], 0, 'In Luke 10:35, the Samaritan pays the innkeeper and commits to cover further expenses.'],
      ['What does the passage tell us about why the priest and Levite passed by?', ['They thought the traveler had help already', 'It does not explain their reasons', 'They already offered to come back'], 1, 'Luke 10:31–32 tells us what they saw and did, but does not give their motives.'],
      ['How does the expert in the law identify the neighbor?', ['By the road he used', 'By the town he came from', 'By the mercy he showed'], 2, 'In Luke 10:36–37, the answer is the one who showed mercy.'],
    ],
  },
  'listening-that-leads-to-action': {
    matches: [
      ['James 1:19–21', 'Be ready to listen and slow to speak or become angry.'],
      ['James 1:22–25', 'A man sees himself in a mirror, then walks away and forgets what he saw.'],
      ['James 1:26–27', 'James connects devotion with careful speech and care for people in distress.'],
    ],
    quiz: [
      ['Which habit comes first in James 1:19?', ['Speaking quickly', 'Listening readily', 'Expressing anger'], 1, 'James 1:19 calls readers to be ready to hear, slow to speak, and slow to anger.'],
      ['What is the problem with the mirror example?', ['The person forgets what he saw after walking away', 'The mirror will not show his face', 'The person cannot find a mirror'], 0, 'James 1:23–24 illustrates hearing without doing by describing a person who forgets what he saw.'],
      ['Whom does James name as people to care for in their distress?', ['People who already have everything they need', 'Only people who can return the favor', 'Orphans and widows'], 2, 'James 1:27 gives care for orphans and widows in distress as an example of genuine devotion.'],
    ],
  },
  'galatians-1-2': {
    matches: [
      ['Galatians 1:6–9', 'Paul warns the churches against turning to a different gospel.'],
      ['Galatians 1:11–12', 'Paul says he received the gospel through revelation from Jesus Christ.'],
      ['Galatians 2:11–14', 'Paul confronts Peter over withdrawing from meals with Gentile believers.'],
    ],
    quiz: [
      ['What had Paul done before preaching the gospel?', ['He had persecuted the church', 'He had traveled with Peter to Galatia', 'He had written the law'], 0, 'Galatians 1:13–24 describes Paul’s persecution of the church and the change God brought about.'],
      ['According to Galatians 2:16, how is a person justified?', ['By keeping the works of the law', 'Through faith in Jesus Christ', 'By adopting another culture'], 1, 'Paul contrasts faith in Christ with relying on the works of the law.'],
      ['How does Paul describe his new life in Galatians 2:20?', ['He lives for his former reputation', 'He has separated himself from every community', 'Christ lives in him, and he lives by faith'], 2, 'Paul describes being crucified with Christ and living by faith in the Son of God.'],
    ],
  },
  'galatians-3': {
    matches: [
      ['Galatians 3:6–9', 'Abraham believed God, and his faith was counted as righteousness.'],
      ['Galatians 3:13–14', 'Christ redeems people from the curse so Abraham’s blessing reaches the Gentiles.'],
      ['Galatians 3:23–29', 'The law served as a guardian, and those who belong to Christ are heirs of the promise.'],
    ],
    quiz: [
      ['What does Paul ask the Galatians to remember in 3:2?', ['How they first met Abraham', 'How they received the Spirit', 'How they chose their leaders'], 1, 'Paul asks whether they received the Spirit by works of the law or by hearing with faith.'],
      ['What happens to God’s earlier promise when the law comes?', ['The promise is canceled', 'The promise becomes a reward for status', 'The promise still stands'], 2, 'Galatians 3:17 says the later law does not annul the promise.'],
      ['Who are heirs according to the promise in Galatians 3:29?', ['Those who belong to Christ', 'Only those from one nation', 'Only those who held public office'], 0, 'Paul says those who belong to Christ are Abraham’s offspring and heirs.'],
    ],
  },
  'galatians-4-6': {
    matches: [
      ['Galatians 4:6', 'And because ye are sons, God hath sent forth the Spirit of his Son into your hearts, crying, Abba, Father.'],
      ['Galatians 4:7', 'Wherefore thou art no more a servant, but a son; and if a son, then an heir of God through Christ.'],
      ['Galatians 4:28', 'Now we, brethren, as Isaac was, are the children of promise.'],
      ['Galatians 5:1', 'Stand fast therefore in the liberty wherewith Christ hath made us free, and be not entangled again with the yoke of bondage.'],
      ['Galatians 5:13', 'For, brethren, ye have been called unto liberty; only use not liberty for an occasion to the flesh, but by love serve one another.'],
      ['Galatians 5:14', 'For all the law is fulfilled in one word, even in this; Thou shalt love thy neighbour as thyself.'],
      ['Galatians 5:16', 'This I say then, Walk in the Spirit, and ye shall not fulfil the lust of the flesh.'],
      ['Galatians 6:2', 'Bear ye one another\'s burdens, and so fulfil the law of Christ.'],
      ['Galatians 6:7', 'Be not deceived; God is not mocked: for whatsoever a man soweth, that shall he also reap.'],
      ['Galatians 6:15', 'For in Christ Jesus neither circumcision availeth any thing, nor uncircumcision, but a new creature.'],
    ],
    passPercent: 70,
    studyPractice: {
      verses: [
        { reference: 'Galatians 4:6', text: 'And because ye are sons, God hath sent forth the Spirit of his Son into your hearts, crying, Abba, Father.' },
        { reference: 'Galatians 4:7', text: 'Wherefore thou art no more a servant, but a son; and if a son, then an heir of God through Christ.' },
        { reference: 'Galatians 4:28', text: 'Now we, brethren, as Isaac was, are the children of promise.' },
        { reference: 'Galatians 5:1', text: 'Stand fast therefore in the liberty wherewith Christ hath made us free, and be not entangled again with the yoke of bondage.' },
        { reference: 'Galatians 5:13', text: 'For, brethren, ye have been called unto liberty; only use not liberty for an occasion to the flesh, but by love serve one another.' },
        { reference: 'Galatians 5:14', text: 'For all the law is fulfilled in one word, even in this; Thou shalt love thy neighbour as thyself.' },
        { reference: 'Galatians 5:16', text: 'This I say then, Walk in the Spirit, and ye shall not fulfil the lust of the flesh.' },
        { reference: 'Galatians 6:2', text: 'Bear ye one another\'s burdens, and so fulfil the law of Christ.' },
        { reference: 'Galatians 6:7', text: 'Be not deceived; God is not mocked: for whatsoever a man soweth, that shall he also reap.' },
        { reference: 'Galatians 6:15', text: 'For in Christ Jesus neither circumcision availeth any thing, nor uncircumcision, but a new creature.' },
      ],
      fillIns: [
        {
          reference: 'Galatians 4:6',
          before: 'And because ye are sons, God hath sent forth the Spirit of his Son into your hearts, crying, ',
          answer: 'Abba',
          after: ', Father.',
          choices: ['Abba', 'Moses', 'Caesar'],
        },
        {
          reference: 'Galatians 5:1',
          before: 'Stand fast therefore in the ',
          answer: 'liberty',
          after: ' wherewith Christ hath made us free, and be not entangled again with the yoke of bondage.',
          choices: ['liberty', 'bondage', 'circumcision'],
        },
        {
          reference: 'Galatians 5:16',
          before: 'This I say then, Walk in the ',
          answer: 'Spirit',
          after: ', and ye shall not fulfil the lust of the flesh.',
          choices: ['Spirit', 'flesh', 'law'],
        },
        {
          reference: 'Galatians 5:22–23',
          before: 'But the ',
          answer: 'fruit',
          after: ' of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, Meekness, temperance: against such there is no law.',
          choices: ['fruit', 'works', 'gifts'],
        },
        {
          reference: 'Galatians 6:2',
          before: 'Bear ye one another\'s ',
          answer: 'burdens',
          after: ', and so fulfil the law of Christ.',
          choices: ['burdens', 'crowns', 'wages'],
        },
        {
          reference: 'Galatians 6:9',
          before: 'And let us not be ',
          answer: 'weary',
          after: ' in well doing: for in due season we shall reap, if we faint not.',
          choices: ['weary', 'proud', 'silent'],
        },
      ],
    },
    quiz: [
      ['What does Paul say God sent into believers\' hearts in Galatians 4:6?', ['A list of new rules', 'The Spirit of his Son, crying, “Abba, Father”', 'A reminder of their former bondage'], 1, 'Galatians 4:6 says that because believers are sons, God sent the Spirit of his Son into their hearts, crying, “Abba, Father.”'],
      ['What does Galatians 4:7 say a believer is?', ['Still a servant under guardians', 'No more a servant, but a son, and an heir of God through Christ', 'A stranger who must earn adoption'], 1, 'Galatians 4:7 says, “Wherefore thou art no more a servant, but a son; and if a son, then an heir of God through Christ.”'],
      ['According to Galatians 4:28, whose children are believers?', ['Children of the bondwoman', 'Children of promise, as Isaac was', 'Children who must first keep the whole law'], 1, 'Galatians 4:28 says, “Now we, brethren, as Isaac was, are the children of promise.”'],
      ['What does Paul urge believers to do in Galatians 5:1?', ['Return to the yoke of bondage', 'Stand fast in the liberty wherewith Christ hath made us free', 'Seek a new religious marker'], 1, 'Galatians 5:1 says, “Stand fast therefore in the liberty wherewith Christ hath made us free, and be not entangled again with the yoke of bondage.”'],
      ['According to Galatians 5:13, how should believers use their liberty?', ['As an occasion to the flesh', 'To judge those who are weaker', 'To serve one another by love'], 2, 'Galatians 5:13 says believers were called to liberty, but should not use it as an occasion to the flesh; instead, by love they should serve one another.'],
      ['How does Galatians 5:14 say all the law is fulfilled?', ['By circumcision', 'Thou shalt love thy neighbour as thyself', 'By avoiding every Gentile custom'], 1, 'Galatians 5:14 says, “For all the law is fulfilled in one word, even in this; Thou shalt love thy neighbour as thyself.”'],
      ['What does Paul tell believers to do in Galatians 5:16?', ['Walk in the Spirit', 'Fulfil the lust of the flesh', 'Wait until the law is abolished'], 0, 'Galatians 5:16 says, “This I say then, Walk in the Spirit, and ye shall not fulfil the lust of the flesh.”'],
      ['What does Galatians 6:2 tell believers to do?', ['Bear ye one another\'s burdens', 'Ignore those who are struggling', 'Boast in outward marks'], 0, 'Galatians 6:2 says, “Bear ye one another\'s burdens, and so fulfil the law of Christ.”'],
      ['What does Galatians 6:7 teach about sowing?', ['God overlooks what a person sows', 'Whatsoever a man soweth, that shall he also reap', 'Sowing has no connection to reaping'], 1, 'Galatians 6:7 says, “Be not deceived; God is not mocked: for whatsoever a man soweth, that shall he also reap.”'],
      ['What does Paul say matters in Galatians 6:15?', ['Being circumcised', 'A new creature', 'Being uncircumcised'], 1, 'Galatians 6:15 says that in Christ Jesus neither circumcision nor uncircumcision avails anything, but a new creature.'],
    ],
  },
  'living-according-to-gods-word': {
    matches: [
      ['Psalm 119:105', 'God’s word is compared to a lamp for your feet and a light for your path.'],
      ['James 1:22–25', 'A mirror illustrates why hearing should lead to doing.'],
      ['Matthew 7:24–27', 'Two builders face a storm. The house on the rock stands.'],
    ],
    quiz: [
      ['What does the lamp image in Psalm 119:105 help us picture?', ['Guidance for the path ahead', 'A promise of an easy journey', 'A test of how much we can memorize'], 0, 'A lamp lights the next steps. The psalm pictures God’s word guiding the way we walk.'],
      ['What does James ask readers to do after hearing the word?', ['Forget what they heard', 'Put it into practice', 'Wait for someone else to act'], 1, 'James 1:22 calls readers to be doers of the word.'],
      ['What makes the wise builder different in Matthew 7:24?', ['The builder avoids every storm', 'The builder finishes first', 'The builder hears Jesus and acts on his words'], 2, 'Jesus compares hearing and doing his words to building on rock.'],
    ],
  },
  'peters-failure-and-restoration': {
    matches: [
      ['Luke 22:31–34', 'Jesus says he has prayed for Peter and tells him to strengthen his brothers when he turns back.'],
      ['Luke 22:54–62', 'A rooster crows after Peter denies knowing Jesus three times.'],
      ['John 21:15–19', 'By the shore, Jesus asks Peter about love and gives him work to do.'],
    ],
    quiz: [
      ['What does Peter do when he remembers Jesus’ warning?', ['He leaves and weeps bitterly', 'He calls the crowd together', 'He returns to his boat immediately'], 0, 'Luke 22:61–62 describes Peter remembering Jesus’ words and weeping.'],
      ['What question does Jesus repeatedly ask Peter by the shore?', ['Why did you leave the city?', 'Do you love me?', 'How many fish did you catch?'], 1, 'John 21:15–17 records three questions about Peter’s love for Jesus.'],
      ['What responsibility accompanies Peter’s restoration?', ['Keeping the other disciples away', 'Proving he is better than the others', 'Caring for Jesus’ sheep'], 2, 'John 21:15–17 connects Peter’s renewed calling to feeding and tending Jesus’ flock.'],
    ],
  },
  responsibility: {
    matches: [
      ['1 Peter 4:10', 'Use the gifts you have received to serve other people.'],
      ['Romans 14:12', 'Each person will give an account to God.'],
      ['Luke 16:10', 'Faithfulness shows up in small responsibilities as well as large ones.'],
    ],
    quiz: [],
  },
  'seven-stars': {
    matches: [
      ['Revelation 1:16', 'John sees seven stars in the right hand of the one speaking to him.'],
      ['Revelation 1:20', 'The vision identifies the stars with the angels of the seven churches.'],
      ['Revelation 2:4–5', 'The church in Ephesus is called to remember, repent, and return to its first works.'],
    ],
    quiz: [
      ['What do the seven lampstands represent in Revelation 1:20?', ['Seven rulers', 'Seven churches', 'Seven mountains'], 1, 'The passage distinguishes the stars from the lampstands and names the lampstands as the churches.'],
      ['What does the message to Ephesus pair with correction?', ['Recognition of endurance and labor', 'A promise that nothing will change', 'A request to ignore the past'], 0, 'Revelation 2:2–5 acknowledges the church’s labor before calling it back to its first love.'],
      ['What action does the message to Ephesus call for?', ['Collect more signs', 'Stop paying attention to others', 'Remember, repent, and do the first works'], 2, 'Revelation 2:5 gives the church concrete steps in response to the correction.'],
    ],
  },
  'strength-for-the-weary': {
    matches: [
      ['Isaiah 40:28', 'The everlasting Creator does not grow faint or weary.'],
      ['Isaiah 40:29–30', 'God gives strength to the weary, and even the young can stumble.'],
      ['Isaiah 40:31', 'Those who wait on the Lord renew their strength to soar, run, and walk.'],
    ],
    quiz: [
      ['Who can become weary according to Isaiah 40:30?', ['Only the elderly', 'Even young people', 'Only those who give up'], 1, 'The passage names youth as an example of how human strength has limits.'],
      ['What does the lesson mean by waiting on the Lord?', ['Trusting him while continuing faithfully', 'Refusing to take any action', 'Assuming help must come immediately'], 0, 'The lesson reads waiting as trust and hope, including faithful steps in the middle of uncertainty.'],
      ['Which images describe renewed strength in Isaiah 40:31?', ['Sowing, reaping, and harvesting', 'Building, sailing, and resting', 'Soaring, running, and walking'], 2, 'The verse moves from eagles’ wings to running and walking.'],
    ],
  },
  'the-heart-of-biblical-justice-and-mercy': {
    matches: [
      ['Exodus 22:21', 'Remembering life as strangers in Egypt grounds the command to protect strangers.'],
      ['Exodus 22:22–24', 'God warns against mistreating widows and fatherless children and hears their cry.'],
      ['Exodus 22:25', 'Those lending to poor neighbors must refrain from charging them interest.'],
    ],
    quiz: [
      ['Why does Exodus 22:21 remind Israel of Egypt?', ['Israel also knew what it meant to live as strangers', 'Egypt offered a model for lending', 'Israel was told to return there'], 0, 'Remembering their own experience as strangers gives Israel a reason to treat strangers with care.'],
      ['Whose cries does God promise to hear in Exodus 22:22–24?', ['Only those who can repay a loan', 'Widows and fatherless children who are mistreated', 'Only community leaders'], 1, 'The passage directly addresses abuse of widows and fatherless children.'],
      ['Which action best reflects the lesson on lending?', ['Increase the cost when a neighbor is desperate', 'Offer help only in return for recognition', 'Offer help without profiting from a neighbor’s hardship'], 2, 'Exodus 22:25 forbids charging interest to a poor neighbor in need.'],
    ],
  },
} satisfies Record<string, StudyGame>;

export type StudyGameId = keyof typeof studyGames;
