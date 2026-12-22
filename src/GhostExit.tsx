import { useEffect, type CSSProperties } from 'react'
import { Ghost } from './Ghost'
import type { AnswerId } from './encounters'

export type LeavingGhost = { id: AnswerId; from: DOMRect }

const EXIT_MS = 2600

// Each ghost grows from its spot in the list to the middle of the screen, then floats away.
export function GhostExit({ ghosts, onDone }: { ghosts: LeavingGhost[]; onDone: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDone, EXIT_MS)
    return () => clearTimeout(timer)
  }, [onDone])

  const size = Math.min(window.innerWidth * (ghosts.length > 1 ? 0.44 : 0.72), 340)

  return (
    <div className="exit" onClick={onDone} aria-hidden="true">
      {ghosts.map(({ id, from }, i) => {
        const x = window.innerWidth / 2 + (i - (ghosts.length - 1) / 2) * size
        const y = window.innerHeight * 0.45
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
            <Ghost id={id} />
          </div>
        )
      })}
    </div>
  )
}
