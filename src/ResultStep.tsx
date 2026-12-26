import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { Wanderer } from './Wanderer'
import { flyInto } from './flyInto'
import type { VillagerLog } from './logs'
import { prefersReducedMotion } from './motion'
import { outfits } from './outfits'
import type { Game } from './progress'
import type { Result } from './scoring'

// Long enough for the meter to finish draining. Matches ease-off in index.css.
const DRAIN_MS = 2100

type Props = {
  log: VillagerLog
  game: Game
  result: Result
  // The XP that's new. Replaying a log only earns what beats the last try.
  gain: number
  draft: string
  // Claude's comment, or nothing if the AI couldn't be reached.
  feedback?: string
  last: boolean
  onNext: () => void
  onImprove: () => void
}

export function ResultStep({ log, game, result, gain, draft, feedback, last, onNext, onImprove }: Props) {
  const { drop, after } = result
  const [landed, setLanded] = useState(gain === 0 || prefersReducedMotion)
  const pointsRef = useRef<HTMLElement>(null)
  const { setInFlight } = game

  // The XP is already saved. The total in the top bar waits for the points to arrive.
  useLayoutEffect(() => {
    if (landed) return
    setInFlight(gain)
    return () => setInFlight(0)
  }, [landed, gain, setInFlight])

  useEffect(() => {
    if (landed) return
    let here = true
    const timer = setTimeout(async () => {
      const flight = flyInto(pointsRef.current, 'xp-total', { spin: false })
      if (pointsRef.current) pointsRef.current.style.visibility = 'hidden'
      await flight
      if (here) setLanded(true)
    }, DRAIN_MS)
    return () => {
      here = false
      clearTimeout(timer)
    }
  }, [landed])

  const unlocked = landed && outfits.find(({ xp }) => xp > game.xp - gain && xp <= game.xp)

  return (
    <section className="step">
      <h2>
        {drop > 0
          ? `${log.villager}'s feeling eased by ${drop} points`
          : `${log.villager} still feels the same`}
      </h2>
      <div
        className="meter"
        role="img"
        aria-label={`Intensity went from ${log.rating} to ${after} out of 100`}
        style={{ '--before': `${log.rating}%`, '--after': `${after}%` } as CSSProperties}
      >
        <div className="meter-fill" />
        <span className="meter-value">{after}</span>
        {!landed && (
          <span className="meter-drop">
            <b ref={pointsRef}>{gain}</b>
          </span>
        )}
      </div>
      <p className="xp">{gain > 0 ? `+${gain} XP` : 'No new XP this time'}</p>

      {unlocked && (
        <div className="unlocked" role="status">
          <Wanderer outfit={unlocked.id} />
          <div>
            <strong>New outfit: {unlocked.name}</strong>
            <p>It's in your backpack.</p>
            <button
              type="button"
              className="primary"
              disabled={game.progress.outfit === unlocked.id}
              onClick={() => game.wear(unlocked.id)}
            >
              {game.progress.outfit === unlocked.id ? 'Wearing it' : 'Wear it now'}
            </button>
          </div>
        </div>
      )}

      {feedback ? (
        <p>{feedback}</p>
      ) : (
        <>
          <p>The AI grader isn't available right now, so here's one good answer to compare with yours.</p>
          <div className="compare">
            <div className="card">
              <strong>Your answer</strong>
              <p>{draft}</p>
            </div>
            <div className="card">
              <strong>One good answer</strong>
              <p>{log.exampleReframe}</p>
            </div>
          </div>
        </>
      )}
      <p className="small">
        The feeling doesn't drop to zero. A fairer thought eases it without erasing it.
      </p>
      <div className="actions">
        <button type="button" className="primary" onClick={onNext}>
          {last ? 'Finish' : 'Next log'}
        </button>
        <button type="button" className="tab" onClick={onImprove}>
          Improve your answer
        </button>
      </div>
    </section>
  )
}
