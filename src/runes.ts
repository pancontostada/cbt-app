import type { GhostId } from './encounters.js'

export type RuneId = 'evidence' | 'shades' | 'likelihood' | 'friend'

export type Rune = {
  id: RuneId
  name: string
  instruction: string
  // The instruction put to use, on a thought that isn't in the game.
  example: string
}

export const runes: Rune[] = [
  {
    id: 'friend',
    name: 'Portrait of a Kind Friend',
    instruction: 'Talk to yourself like you would to a good friend.',
    example: "It's okay that you didn't do well on the test. You tried as best you could\u00a0:)",
  },
  {
    id: 'evidence',
    name: 'Balance of Evidence',
    instruction: 'Separate the facts from the guesses.',
    example: "He frowned. That's a fact. But I can't know he's mad at me unless he tells me.",
  },
  {
    id: 'shades',
    name: 'The Gray Scale',
    instruction: 'Rate it from 0 to 100.',
    example: 'I burned the rice, but the rest was tasty. Dinner was an 80, not a zero.',
  },
  {
    id: 'likelihood',
    name: 'Pachinko of Power',
    instruction: 'Name the worst, the best and the most likely ending.',
    example: "Worst: I miss the train. Best: I'm early. Most likely: I'm right on time.",
  },
]

// Each rune shows the very thing its ghost hides.
export const runeAgainst: Record<GhostId, RuneId> = {
  'mind-reading': 'evidence',
  'all-or-nothing': 'shades',
  catastrophizing: 'likelihood',
}

export function isQuieted(ghost: GhostId, used: RuneId[]) {
  return used.includes(runeAgainst[ghost])
}

export function runeById(id: RuneId): Rune {
  return runes.find((rune) => rune.id === id)!
}

// How each ghost takes each rune.
export const runeReplies: Record<GhostId, Record<RuneId, string>> = {
  'mind-reading': {
    evidence: 'Fortuna had no facts to put on the balance, only a guess. She lets go.',
    friend: "Kind words soften Fortuna, but she still claims to know. What would show she's guessing?",
    shades: "Fortuna isn't dealing in extremes. She's passing off a guess as a fact.",
    likelihood: "Fortuna isn't predicting what happens next. She claims to know a mind right now.",
  },
  'all-or-nothing': {
    shades: 'All those grays, and the Cookie only ever offered two. It lets go.',
    friend: 'Kind words soften the Cookie, but it still sees only two options. What would show the rest?',
    evidence: 'The facts help, but the Cookie files each one under “perfect” or “ruined”. What sits between?',
    likelihood: "The Cookie isn't predicting what happens next. It's judging, with only two grades to give.",
  },
  catastrophizing: {
    likelihood: 'Most of the balls land in the middle, nowhere near disaster. Kat lets go.',
    friend: 'Kind words soften Kat, but she still promises disaster. What would show the other endings?',
    evidence: "Facts help, but Kat's disaster hasn't happened, so there's little to weigh yet. What else could happen?",
    shades: "Kat isn't grading anything as good or bad. She's showing you one ending and hiding the others.",
  },
}
