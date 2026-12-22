import { useEffect, useRef, useState } from 'react'
import { ghosts, maraEncounter as encounter, type GhostId } from './encounter'

export default function App() {
  const [picked, setPicked] = useState<GhostId | null>(null)
  const feedbackRef = useRef<HTMLDivElement>(null)
  const solved = picked === encounter.answer

  // On a phone the explanation starts below the fold, so bring it into view.
  useEffect(() => {
    if (picked) feedbackRef.current?.scrollIntoView({ block: 'nearest' })
  }, [picked])

  return (
    <main>
      <h1>Haunted Village</h1>
      <p>{encounter.situation}</p>
      <blockquote>
        “{encounter.thought}”
        <footer>{encounter.villager}</footer>
      </blockquote>

      <h2>Which ghost is haunting {encounter.villager}?</h2>
      <div className="choices">
        {ghosts.map((ghost) => (
          <button
            key={ghost.id}
            type="button"
            aria-pressed={picked === ghost.id}
            disabled={solved}
            onClick={() => setPicked(ghost.id)}
          >
            <strong>{ghost.name}</strong>
            <span>{ghost.definition}</span>
          </button>
        ))}
      </div>

      <div ref={feedbackRef} aria-live="polite">
        {picked && (
          <>
            <h3>{solved ? 'You found it!' : 'Not this one. Look again.'}</h3>
            <p>{encounter.feedback[picked]}</p>
          </>
        )}
      </div>

      {solved && (
        <button type="button" onClick={() => setPicked(null)}>
          Play again
        </button>
      )}
    </main>
  )
}
