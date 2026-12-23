import { useCallback, useEffect, useRef, useState } from 'react'
import { Ghost } from './Ghost'
import { GhostExit, type LeavingGhost } from './GhostExit'
import { RuneStone } from './RuneStone'
import { StreamedText } from './StreamedText'
import { Villager } from './Villager'
import {
  choices,
  ghostsBehind,
  judge,
  type AnswerId,
  type Encounter,
  type Verdict,
} from './encounters'
import { prefersReducedMotion } from './motion'
import { runeAgainst, runeById } from './runes'

type Props = {
  encounter: Encounter
  number: number
  total: number
  onDone: (firstPick: AnswerId) => void
}

type Step = 'situation' | 'thought' | 'choices'

function feedbackTitle(verdict: Verdict, answer: AnswerId) {
  if (verdict === 'miss') return 'Not quite. Look again.'
  if (verdict === 'fair') return "Fair call! There's another one too."
  return answer === 'no-ghost' ? 'Right, no ghost here.' : 'You found it!'
}

export function EncounterScreen({ encounter, number, total, onDone }: Props) {
  const [step, setStep] = useState<Step>('situation')
  const [picks, setPicks] = useState<AnswerId[]>([])
  const [leaving, setLeaving] = useState<LeavingGhost[]>([])
  const topRef = useRef<HTMLHeadingElement>(null)
  const thoughtRef = useRef<HTMLQuoteElement>(null)
  const choicesRef = useRef<HTMLElement>(null)
  const feedbackRef = useRef<HTMLDivElement>(null)

  const picked = picks.at(-1)
  const verdict = picked && judge(encounter, picked)
  const solved = verdict === 'best' || verdict === 'fair'
  const exiting = leaving.length > 0
  const freed = solved && !exiting

  const showChoices = useCallback(() => setStep('choices'), [])
  const finishExit = useCallback(() => setLeaving([]), [])

  // Start each new villager at the top, for both sighted and screen reader players.
  useEffect(() => {
    if (number > 1) topRef.current?.focus()
    window.scrollTo(0, 0)
  }, [number])

  // Follow the action down the page on small screens.
  useEffect(() => {
    if (step === 'thought') thoughtRef.current?.focus()
    if (step === 'choices') choicesRef.current?.scrollIntoView({ block: 'nearest' })
  }, [step])

  useEffect(() => {
    if (freed) window.scrollTo(0, 0)
    else if (picked && !exiting) feedbackRef.current?.scrollIntoView({ block: 'nearest' })
  }, [picked, exiting, freed])

  function pick(id: AnswerId) {
    setPicks([...picks, id])
    if (judge(encounter, id) === 'miss' || prefersReducedMotion()) return
    setLeaving(
      ghostsBehind(encounter).flatMap((ghostId) => {
        const from = choicesRef.current
          ?.querySelector(`.ghost-${ghostId}`)
          ?.getBoundingClientRect()
        return from ? [{ id: ghostId, from }] : []
      }),
    )
  }

  return (
    <main>
      <p className="progress">
        Villager {number} of {total}
      </p>
      <h1 ref={topRef} tabIndex={-1}>
        {encounter.villager}
      </h1>
      <p className="situation">{encounter.situation}</p>

      <div className="stage">
        <Villager name={encounter.villager} mood={freed ? 'calm' : 'haunted'} />
        {step === 'situation' ? (
          <button type="button" className="primary reveal" onClick={() => setStep('thought')}>
            Hear {encounter.villager}'s thought
          </button>
        ) : (
          <blockquote ref={thoughtRef} tabIndex={-1}>
            <StreamedText text={encounter.thought} onDone={showChoices} />
          </blockquote>
        )}
      </div>

      {/* Once the villager is free, the explanation takes the choices' place beside them. */}
      {step === 'choices' && !freed && (
        <section ref={choicesRef} className="choices">
          <h2>Which ghost is behind this thought?</h2>
          {choices.map((choice) => {
            const gone = solved && ghostsBehind(encounter).some((id) => id === choice.id)
            return (
              <button
                key={choice.id}
                type="button"
                className={gone ? 'choice gone' : 'choice'}
                aria-pressed={picked === choice.id}
                disabled={solved}
                onClick={() => pick(choice.id)}
              >
                <Ghost id={choice.id} />
                <span>
                  <strong>{choice.name}</strong>
                  {choice.ghostName && <em>{choice.ghostName}</em>}
                  <span className="definition">{choice.definition}</span>
                </span>
              </button>
            )
          })}
        </section>
      )}

      <div ref={feedbackRef} className="feedback">
        <div aria-live="polite">
          {picked && verdict && !exiting && (
            <div className="note">
              <h3>{feedbackTitle(verdict, encounter.answer)}</h3>
              <p>{encounter.feedback[picked]}</p>
              {solved &&
                ghostsBehind(encounter).map((id) => (
                  <p key={id} className="rune-hint">
                    <RuneStone id={runeAgainst[id]} />
                    <span>
                      <strong>{runeById(runeAgainst[id]).name}</strong>
                      {runeById(runeAgainst[id]).question}
                    </span>
                  </p>
                ))}
            </div>
          )}
        </div>
        {freed && (
          <button type="button" className="primary" onClick={() => onDone(picks[0])}>
            {number < total ? 'Next villager' : 'See how you did'}
          </button>
        )}
      </div>

      {exiting && <GhostExit ghosts={leaving} onDone={finishExit} />}
    </main>
  )
}
