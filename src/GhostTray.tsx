import { useState, type ReactNode } from 'react'
import { Ghost, type GhostMood } from './Ghost'
import { choiceById, type GhostId } from './encounters'

export type TrayGhost = { id: GhostId; mood: GhostMood; gone?: boolean }

// The ghosts in play stay in sight while you choose. Tap one to be reminded what it does.
export function GhostTray({ ghosts, children }: { ghosts: TrayGhost[]; children?: ReactNode }) {
  const [asked, setAsked] = useState<GhostId | null>(null)
  const about = ghosts.some(({ id }) => id === asked) && asked ? choiceById(asked) : null
  return (
    <div className="tray">
      <div className="tray-ghosts">
        {ghosts.map(({ id, mood, gone }) => (
          <button
            key={id}
            type="button"
            className={gone ? 'gone' : undefined}
            aria-expanded={asked === id}
            aria-label={`${choiceById(id).ghostName}: what does it do?`}
            onClick={() => setAsked(asked === id ? null : id)}
          >
            <Ghost id={id} mood={mood} />
            <span>{choiceById(id).name}</span>
          </button>
        ))}
      </div>
      <div className="tray-note" aria-live="polite">
        {about ? (
          <p>
            <strong>{about.ghostName}.</strong> {about.definition} It hides {about.hides}.
          </p>
        ) : (
          children
        )}
      </div>
    </div>
  )
}
