import { useEffect, useRef, useState } from 'react'
import { choices, judge, type AnswerId, type Encounter, type Verdict } from './encounters'

type Props = {
  encounter: Encounter
  number: number
  total: number
  onDone: (firstPick: AnswerId) => void
}

function feedbackTitle(verdict: Verdict, answer: AnswerId) {
  if (verdict === 'miss') return 'Not quite. Look again.'
  if (verdict === 'fair') return "Fair call! There's another one too."
  return answer === 'no-ghost' ? 'Right, no ghost here.' : 'You found it!'
}

export function EncounterScreen({ encounter, number, total, onDone }: Props) {
  const [picks, setPicks] = useState<AnswerId[]>([])
  const topRef = useRef<HTMLHeadingElement>(null)
  const feedbackRef = useRef<HTMLDivElement>(null)

  const picked = picks.at(-1)
  const verdict = picked && judge(encounter, picked)
  const solved = verdict === 'best' || verdict === 'fair'

  // Start each new villager at the top, for both sighted and screen reader players.
  useEffect(() => {
    if (number > 1) topRef.current?.focus()
    window.scrollTo(0, 0)
  }, [number])

  // On a phone the explanation starts below the fold, so bring it into view.
  useEffect(() => {
    if (picked) feedbackRef.current?.scrollIntoView({ block: 'nearest' })
  }, [picked])

  return (
    <main>
      <p>
        Villager {number} of {total}
      </p>
      <h1 ref={topRef} tabIndex={-1}>
        {encounter.villager}
      </h1>
      <p>{encounter.situation}</p>
      <blockquote>“{encounter.thought}”</blockquote>

      <h2>Which ghost is behind this thought?</h2>
      <div className="choices">
        {choices.map((choice) => (
          <button
            key={choice.id}
            type="button"
            aria-pressed={picked === choice.id}
            disabled={solved}
            onClick={() => setPicks([...picks, choice.id])}
          >
            <strong>{choice.name}</strong>
            <span>{choice.definition}</span>
          </button>
        ))}
      </div>

      <div ref={feedbackRef} className="feedback">
        <div aria-live="polite">
          {picked && verdict && (
            <>
              <h3>{feedbackTitle(verdict, encounter.answer)}</h3>
              <p>{encounter.feedback[picked]}</p>
            </>
          )}
        </div>
        {solved && (
          <button type="button" onClick={() => onDone(picks[0])}>
            {number < total ? 'Next villager' : 'See how you did'}
          </button>
        )}
      </div>
    </main>
  )
}
