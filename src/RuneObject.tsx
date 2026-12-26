import { useId, type ReactNode } from 'react'
import type { RuneId } from './runes'

const ink = '#1d1a2b'
const line = { stroke: ink, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

// A brass balance, tipping toward the heavier facts.
function Measure() {
  return (
    <>
      <path {...line} fill="#a8752c" d="M34 104h52l6 11H28Z" />
      <path {...line} fill="#e3b04b" d="M56 28h8l4 76H52Z" />
      <g className="beam">
        <path {...line} strokeWidth="2.500" fill="none" d="M20 34 8 74M20 34l12 40M100 34 88 74M100 34l12 40" />
        <circle {...line} strokeWidth="3" cx="15" cy="67" r="6" fill="#8fb7b0" />
        <circle {...line} strokeWidth="3" cx="26" cy="68" r="5" fill="#d77f5c" />
        <circle {...line} strokeWidth="3" cx="100" cy="69" r="4" fill="#cfc4e8" />
        <path {...line} fill="#f3cf74" d="M4 74h32q-3 15-16 15T4 74ZM84 74h32q-3 15-16 15T84 74Z" />
        <path {...line} fill="#e3b04b" d="M17 30q21 1 43-7 22 8 43 7v8q-24 0-43-7-19 7-43 7Z" />
      </g>
      <circle {...line} cx="60" cy="24" r="8" fill="#f3cf74" />
    </>
  )
}

// A bronze wristband. Its medallion is engraved with an old friend, in a straw hat like yours.
function Band() {
  const cut = { stroke: '#6e4215', strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round', fill: 'none' } as const
  return (
    <>
      <path {...line} fill="#7d3b2a" d="M20 34q40-22 80 0v16q-40-20-80 0Z" />
      <path {...line} fill="#b5532f" d="M6 46q54 26 108 0l-4 38q-50 26-100 0Z" />
      <path stroke="#f3cf74" strokeWidth="3" strokeDasharray="6 5" strokeLinecap="round" fill="none" d="M12 57q48 21 96 0M14 81q46 20 92 0" />
      <circle {...line} cx="60" cy="68" r="37" fill="#e3b04b" />
      <circle stroke="#f9e2a0" strokeWidth="3" cx="60" cy="68" r="32" fill="#d39a3a" />
      <path {...cut} d="M44 66q-1 25 16 26 17-1 16-26" />
      <path {...cut} fill="#e8bd5e" d="M60 42q18 9 28 22-28 8-56 0 10-13 28-22Z" />
      <path {...cut} strokeWidth="2" d="M59 44 47 63M60 44v21M61 44l12 19" />
      <path {...cut} d="M50 75q3.500-4 7 0M63 75q3.500-4 7 0M52 82q8 8 16 0" />
    </>
  )
}

// A single fish scale, painted like a color swatch: light gray to dark gray.
function GrayScale() {
  const id = useId()
  const scale = 'M22 30Q34 34 42 22q8-12 18-14 10 2 18 14 8 12 20 8 16 26 8 50-10 30-46 33-36-3-46-33-8-24 8-50Z'
  return (
    <>
      <linearGradient id={id} x1="0" x2="1">
        <stop offset=".04" stopColor="#f2f2f2" />
        <stop offset=".96" stopColor="#2b2b2b" />
      </linearGradient>
      <path {...line} fill={`url(#${id})`} d={scale} />
      <path
        stroke={ink}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity=".3"
        d="M42 36q18 22 36 0M32 46q28 36 56 0M24 58q36 46 72 0"
      />
    </>
  )
}

// Balls bounce through the pins and pile up in the middle: a bell curve you can watch.
const piles = [1, 3, 5, 3, 1]

function Pachinko() {
  return (
    <>
      <path {...line} fill="#c62f42" d="M18 114V38Q20 6 60 6t42 32v76Z" />
      <path {...line} strokeWidth="3" fill="#ffd23f" d="m60 9 4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1Z" />
      <path {...line} strokeWidth="3" fill="#22325c" d="M27 36h66v70H27Z" />
      <g fill="#ffd23f">
        {[0, 1, 2, 3].map((row) =>
          Array.from({ length: row + 2 }, (_, i) => (
            <circle key={`${row}-${i}`} cx={60 + (i - (row + 1) / 2) * 11} cy={45 + row * 8} r="1.900" />
          )),
        )}
      </g>
      <path stroke="#f3cf74" strokeWidth="2" d="M40 80v25M53.500 74v31M66.500 74v31M80 80v25" />
      <g fill="#e9edf5" stroke={ink} strokeWidth="1">
        {piles.flatMap((height, column) =>
          Array.from({ length: height }, (_, i) => (
            <circle key={`${column}-${i}`} cx={60 + (column - 2) * 13.2} cy={102 - i * 6} r="3.200" />
          )),
        )}
        <circle className="pachinko-ball" cx="60" cy="39" r="3.200" />
      </g>
      <path {...line} strokeWidth="3" fill="#f3cf74" d="M102 62h8v12h-8" />
      <circle {...line} strokeWidth="3" cx="112" cy="60" r="5" fill="#ffd23f" />
    </>
  )
}

const objects: Record<RuneId, () => ReactNode> = {
  evidence: Measure,
  friend: Band,
  shades: GrayScale,
  likelihood: Pachinko,
}

export function RuneObject({ id }: { id: RuneId }) {
  const Art = objects[id]
  return (
    <svg className={`rune rune-${id}`} viewBox="0 0 120 120" aria-hidden="true">
      <Art />
    </svg>
  )
}
