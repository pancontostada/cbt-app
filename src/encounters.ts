export type AnswerId =
  | 'all-or-nothing'
  | 'mind-reading'
  | 'catastrophizing'
  | 'no-ghost'

export type GhostId = Exclude<AnswerId, 'no-ghost'>

export type VillagerName =
  | 'Mayor'
  | 'Amon'
  | 'Mara'
  | 'Tomas'
  | 'Ines'
  | 'Otto'
  | 'Priya'
  | 'Jonah'
  | 'Lena'
  | 'Sam'
  | 'Kofi'
  | 'Ruth'

export type Choice = {
  id: AnswerId
  // The ghost's full name, which always includes the distortion it stands for.
  ghostName?: string
  name: string
  definition: string
  // What the ghost keeps out of sight. The matching rune puts it back.
  hides?: string
}

export type Encounter = {
  villager: VillagerName
  situation: string
  thought: string
  answer: AnswerId
  // Distortions overlap, so a thought can have other defensible answers.
  alsoFair?: AnswerId[]
  // Record<AnswerId, string> makes TypeScript insist on feedback for every choice.
  feedback: Record<AnswerId, string>
}

export type Verdict = 'best' | 'fair' | 'miss'

export function judge(encounter: Encounter, picked: AnswerId): Verdict {
  if (picked === encounter.answer) return 'best'
  if (encounter.alsoFair?.includes(picked)) return 'fair'
  return 'miss'
}

// Every ghost behind a thought, so that overlapping ghosts can leave together.
export function ghostsBehind(encounter: Encounter): GhostId[] {
  return [encounter.answer, ...(encounter.alsoFair ?? [])].filter((id) => id !== 'no-ghost')
}

export const choices: Choice[] = [
  {
    id: 'all-or-nothing',
    ghostName: 'The Cookie of Black-and-White Thinking',
    name: 'Black-and-White Thinking',
    definition: 'Sees only two extremes, with nothing in between.',
    hides: "everything in the middle",
  },
  {
    id: 'mind-reading',
    ghostName: 'Mind-Reading Fortuna',
    name: 'Mind Reading',
    definition: 'Claims to know what someone else is thinking.',
    hides: "the fact that it's only guessing",
  },
  {
    id: 'catastrophizing',
    ghostName: 'Catastrophizing Catahualpa',
    name: 'Catastrophizing',
    definition: 'Predicts the worst and treats it as certain.',
    hides: "every ending except the worst",
  },
  {
    id: 'no-ghost',
    name: 'No ghost here',
    definition: 'It may hurt, but the thought fits the facts.',
  },
]

export function choiceById(id: AnswerId): Choice {
  return choices.find((choice) => choice.id === id)!
}

// The name as it reads in the middle of a sentence.
export function ghostInSentence(id: AnswerId) {
  return choiceById(id).ghostName?.replace(/^The /, 'the ')
}

