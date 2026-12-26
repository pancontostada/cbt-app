import type { GhostId } from './encounters.js'
import type { VillagerLog } from './logs.js'
import { isQuieted, type RuneId } from './runes.js'

// What makes a good reframe. Each one is scored 0 (missing), 1 (partly) or 2 (clearly).
export const criteria = ['fair', 'answers', 'believable', 'kind'] as const

export type ReframeScores = Record<(typeof criteria)[number], number>

export type Result = { drop: number; after: number }

const MAX = { ghosts: 8, runes: 7, reframe: 35 }
// What writing a reframe is worth when the AI can't grade it.
const UNGRADED = 20

// The rating never reaches zero: a fairer thought eases a feeling, it doesn't erase it.
export function score(
  log: VillagerLog,
  ghosts: GhostId[],
  runes: RuneId[],
  reframe: ReframeScores | null,
): Result {
  const hits = ghosts.filter((id) => log.ghosts.includes(id)).length
  const wrong = ghosts.length - hits
  // Each ghost wants its own rune. The band half-helps with any ghost, so it's never a mistake.
  const quieted = log.ghosts.filter((id) => isQuieted(id, runes)).length
  const softened = runes.includes('friend') && quieted < log.ghosts.length ? 0.5 : 0
  const wasted = runes.filter(
    (rune) => rune !== 'friend' && !log.ghosts.some((id) => isQuieted(id, [rune])),
  ).length

  const ghostPoints = Math.round((MAX.ghosts * Math.max(0, hits - wrong)) / log.ghosts.length)
  const runePoints = Math.round(
    (MAX.runes * Math.max(0, quieted + softened - wasted / 2)) / log.ghosts.length,
  )
  const reframePoints = reframe
    ? Math.round((MAX.reframe * criteria.reduce((sum, id) => sum + reframe[id], 0)) / (criteria.length * 2))
    : UNGRADED
  const drop = ghostPoints + runePoints + reframePoints
  return { drop, after: log.rating - drop }
}
