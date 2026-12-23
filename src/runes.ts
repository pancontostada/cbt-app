import type { GhostId } from './encounters.js'

export type RuneId = 'evidence' | 'shades' | 'likelihood' | 'friend'

export type Rune = {
  id: RuneId
  name: string
  skill: string
  question: string
}

export const runes: Rune[] = [
  {
    id: 'friend',
    name: 'Rune of the Kind Friend',
    skill: 'Talk to yourself like a good friend',
    question: 'What would you say to a friend who had this thought?',
  },
  {
    id: 'evidence',
    name: 'Rune of Evidence',
    skill: 'Weigh the evidence',
    question: 'What facts support this thought, and what facts don\'t?',
  },
  {
    id: 'shades',
    name: 'Rune of Shades',
    skill: 'Look for the shades of gray',
    question: 'On a scale from 0 to 100, where does this really sit?',
  },
  {
    id: 'likelihood',
    name: 'Rune of Likelihood',
    skill: 'Ask what is most likely',
    question: 'What is the worst, the best, and the most likely way this goes?',
  },
]

// The rune each ghost likes least. Others can work too.
export const runeAgainst: Record<GhostId, RuneId> = {
  'mind-reading': 'evidence',
  'all-or-nothing': 'shades',
  catastrophizing: 'likelihood',
}

export function runeById(id: RuneId): Rune {
  return runes.find((rune) => rune.id === id)!
}
