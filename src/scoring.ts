import type { GhostId } from './encounters.js'
import type { VillagerLog } from './logs.js'
import { isQuieted, type RuneId } from './runes.js'

// What makes a good reframe. Each one is scored 0 (missing), 1 (partly) or 2 (clearly).
export const criteria = [
  { id: 'fair', label: 'Fits the facts', question: 'Does it use real facts from the log, without inventing any?' },
  { id: 'answers', label: 'Answers the thought', question: 'Does it respond to the haunted thought itself?' },
  { id: 'believable', label: 'Easy to believe', question: 'Is it realistic, rather than just cheerful?' },
  { id: 'kind', label: 'Kind', question: 'Does it make room for the feeling, without blame?' },
] as const

export type CriterionId = (typeof criteria)[number]['id']
export type ReframeScores = Record<CriterionId, number>

export type Result = {
  ghostPoints: number
  runePoints: number
  reframePoints: number
  drop: number
  after: number
}

const MAX = { ghosts: 8, runes: 7, reframe: 35 }

// The rating never reaches zero: a fairer thought eases a feeling, it doesn't erase it.
export function score(
  log: VillagerLog,
  ghosts: GhostId[],
  runes: RuneId[],
  reframe: ReframeScores,
): Result {
  const hits = ghosts.filter((id) => log.ghosts.includes(id)).length
  const wrong = ghosts.length - hits
  // Each ghost wants its own rune. The portrait half-helps with any ghost, so it's never a mistake.
  const quieted = log.ghosts.filter((id) => isQuieted(id, runes)).length
  const softened = runes.includes('friend') && quieted < log.ghosts.length ? 0.5 : 0
  const wasted = runes.filter(
    (rune) => rune !== 'friend' && !log.ghosts.some((id) => isQuieted(id, [rune])),
  ).length
  const total = criteria.reduce((sum, { id }) => sum + reframe[id], 0)

  const ghostPoints = Math.round((MAX.ghosts * Math.max(0, hits - wrong)) / log.ghosts.length)
  const runePoints = Math.round(
    (MAX.runes * Math.max(0, quieted + softened - wasted / 2)) / log.ghosts.length,
  )
  const reframePoints = Math.round((MAX.reframe * total) / (criteria.length * 2))
  const drop = ghostPoints + runePoints + reframePoints
  return { ghostPoints, runePoints, reframePoints, drop, after: log.rating - drop }
}
