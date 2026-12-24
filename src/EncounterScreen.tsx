import { useCallback, useEffect, useRef, useState } from 'react'
import { Ghost } from './Ghost'
import { GhostExit, type LeavingGhost } from './GhostExit'
import { GhostTray } from './GhostTray'
import { RuneChoice } from './RuneChoice'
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
import { isQuieted, runeAgainst, runeReplies, runes, type RuneId } from './runes'

type Props = {
  encounter: Encounter
  number: number
  total: number
  onDone: (firstPick: AnswerId) => void
}

type Step = 'situation' | 'thought' | 'ghosts' | 'runes' | 'freed'

function feedbackTitle(verdict: Verdict, answer: AnswerId) {
  if (verdict === 'miss') return 'Not quite. Look again.'
  if (verdict === 'fair') return "Fair call! There's another one too."
  return answer === 'no-ghost' ? 'Right, no ghost here.' : 'You named it!'
}

export function EncounterScreen({ encounter, number, total, onDone }: Props) {
  const [step, setStep] = useState<Step>('situation')
  const [picks, setPicks] = useState<AnswerId[]>([])
  // The rune just tried, and the ghosts already sent off.
  const [rune, setRune] = useState<RuneId | null>(null)
  const [quieted, setQuieted] = useState(0)
  const [leaving, setLeaving] = useState<LeavingGhost[]>([])
  const topRef = useRef<HTMLHeadingElement>(null)
  const thoughtRef = useRef<HTMLQuoteElement>(null)
  const choicesRef = useRef<HTMLElement>(null)
  const feedbackRef = useRef<HTMLDivElement>(null)
  const runesRef = useRef<HTMLDivElement>(null)

  const { villager } = encounter
  const ghosts = ghostsBehind(encounter)
  const target = ghosts[quieted]
  const picked = picks.at(-1)
  const verdict = picked && judge(encounter, picked)
  const mood = step === 'freed' ? 'calm' : step === 'runes' ? 'hopeful' : 'haunted'

  const showChoices = useCallback(() => setStep('ghosts'), [])

  const quiet = useCallback(() => {
    setLeaving([])
    setRune(null)
    setQuieted(quieted + 1)
    if (quieted + 1 === ghosts.length) setStep('freed')
  }, [quieted, ghosts.length])

  // Start each new villager at the top, for both sighted and screen reader players.
  useEffect(() => {
    if (number > 1) topRef.current?.focus()
    window.scrollTo(0, 0)
  }, [number])

  // Follow the action down the page on small screens.
  useEffect(() => {
    if (step === 'thought') thoughtRef.current?.focus()
    if (step === 'ghosts') choicesRef.current?.scrollIntoView({ block: 'nearest' })
    if (step === 'runes') feedbackRef.current?.scrollIntoView({ block: 'start' })
    if (step === 'freed') window.scrollTo(0, 0)
  }, [step])

  useEffect(() => {
    if (picked && judge(encounter, picked) === 'miss') {
      feedbackRef.current?.scrollIntoView({ block: 'nearest' })
    }
  }, [picked, encounter])

  function pick(id: AnswerId) {
    setPicks([...picks, id])
    if (judge(encounter, id) !== 'miss') setStep(ghosts.length ? 'runes' : 'freed')
  }

  function tryRune(id: RuneId) {
    setRune(id)
    if (!isQuieted(target, [id])) return
    const from = runesRef.current?.querySelector(`.ghost-${target}`)?.getBoundingClientRect()
    if (!from || prefersReducedMotion()) quiet()
    else setLeaving([{ id: target, from }])
  }

  return (
    <main>
      <p className="progress">
        Villager {number} of {total}
      </p>
      <h1 ref={topRef} tabIndex={-1}>
        {villager}
      </h1>
      <p className="situation">{encounter.situation}</p>

      <div className="stage">
        <Villager name={villager} mood={mood} />
        {step === 'situation' ? (
          <button type="button" className="primary reveal" onClick={() => setStep('thought')}>
            Hear {villager}'s thought
          </button>
        ) : (
          <blockquote ref={thoughtRef} tabIndex={-1}>
            <StreamedText text={encounter.thought} onDone={showChoices} />
          </blockquote>
        )}
      </div>

      {step === 'ghosts' && (
        <section ref={choicesRef} className="choices">
          <h2>Which ghost is behind this thought?</h2>
          {choices.map((choice) => (
            <button
              key={choice.id}
              type="button"
              className="choice"
              aria-pressed={picked === choice.id}
              onClick={() => pick(choice.id)}
            >
              <Ghost id={choice.id} />
              <span>
                <strong>{choice.name}</strong>
                {choice.ghostName && <em>{choice.ghostName}</em>}
                <span className="definition">{choice.definition}</span>
              </span>
            </button>
          ))}
        </section>
      )}

      <div ref={feedbackRef} className="feedback">
        <div aria-live="polite">
          {picked && verdict && step !== 'freed' && (
            <div className="note">
              <h3>{feedbackTitle(verdict, encounter.answer)}</h3>
              <p>{encounter.feedback[picked]}</p>
            </div>
          )}
          {step === 'freed' && (
            <div className="note">
              <h3>{ghosts.length ? `${villager}'s flame is gold again.` : 'Right, no ghost here.'}</h3>
              {ghosts.length === 0 && <p>{encounter.feedback['no-ghost']}</p>}
              {ghosts.map((id) => (
                <p key={id}>{runeReplies[id][runeAgainst[id]]}</p>
              ))}
            </div>
          )}
        </div>

        {step === 'runes' && target && (
          <div ref={runesRef}>
            <h2>Now choose a rune to answer it</h2>
            <GhostTray
              // A new key closes any open reminder, so it can't cover the rune's reply.
              key={rune}
              ghosts={[{ id: target, mood: rune ? 'smug' : 'spooked', gone: leaving.length > 0 }]}
            >
              <p>{rune ? runeReplies[target][rune] : 'What is this ghost hiding? Tap it for a reminder.'}</p>
            </GhostTray>
            <RuneChoice
              options={runes}
              picks={rune ? [rune] : []}
              disabled={() => leaving.length > 0}
              onPick={tryRune}
            />
          </div>
        )}

        {step === 'freed' && (
          <button type="button" className="primary" onClick={() => onDone(picks[0])}>
            {number < total ? 'Next villager' : 'See how you did'}
          </button>
        )}
      </div>

      {leaving.length > 0 && <GhostExit ghosts={leaving} onDone={quiet} />}
    </main>
  )
}
