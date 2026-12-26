import { useEffect, useState, type CSSProperties } from 'react'
import { Ghost, type GhostMood } from './Ghost'
import { RuneObject } from './RuneObject'
import { Wanderer } from './Wanderer'
import type { GhostId } from './encounters'
import { runeAgainst } from './runes'

export type LeavingGhost = { id: GhostId; from: DOMRect }

// These match the ghost-exit, step-up and rune-flash animations in index.css.
const HIT_MS = 1300
const CALM_MS = 2800
const EXIT_MS = 5000

// The samurai lifts the rune overhead. It spooks the ghost for a moment, then the ghost nods off.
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

  const two = ghosts.length > 1
  const size = Math.min(window.innerWidth * (two ? 0.44 : 0.56), window.innerHeight * 0.34, 300)

  return (
    <div className="exit" onClick={onDone} aria-hidden="true">
      {ghosts.map(({ id, from }, i) => {
        const x = window.innerWidth / 2 + (i - (ghosts.length - 1) / 2) * size
        const y = window.innerHeight * 0.26
        const style = {
          width: size,
          left: x - size / 2,
          top: y - size / 2,
          '--from-x': `${from.x + from.width / 2 - x}px`,
          '--from-y': `${from.y + from.height / 2 - y}px`,
          '--from-scale': from.width / size,
        } as CSSProperties
        return (
          <div key={id} className="exit-ghost" style={style}>
            <Ghost id={id} mood={mood} />
          </div>
        )
      })}
      <div className={two ? 'holder holder-two' : 'holder'}>
        <Wanderer pose={two ? 'lift-two' : 'lift'} />
        {ghosts.map(({ id }) => (
          <div key={id} className="held">
            <RuneObject id={runeAgainst[id]} />
          </div>
        ))}
      </div>
    </div>
  )
}
