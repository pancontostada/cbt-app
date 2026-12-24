import { useEffect, useMemo, useState } from 'react'
import { prefersReducedMotion } from './motion'
import { schedule } from './stream'

type Props = { text: string; delay?: number; onDone: () => void }

export function StreamedText({ text, delay: start = 0, onDone }: Props) {
  const { words, duration } = useMemo(() => schedule(text), [text])
  const [finished, setFinished] = useState(prefersReducedMotion)

  useEffect(() => {
    if (finished) {
      onDone()
      return
    }
    const timer = setTimeout(() => setFinished(true), start + duration)
    return () => clearTimeout(timer)
  }, [finished, start, duration, onDone])

  return (
    <span className={finished ? 'stream finished' : 'stream'} onClick={() => setFinished(true)}>
      {/* Screen readers get the whole sentence at once, not letter by letter. */}
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {words.map((letters, w) => (
          <span key={w}>
            <span className="word">
              {letters.map(({ letter, delay }, l) => (
                <span key={l} className="letter" style={{ animationDelay: `${start + delay}ms` }}>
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
