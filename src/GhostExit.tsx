import { useEffect, useState, type CSSProperties } from 'react'
import { Ghost, type GhostMood } from './Ghost'
import { RuneObject } from './RuneObject'
import type { GhostId } from './encounters'
import { runeAgainst } from './runes'

export type LeavingGhost = { id: GhostId; from: DOMRect }

// These match the ghost-exit and rune-strike animations in index.css.
const HIT_MS = 1000
const CALM_MS = 2500
const EXIT_MS = 4200

// The ghost comes forward still smug, the rune lands and spooks it, then it finds peace and fades.
export function GhostExit({ ghosts, onDone }: { ghosts: LeavingGhost[]; onDone: () => void }) {
  const [mood, setMood] = useState<GhostMood>('smug')

  useEffect(() => {
    const hit = setTimeout(() => setMood('spooked'), HIT_MS)
    const calm = setTimeout(() => setMood('peaceful'), CALM_MS)
    const done = setTimeout(onDone, EXIT_MS)
    return () => {
      clearTimeout(hit)
      clearTimeout(calm)
      clearTimeout(done)
    }
  }, [onDone])

  const size = Math.min(window.innerWidth * (ghosts.length > 1 ? 0.44 : 0.66), 320)

  return (
    <div className="exit" onClick={onDone} aria-hidden="true">
      {ghosts.map(({ id, from }, i) => {
        const x = window.innerWidth / 2 + (i - (ghosts.length - 1) / 2) * size
        const y = window.innerHeight * 0.38
        const style = {
          width: size,
          left: x - size / 2,
          top: y - size / 2,
          '--from-x': `${from.x + from.width / 2 - x}px`,
          '--from-y': `${from.y + from.height / 2 - y}px`,
          '--from-scale': from.width / size,
        } as CSSProperties
        return (
          <div key={id}>
            <div className="exit-ghost" style={style}>
              <Ghost id={id} mood={mood} />
            </div>
            <div
              className="exit-rune"
              style={{ width: size * 0.45, left: x - size * 0.225, top: y + size * 0.62 }}
            >
              <RuneObject id={runeAgainst[id]} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
