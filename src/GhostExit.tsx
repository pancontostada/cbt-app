import { useEffect, useState, type CSSProperties } from 'react'
import { Ghost } from './Ghost'
import { RuneObject } from './RuneObject'
import type { GhostId } from './encounters'
import { runeAgainst } from './runes'

export type LeavingGhost = { id: GhostId; from: DOMRect }

const HIT_MS = 1000
const EXIT_MS = 3400

// The right rune lands: each ghost comes forward, closes its eyes in peace, and fades away.
export function GhostExit({ ghosts, onDone }: { ghosts: LeavingGhost[]; onDone: () => void }) {
  const [peaceful, setPeaceful] = useState(false)

  useEffect(() => {
    const calm = setTimeout(() => setPeaceful(true), HIT_MS)
    const done = setTimeout(onDone, EXIT_MS)
    return () => {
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
              <Ghost id={id} mood={peaceful ? 'peaceful' : 'spooked'} />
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
