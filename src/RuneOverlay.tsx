import { useEffect, useRef } from 'react'
import { RuneObject } from './RuneObject'
import { StreamedText } from './StreamedText'
import { flyInto } from './flyInto'
import { runeById, type RuneId } from './runes'

const noop = () => {}

// A new rune gets the whole screen, and its story arrives letter by letter.
export function RuneOverlay({ id, onTake }: { id: RuneId; onTake: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const artRef = useRef<HTMLDivElement>(null)
  const { name, origin, instruction } = runeById(id)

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
      <p className="found">A rune from your travels</p>
      <div ref={artRef} className="rune-glow">
        <RuneObject id={id} />
      </div>
      <h2 id="rune-name">{name}</h2>
      <p>
        <StreamedText text={origin} delay={900} onDone={noop} />
      </p>
      <p className="instruction">{instruction}</p>
      <button type="button" className="primary" onClick={take}>
        Keep it in your backpack
      </button>
    </dialog>
  )
}
