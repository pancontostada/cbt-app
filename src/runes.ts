import type { GhostId } from './encounters.js'

export type RuneId = 'evidence' | 'shades' | 'likelihood' | 'friend'

export type Rune = {
  id: RuneId
  name: string
  // How the samurai came by it. Told when the rune is found.
  origin: string
  // A question to ask, or an instruction to follow.
  instruction: string
  // The instruction put to use, on a thought that isn't in the game.
  example: string
}

const allRunes: Rune[] = [
  {
    id: 'evidence',
    name: 'Measure of Evidence',
    origin:
      'Given to you by a magistrate after you helped him ace his civil service exam. The Measure gives you the power to state what supports a thought and what contradicts it.',
    instruction: 'What supports this argument, and what goes against it?',
    example: "For: he frowned. Against: he hugged me goodbye. I can't know he's mad unless he tells me.",
  },
  {
    id: 'shades',
    name: 'The Gray Scale',
    origin:
      'Acquired after you rode the Giant Koi of Lake Biwa. The Gray Scale lets you rate the truth of a thought from 0 to 100.',
    instruction: 'How true is it, from 0 to 100?',
    example: 'I burned the rice, but the rest was tasty. “Dinner was ruined” is a 20, not a 100.',
  },
  {
    id: 'likelihood',
    name: 'Pachinko of Power',
    origin:
      'A game your grandma always used to play, given to you after she went broke. Creates a bell-shaped distribution of marbles. Use it to name the worst, the best and the most likely ending of a prediction.',
    instruction: "What's the worst ending, the best, and the most likely?",
    example: "Worst: I miss the train. Best: I'm early. Most likely: I'm right on time.",
  },
  {
    id: 'friend',
    name: 'Band of Friendship',
    origin: 'Engraved with the face of an old friend who still walks beside you, in a way.',
    instruction: 'Talk to yourself like you would to a good friend.',
    example: "Everyone gets nervous when they give a speech, it's okay.",
  },
]

// Four runes were too many for a demo, so the band is only something the samurai wears for now.
export const runes = allRunes.filter(({ id }) => id !== 'friend')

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
  return allRunes.find((rune) => rune.id === id)!
}

// How each ghost takes each rune.
export const runeReplies: Record<GhostId, Record<RuneId, string>> = {
  'mind-reading': {
    evidence: 'Fortuna had no facts to put on the Measure, only a guess. She nods off.',
    friend: "Kind words soften Fortuna, but she still claims to know. What would show she's guessing?",
    shades: "Fortuna isn't dealing in extremes. She's passing off a guess as a fact.",
    likelihood: "Fortuna isn't predicting what happens next. She claims to know a mind right now.",
  },
  'all-or-nothing': {
    shades: 'All those grays, and the Cookie only ever offered two. It nods off.',
    friend: 'Kind words soften the Cookie, but it still sees only two options. What would show the rest?',
    evidence: 'The facts help, but the Cookie files each one under “perfect” or “ruined”. What sits between?',
    likelihood: "The Cookie isn't predicting what happens next. It's judging, with only two grades to give.",
  },
  catastrophizing: {
    likelihood: 'Most of the balls land in the middle, nowhere near disaster. Catahualpa nods off.',
    friend: 'Kind words soften Catahualpa, but she still promises disaster. What would show the other endings?',
    evidence: "Facts help, but Catahualpa's disaster hasn't happened, so there's little to weigh yet. What else could happen?",
    shades: "Catahualpa isn't grading anything as good or bad. She's showing you one ending and hiding the others.",
  },
}