export const encounters: Encounter[] = [
  {
    villager: 'Mara',
    situation: "Mara texted her friend this morning. It's evening, and there's no reply.",
    thought: "She's obviously sick of me.",
    answer: 'mind-reading',
    feedback: {
      'mind-reading':
        "Mara can see one fact: no reply yet. Being sick of her is a guess about what's in her friend's head. Her friend might be busy, tired or upset, and silence can't tell Mara which.",
      'all-or-nothing':
        "This ghost sorts things into two extremes, like “perfect friend” or “terrible friend”. Mara isn't doing that here. Whose thoughts does she claim to know?",
      catastrophizing:
        "This ghost predicts a disaster to come. Mara's thought is about right now. Whose thoughts does she claim to know?",
      'no-ghost':
        'The missing reply is a fact. Does the reason she gives for it come from anything she has seen or heard?',
    },
  },
  {
    villager: 'Tomas',
    situation: 'Tomas baked twelve loaves for the market. Eleven came out well, and one burned.',
    thought: "One's burned, so the whole batch is a failure.",
    answer: 'all-or-nothing',
    feedback: {
      'all-or-nothing':
        'Tomas has two boxes, perfect and failure, and one burned loaf moves everything into the second. Eleven good loaves out of twelve belongs somewhere in between.',
      'mind-reading':
        "Tomas isn't guessing what anyone thinks of his bread. Look at how he grades the batch.",
      catastrophizing:
        "Tomas isn't predicting what happens next. He's judging what already happened. Look at how he grades it.",
      'no-ghost': 'One loaf did burn. But does “the whole batch” fit what came out of the oven?',
    },
  },
  {
    villager: 'Ines',
    situation: 'Ines finds a slow drip under the kitchen sink.',
    thought: "The house will flood, and I'll lose everything.",
    answer: 'catastrophizing',
    feedback: {
      catastrophizing:
        'The drip is real and worth fixing. But Ines has jumped from a slow drip to losing everything, and skipped all the likelier endings, such as a bucket and a plumber.',
      'all-or-nothing':
        "“Everything” does sound extreme. But Ines isn't grading something as perfect or ruined. Is her thought about now, or about what comes next?",
      'mind-reading':
        "Nobody else's thoughts are involved here. Is Ines describing now, or what comes next?",
      'no-ghost': 'The drip is a fact. Is the flood?',
    },
  },
  {
    villager: 'Otto',
    situation: 'Otto skipped most of his practice sessions, then failed his driving test.',
    thought: "I didn't practice enough, and it showed.",
    answer: 'no-ghost',
    feedback: {
      'no-ghost':
        "It stings, but it fits what happened. Otto isn't calling himself hopeless or saying he'll never pass. An accurate thought like this can even help, because it points to what to do next.",
      'all-or-nothing':
        "This ghost would say “I'm a hopeless driver”. Otto's thought is narrower than that. Compare it with what happened.",
      'mind-reading':
        "Otto isn't claiming to know what the examiner thinks of him. Compare his thought with what happened.",
      catastrophizing:
        "This ghost would say “I'll never pass”. Otto isn't predicting anything. Compare his thought with what happened.",
    },
  },
  {
    villager: 'Priya',
    situation: 'While Priya gives a talk, two people in the audience look at their phones.',
    thought: 'They think this is boring.',
    answer: 'mind-reading',
    feedback: {
      'mind-reading':
        "Priya can see the phones, but not the reasons. They could be bored, or taking notes, or answering a message from home. She's treating one possibility as something she knows.",
      'all-or-nothing':
        "Priya isn't sorting her talk into brilliant or terrible. What did she see, and what did she add?",
      catastrophizing:
        "Priya isn't predicting a disaster to come. What did she see, and what did she add?",
      'no-ghost': 'She might be right! But what did she see, and what did she add?',
    },
  },
  {
    villager: 'Jonah',
    situation: 'Jonah took a walk every morning for two weeks. Today he slept in.',
    thought: "I've blown it. If I can't do it every day, there's no point.",
    answer: 'all-or-nothing',
    feedback: {
      'all-or-nothing':
        "For Jonah it's every single day or nothing. But fourteen walks still happened, and missing one doesn't undo them.",
      'mind-reading':
        "Jonah isn't guessing at anyone else's thoughts. How many options does he give himself?",
      catastrophizing:
        "Jonah is discouraged, but he isn't forecasting a disaster. How many options does he give himself?",
      'no-ghost':
        'He did miss a day. But does one missed day make the other fourteen pointless?',
    },
  },
  {
    villager: 'Lena',
    situation: 'Lena spots a typo in a report she has already sent to her manager.',
    thought: "I'll get fired for this, and I'll never work again.",
    answer: 'catastrophizing',
    feedback: {
      catastrophizing:
        'Lena has gone from a typo to never working again in one sentence. Each step is a prediction, and each is much less likely than she feels it is.',
      'all-or-nothing':
        "“Never” is an extreme word, so this is a reasonable thing to notice. But Lena isn't grading her report as perfect or worthless. Which way in time is she looking?",
      'mind-reading':
        "Lena may be worried about her manager's opinion, but that isn't what she says. Which way in time is she looking?",
      'no-ghost': 'The typo is real. Has anything after it happened yet?',
    },
  },
  {
    villager: 'Sam',
    situation: "Sam's old dog died last week.",
    thought: 'I miss him so much. The house feels empty.',
    answer: 'no-ghost',
    feedback: {
      'no-ghost':
        "This is grief, and there's nothing to correct. Painful doesn't mean distorted. Sam needs time and kindness here, not a ghost hunter.",
      'all-or-nothing':
        "“Empty” is a strong word, but Sam is describing how the house feels, not judging it. Is there anything here that needs correcting?",
      'mind-reading':
        "Sam isn't claiming to know anyone else's thoughts. Is there anything here that needs correcting?",
      catastrophizing:
        "The loss has already happened, and Sam isn't predicting another. Is there anything here that needs correcting?",
    },
  },
  {
    villager: 'Kofi',
    situation: 'Kofi stumbled over one answer in a job interview. The rest went smoothly.',
    thought: "That was a total failure. I'll never get hired.",
    answer: 'all-or-nothing',
    alsoFair: ['catastrophizing'],
    feedback: {
      'all-or-nothing':
        'One stumble turned the interview into “a total failure”, with nothing in between. There is a second ghost here too: “I\'ll never get hired” is catastrophizing. Ghosts often travel together.',
      catastrophizing:
        '“I\'ll never get hired” predicts the worst, so you caught a real ghost. The other one is black-and-white thinking: one stumble became “a total failure”, and the prediction grew out of that. Ghosts often travel together.',
      'mind-reading':
        "Kofi might wonder what the interviewer thought, but he doesn't say so. Look at how he grades the interview.",
      'no-ghost': 'He did stumble once. Does “total failure” fit an interview that mostly went smoothly?',
    },
  },
  {
    villager: 'Ruth',
    situation: 'Ruth waves to her neighbor across the street. He walks on without waving back.',
    thought: "He's still angry with me about the fence.",
    answer: 'mind-reading',
    feedback: {
      'mind-reading':
        "Ruth may even be right, but a missed wave can't tell her. He might not have seen her. If it matters to her, she could ask him.",
      'all-or-nothing':
        "Ruth isn't sorting things into two extremes. How does she know what she claims to know?",
      catastrophizing:
        "Ruth isn't predicting what happens next. How does she know what she claims to know?",
      'no-ghost':
        "The fence dispute may be real, and he didn't wave. But how does she know why?",
    },
  },
]
