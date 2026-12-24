import { useId, type ReactNode } from 'react'
import type { RuneId } from './runes'

const ink = '#1d1a2b'
const line = { stroke: ink, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

// A brass balance, tipping toward the heavier facts.
function Balance() {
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

// A framed painting of a friend, looking right back at you.
function Portrait() {
  return (
    <>
      <path {...line} strokeWidth="3" fill="none" d="m42 18 18-13 18 13" />
      <path {...line} fill="#d39a3a" d="M16 18h88v96H16Z" />
      <path stroke="#f7d98b" strokeWidth="3" fill="none" d="M22 24h76v84H22Z" />
      <path {...line} strokeWidth="3" fill="#7cc0b4" d="M29 31h62v70H29Z" />
      <circle cx="75" cy="45" r="8" fill="#ffe9ae" />
      <path fill="#4f9a86" d="M31 82q16-16 30-6 14-12 28-2v25H31Z" />
      <path {...line} strokeWidth="3" fill="#d85f4c" d="M37 99.500q1-17 23-17t23 17Z" />
      <path {...line} strokeWidth="3" fill="#f6c69c" d="M45 58q0-16 15-16t15 16v8q0 17-15 17T45 66Z" />
      <path {...line} strokeWidth="3" fill="#7a4630" d="M43 63q-3-25 17-25t17 25q-7-4-9-12-8 6-18 4-1 6-7 8Z" />
      <path {...line} strokeWidth="2.500" fill="none" d="M50 65q3-4 6 0M64 65q3-4 6 0M54 73q6 6 12 0" />
      <path fill="#f09a86" d="M46 70h5v3h-5ZM69 70h5v3h-5Z" />
      <path {...line} strokeWidth="2" fill="#e2558f" d="M95 100c-9-6-3-13 0-8 4-5 9 2 0 8Z" />
    </>
  )
}

// A single fish scale, running through every gray between white and black.
function GrayScale() {
  const id = useId()
  const scale = 'M22 30Q34 34 42 22q8-12 18-14 10 2 18 14 8 12 20 8 16 26 8 50-10 30-46 33-36-3-46-33-8-24 8-50Z'
  return (
    <>
      <defs>
        <linearGradient id={`${id}ombre`} x1="0" x2="1" y1=".2" y2=".6">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".5" stopColor="#9b9ba8" />
          <stop offset="1" stopColor="#23222c" />
        </linearGradient>
        <linearGradient id={`${id}sheen`} x1="0" x2="1">
          <stop offset="0" stopColor="#bfe9e6" />
          <stop offset=".5" stopColor="#e9c9e8" />
          <stop offset="1" stopColor="#8f86b8" />
        </linearGradient>
        <clipPath id={`${id}edge`}>
          <path d={scale} />
        </clipPath>
      </defs>
      <path fill={`url(#${id}ombre)`} d={scale} />
      {/* Growth rings, as on a real scale. */}
      <g clipPath={`url(#${id}edge)`} fill="none" stroke={`url(#${id}sheen)`} strokeWidth="2.500" opacity=".75">
        <circle cx="60" cy="30" r="13" />
        <circle cx="60" cy="33" r="25" />
        <circle cx="60" cy="36" r="37" />
        <circle cx="60" cy="39" r="49" />
        <circle cx="60" cy="42" r="61" />
      </g>
      <path stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".85" d="M21 50q-3 14 2 27" />
      <path {...line} fill="none" d={scale} />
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
  evidence: Balance,
  friend: Portrait,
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
