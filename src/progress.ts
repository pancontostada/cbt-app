import { useEffect, useState } from 'react'
import type { GhostId } from './encounters'
import type { RuneId } from './runes'

// Kept only in this browser. It holds game progress, never anything the player writes.
export type Progress = {
  ghosts: GhostId[]
  runes: RuneId[]
  // The best result for each log, so that replaying one can't farm XP.
  xpByLog: Record<string, number>
}

const KEY = 'haunted-village-progress'
const empty: Progress = { ghosts: [], runes: [], xpByLog: {} }

function load(): Progress {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return empty
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(progress))
    } catch {
      // Private browsing can block storage. The game still works without it.
    }
  }, [progress])

  return {
    progress,
    xp: Object.values(progress.xpByLog).reduce((sum, points) => sum + points, 0),
    meet: (...ghosts: GhostId[]) =>
      setProgress((p) => ({ ...p, ghosts: [...new Set([...p.ghosts, ...ghosts])] })),
    collect: (...runes: RuneId[]) =>
      setProgress((p) => ({ ...p, runes: [...new Set([...p.runes, ...runes])] })),
    earn: (logId: string, points: number) =>
      setProgress((p) => ({
        ...p,
        xpByLog: { ...p.xpByLog, [logId]: Math.max(points, p.xpByLog[logId] ?? 0) },
      })),
    reset: () => setProgress(empty),
  }
}

export type Game = ReturnType<typeof useProgress>
