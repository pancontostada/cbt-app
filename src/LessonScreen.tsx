import { useCallback, useEffect, useRef, useState } from 'react'
import { EventScene } from './EventScene'
import { Ghost } from './Ghost'
import { GhostExit, type LeavingGhost } from './GhostExit'
import { RuneObject } from './RuneObject'
import { RuneOverlay } from './RuneOverlay'
import { StreamedText } from './StreamedText'
import { VillageScene } from './VillageScene'
import { Villager } from './Villager'
import { choiceById, ghostInSentence, type GhostId } from './encounters'
import { flyInto } from './flyInto'
import { prefersReducedMotion } from './motion'
import type { Game } from './progress'
import { runeAgainst, runeById, runeReplies } from './runes'

export type Lesson = { ghost: GhostId; title: string; situation: string; whisper: string; answer: string }

type Step = 'event' | 'haunted' | 'named' | 'found' | 'armed' | 'freed'

const noop = () => {}

// One ghost, start to finish: see what happened, hear the ghost, name it, find its rune, use the rune.
export function LessonScreen({
  lesson: { ghost, title: eventTitle, situation, whisper, answer },
  last,
  game,
  onDone,
}: {
  lesson: Lesson
  last: boolean
  game: Game
  onDone: () => void
}) {
  const [step, setStep] = useState<Step>('event')
  const [leaving, setLeaving] = useState<LeavingGhost[]>([])
  const sceneRef = useRef<HTMLDivElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const { ghostName, definition, hides } = choiceById(ghost)
  const rune = runeById(runeAgainst[ghost])

  useEffect(() => {
    window.scrollTo(0, 0)
    if (step !== 'found') nextRef.current?.focus({ preventScroll: true })
  }, [step])

  const free = useCallback(() => {
    setLeaving([])
    setStep('freed')
  }, [])

  function nameGhost() {
    flyInto(sceneRef.current?.querySelector('.ghost'), 'gallery-icon')
    setStep('named')
    game.meet(ghost)
  }

  function applyRune() {
    const from = sceneRef.current?.querySelector('.ghost')?.getBoundingClientRect()
    if (!from || prefersReducedMotion()) free()
    else setLeaving([{ id: ghost, from }])
  }

  const title = {
    event: eventTitle,
    haunted: 'Something is whispering',
    named: ghostName,
    found: ghostName,
    armed: rune.name,
    freed: 'The whisper stops',
  }[step]
  const freed = step === 'freed'

  return (
    <main className="story">
      <h1>{title}</h1>
      {step === 'event' ? (
        <EventScene ghost={ghost} />
      ) : (
        <div ref={sceneRef} className={leaving.length ? 'ghost-away' : undefined}>
          <VillageScene haunted={!freed}>
            <Villager
              name="Amon"
              mood={step === 'haunted' ? 'haunted' : freed && last ? 'calm' : 'hopeful'}
            />
            {!freed && <Ghost id={ghost} />}
          </VillageScene>
        </div>
      )}

      {step === 'event' && (
        <>
          <p className="narration">
            <StreamedText text={situation} onDone={noop} />
          </p>
          <button ref={nextRef} type="button" className="primary" onClick={() => setStep('haunted')}>
            Next
          </button>
        </>
      )}

      {step === 'haunted' && (
        <>
          <div className="card">
            <p className="whisper">“{whisper}”</p>
          </div>
          <button ref={nextRef} type="button" className="primary" onClick={nameGhost}>
            Name this ghost
          </button>
        </>
      )}

      {(step === 'named' || step === 'found') && (
        <>
          <div className="card">
            <p>{definition}</p>
            <p>
              <strong>It hides</strong> {hides}.
            </p>
          </div>
          <button ref={nextRef} type="button" className="primary" onClick={() => setStep('found')}>
            Find a rune to answer it
          </button>
        </>
      )}

      {step === 'armed' && (
        <>
          <div className="card with-rune">
            <RuneObject id={rune.id} />
            <div>
              <strong>{rune.instruction}</strong>
              <p className="small">“{rune.example}”</p>
            </div>
          </div>
          <button
            ref={nextRef}
            type="button"
            className="primary"
            disabled={leaving.length > 0}
            onClick={applyRune}
          >
            Use it on {ghostInSentence(ghost)}
          </button>
        </>
      )}

      {freed && (
        <>
          <p>{runeReplies[ghost][rune.id]}</p>
          <div className="card">
            <p className="whisper">
              Amon: <StreamedText text={`“${answer}”`} onDone={noop} />
            </p>
          </div>
          <button ref={nextRef} type="button" className="primary" onClick={onDone}>
            Next
          </button>
        </>
      )}

      {step === 'found' && (
        <RuneOverlay
          id={rune.id}
          onTake={() => {
            game.collect(rune.id)
            setStep('armed')
          }}
        />
      )}
      {leaving.length > 0 && <GhostExit ghosts={leaving} onDone={free} />}
    </main>
  )
}
