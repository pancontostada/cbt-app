import type { ReactNode } from 'react'
import type { RuneId } from './runes'

const ink = '#1d1a2b'

const stones: Record<RuneId, { color: string; glyph: ReactNode }> = {
  // A pair of scales.
  evidence: {
    color: '#7fc7ba',
    glyph: <path d="M40 22v36M24 58h32M22 30h36M22 30l-7 15h14ZM58 30l-7 15h14Z" />,
  },
  // Three moons, from empty to full.
  shades: {
    color: '#c9bfe6',
    glyph: (
      <>
        <circle cx="40" cy="40" r="17" fill="none" />
        <path fill={ink} d="M40 23a17 17 0 0 1 0 34Z" />
        <path d="M33 26v28M28 30v20" />
      </>
    ),
  },
  // One path that forks three ways.
  likelihood: {
    color: '#f3c462',
    glyph: <path d="M40 60V42M40 42 22 24M40 42V20M40 42l18-18M16 30l6-6 7 2M34 25l6-6 6 6M51 26l7-2 6 6" />,
  },
  // A heart held in an open hand.
  friend: {
    color: '#f2a08f',
    glyph: <path d="M40 45C20 31 32 17 40 27c8-10 20 4 0 18ZM18 47c5 14 39 14 44 0M28 57l-3 6M52 57l3 6" />,
  },
}

export function RuneStone({ id }: { id: RuneId }) {
  const { color, glyph } = stones[id]
  return (
    <svg className="rune" viewBox="0 0 80 80" aria-hidden="true">
      <g stroke={ink} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path fill={color} d="M22 7 55 4 75 25l1 30L57 75 24 76 5 56 4 25Z" />
        <g fill="none">{glyph}</g>
      </g>
    </svg>
  )
}
