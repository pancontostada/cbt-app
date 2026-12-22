import { useEffect, useMemo, useState } from 'react'
import { prefersReducedMotion } from './motion'

const LETTER_MS = 48
const PAUSE_MS = 300

// Works out when each letter appears, with a beat after punctuation.
function schedule(text: string) {
  let at = 0
  const words = text.split(' ').map((word) => {
    const letters = [...word].map((letter) => {
      const delay = at
      at += /[.,!?]/.test(letter) ? PAUSE_MS : LETTER_MS
      return { letter, delay }
    })
    at += LETTER_MS
    return letters
  })
  return { words, duration: at }
}

export function StreamedText({ text, onDone }: { text: string; onDone: () => void }) {
  const { words, duration } = useMemo(() => schedule(text), [text])
  const [finished, setFinished] = useState(prefersReducedMotion)

  useEffect(() => {
    if (finished) {
      onDone()
      return
    }
    const timer = setTimeout(() => setFinished(true), duration)
    return () => clearTimeout(timer)
  }, [finished, duration, onDone])

  return (
    <span className={finished ? 'stream finished' : 'stream'} onClick={() => setFinished(true)}>
      {/* Screen readers get the whole sentence at once, not letter by letter. */}
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {words.map((letters, w) => (
          <span key={w}>
            <span className="word">
              {letters.map(({ letter, delay }, l) => (
                <span key={l} className="letter" style={{ animationDelay: `${delay}ms` }}>
                  {letter}
                </span>
              ))}
            </span>{' '}
          </span>
        ))}
      </span>
    </span>
  )
}
