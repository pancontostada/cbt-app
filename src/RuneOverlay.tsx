import { useEffect, useRef } from 'react'
import { RuneObject } from './RuneObject'
import { StreamedText } from './StreamedText'
import { flyInto } from './flyInto'
import { runeById, type RuneId } from './runes'
import { streamDuration } from './stream'

const noop = () => {}

// A new rune gets the whole screen, and its explanation arrives letter by letter.
export function RuneOverlay({ id, onTake }: { id: RuneId; onTake: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const artRef = useRef<HTMLDivElement>(null)
  const { name, skill, question, shows } = runeById(id)

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal()
  }, [])

  function take() {
    flyInto(artRef.current?.querySelector('.rune'), 'backpack-icon')
    onTake()
  }

  return (
    <dialog
      ref={ref}
      className="rune-overlay"
      aria-labelledby="rune-name"
      onCancel={(event) => {
        event.preventDefault()
        take()
      }}
    >
      <p className="found">{id === 'friend' ? 'A rune you already carry' : 'You found a rune'}</p>
      <div ref={artRef} className="rune-glow">
        <RuneObject id={id} />
      </div>
      <h2 id="rune-name">{name}</h2>
      <p className="skill">{skill}</p>
      <p className="question">
        <StreamedText text={question} delay={900} onDone={noop} />
      </p>
      <p>
        <StreamedText text={shows} delay={1300 + streamDuration(question)} onDone={noop} />
      </p>
      <button type="button" className="primary" onClick={take}>
        {id === 'friend' ? 'Keep it close' : 'Put it in your backpack'}
      </button>
    </dialog>
  )
}
