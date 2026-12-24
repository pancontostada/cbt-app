import type { GhostId } from './encounters.js'

export type RuneId = 'evidence' | 'shades' | 'likelihood' | 'friend'

export type Rune = {
  id: RuneId
  name: string
  skill: string
  question: string
  // What it puts back. Worded to answer what one of the ghosts hides.
  shows: string
}

export const runes: Rune[] = [
  {
    id: 'friend',
    name: 'Portrait of a Kind Friend',
    skill: 'Talk to yourself like a good friend',
    question: 'What would you say to a friend who had this thought?',
    shows: 'Softens any ghost, but rarely finishes one off alone.',
  },
  {
    id: 'evidence',
    name: 'Balance of Evidence',
    skill: 'Weigh the evidence',
    question: "What facts support this thought, and what facts don't?",
    shows: 'Shows which parts are facts and which are guesses.',
  },
  {
    id: 'shades',
    name: 'The Gray Scale',
    skill: 'Look for the shades of gray',
    question: 'On a scale from 0 to 100, where does this really sit?',
    shows: 'Shows everything between two extremes.',
  },
  {
    id: 'likelihood',
    name: 'Pachinko of Power',
    skill: 'Ask what is most likely',
    question: 'What is the worst, the best, and the most likely way this goes?',
    shows: 'Shows every way things could land, and where they usually do.',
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
