import type { ReactNode } from 'react'
import type { AnswerId } from './encounters'
import { prefersReducedMotion } from './motion'

const ink = '#1d1a2b'
const line = { stroke: ink, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

// Smug while it haunts, spooked for a moment when the right rune lands, then fast asleep.
export type GhostMood = 'smug' | 'spooked' | 'peaceful'

type Faces = Record<GhostMood, ReactNode>

const fortunaFaces: Faces = {
  smug: (
    <>
      <path fill="#fff" d="M37 44q9 0 17 5 0 8-8 8-9-1-9-13ZM83 44q-9 0-17 5 0 8 8 8 9-1 9-13Z" />
      <circle cx="47" cy="51" r="3.500" fill={ink} />
      <circle cx="73" cy="51" r="3.500" fill={ink} />
      <path {...line} strokeWidth="3.500" fill="none" d="m35 40 20 8M85 40l-20 8" />
      <path {...line} strokeWidth="3" fill="none" d="M51 62q10 6 19-4l3-1" />
    </>
  ),
  spooked: (
    <>
      <ellipse {...line} strokeWidth="2.500" cx="46" cy="46" rx="9" ry="11" fill="#fff" />
      <ellipse {...line} strokeWidth="2.500" cx="74" cy="46" rx="9" ry="11" fill="#fff" />
      <circle cx="46" cy="47" r="2.500" fill={ink} />
      <circle cx="74" cy="47" r="2.500" fill={ink} />
      <path {...line} strokeWidth="3" fill="none" d="m36 33 11-5M84 33l-11-5" />
      <ellipse cx="60" cy="63" rx="5" ry="5" fill={ink} />
    </>
  ),
  peaceful: (
    <path {...line} strokeWidth="3.500" fill="none" d="M39 49q7 5 14 0M67 49q7 5 14 0M57 62h6" />
  ),
}

// Fortuna: a hooded wisp whose crystal ball "sees" what you think.
function Fortuna({ mood }: { mood: GhostMood }) {
  return (
    <>
      <path {...line} fill="#a78bea" d="M60 8C36 8 24 30 23 55c-1 22-12 30-15 43 10 4 17-3 22-2 6 2 8 13 17 13 8 0 9-8 15-8s9 8 17 7c8-2 8-12 14-13 6 0 11 5 19 1-4-12-14-20-15-41C96 29 84 8 60 8Z" />
      <path fill="#7d5fc9" d="M60 12c-19 0-30 15-32 35 9-13 19-18 32-18s23 5 32 18c-2-20-13-35-32-35Z" />
      <path fill="#ffd75e" d="m60 13 3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1Z" />
      {fortunaFaces[mood]}
      <circle {...line} cx="60" cy="87" r="18" fill={mood === 'smug' ? '#8fe6df' : '#cfeeee'} />
      {mood === 'peaceful' ? (
        <path {...line} strokeWidth="3" fill="none" d="M49 87q11 8 22 0" />
      ) : (
        <g className="ball-lid">
          <path {...line} strokeWidth="3" fill="#fff" d={mood === 'spooked' ? 'M47 87q13-22 26 0-13 20-26 0Z' : 'M47 88q13-15 26 0-13 13-26 0Z'} />
          <g className="ball-iris">
            <circle cx="60" cy="87.500" r={mood === 'spooked' ? 3 : 5} fill="#e2558f" />
            <circle cx="60" cy="87.500" r="2" fill={ink} />
          </g>
        </g>
      )}
      {mood === 'spooked' && <path {...line} strokeWidth="2.500" fill="none" d="m70 71-5 6 5 3-3 5" />}
      <path stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" d="M47 80q3-6 7-7" />
      <path {...line} fill="#a78bea" d="M30 72q-6 14 9 19 8 0 5-7-8-3-6-10ZM90 72q6 14-9 19-8 0-5-7 8-3 6-10Z" />
    </>
  )
}

const cookieFaces: Faces = {
  smug: (
    <>
      <path fill={ink} d="M33 47q11-2 18 5-2 9-10 8-8-2-8-13Z" />
      <circle cx="43" cy="53" r="2" fill="#fff6e2" />
      <path fill="#fff6e2" d="M88 47q-11-2-18 5 2 9 10 8 8-2 8-13Z" />
      <circle cx="78" cy="54" r="2.500" fill={ink} />
      <path {...line} fill="none" d="m30 41 20 6" />
      <path stroke="#fff6e2" strokeWidth="4" strokeLinecap="round" d="m91 41-20 6" />
    </>
  ),
  spooked: (
    <>
      <circle {...line} strokeWidth="3" cx="42" cy="49" r="10" fill="#fff" />
      <circle cx="42" cy="50" r="2.500" fill={ink} />
      <circle cx="79" cy="49" r="10" fill="#fff6e2" />
      <circle cx="79" cy="50" r="2.500" fill={ink} />
      <path {...line} strokeWidth="3" fill="none" d="m30 37 11-6" />
      <path stroke="#fff6e2" strokeWidth="3" strokeLinecap="round" d="m90 37-11-6" />
      {/* A crack, right down the middle. */}
      <path {...line} strokeWidth="3" fill="none" d="m60 12-6 10 9 7-6 10" />
    </>
  ),
  peaceful: (
    <>
      <path {...line} fill="none" d="M34 51q8 5 16 0" />
      <path stroke="#fff6e2" strokeWidth="4" strokeLinecap="round" fill="none" d="M70 51q8 5 16 0" />
    </>
  ),
}

// The Cookie's mouth does the worm: a hump rolls along it from one end to the other, twice, then it rests.
const FRAMES = 60
const HUMP = 30

function worm(frame: number, from: number, to: number) {
  const time = frame / FRAMES
  // Each hump starts beyond the left end and leaves past the right end.
  const humps = [time / 0.5, (time - 0.25) / 0.5].map((trip) => 35 - HUMP + trip * (50 + HUMP * 2))
  let d = ''
  for (let x = from; x <= to; x++) {
    let y = 74 + Math.sin(((x - 35) / 50) * Math.PI) * 2
    for (const middle of humps) {
      const u = (x - middle) / HUMP
      // Up in the middle and a dip on both sides, fading smoothly to flat.
      if (Math.abs(u) < 1) y -= 10 * Math.cos(u * Math.PI * 1.5) * Math.cos((u * Math.PI) / 2) ** 2
    }
    d += `${d ? 'L' : 'M'}${x} ${y.toFixed(1)}`
  }
  return d
}

// Each half of the mouth is drawn in the other half's color.
const halves = [
  { color: ink, from: 35, to: 60 },
  { color: '#fff6e2', from: 60, to: 85 },
].map(({ color, from, to }) => ({
  color,
  still: worm(0, from, to),
  frames: Array.from({ length: FRAMES + 1 }, (_, frame) => worm(frame, from, to)).join(';'),
}))

function WormMouth() {
  return halves.map(({ color, still, frames }) => (
    <path key={color} stroke={color} strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" fill="none" d={still}>
      {!prefersReducedMotion() && (
        <animate attributeName="d" values={frames} dur="3.6s" repeatCount="indefinite" />
      )}
    </path>
  ))
}

// The Black-and-White Cookie: two halves, and no crumbs in the middle.
function Cookie({ mood }: { mood: GhostMood }) {
  const mouth = {
    smug: null,
    spooked: ['M42 80q5-13 18-12', 'M60 68q13-1 18 12'],
    peaceful: ['M55 73h5', 'M60 73h5'],
  }[mood]
  return (
    <>
      <path {...line} fill="#d99a55" d="M60 10c-29 0-48 20-48 47 0 20 5 29 2 45 9 5 14-4 21-4s8 12 16 12 9-10 17-10 10 9 17 7c8-2 7-11 13-11 5 0 8 4 12 1-5-14-2-24-2-40 0-6-1-11-3-16-7 2-12-2-12-8-7 1-12-5-9-12-7-7-15-11-24-11Z" />
      <path fill="#fff6e2" d="M60 17c-25 0-41 17-41 40 0 13 7 26 20 31 7 3 14 4 21 4Z" />
      <path fill="#33272f" d="M60 17v75c22 0 41-12 41-35 0-4 0-7-1-10-7 0-12-4-13-10-7-1-11-6-10-12-5-5-11-8-17-8Z" />
      {cookieFaces[mood]}
      {mouth ? (
        <>
          <path {...line} fill="none" d={mouth[0]} />
          <path stroke="#fff6e2" strokeWidth="4" strokeLinecap="round" fill="none" d={mouth[1]} />
        </>
      ) : (
        <WormMouth />
      )}
    </>
  )
}

const katFaces: Faces = {
  // A lucky cat's closed eyes and small shut mouth, with the slant and brows of something worse.
  smug: (
    <>
      <path {...line} fill="none" d="M34 35q9-3 16 7M82 35q-9-3-16 7" />
      <path {...line} strokeWidth="3.500" fill="none" d="m35 26 14 7M81 26l-14 7" />
      <path {...line} strokeWidth="3" fill="none" d="M46 48q6 6 12 0 6 6 14-3" />
    </>
  ),
  spooked: (
    <>
      <circle {...line} strokeWidth="2.500" cx="44" cy="36" r="8.500" fill="#fff" />
      <circle {...line} strokeWidth="2.500" cx="72" cy="36" r="8.500" fill="#fff" />
      <circle cx="44" cy="37" r="2" fill={ink} />
      <circle cx="72" cy="37" r="2" fill={ink} />
      <path {...line} strokeWidth="3" fill="none" d="m47 53 4-4 4 4 4-4 4 4 4-4 3 4" />
    </>
  ),
  peaceful: (
    <path {...line} strokeWidth="3.500" fill="none" d="M37 36q7 5 14 0M65 36q7 5 14 0M55 50h6" />
  ),
}

const raindrops = [22, 36, 50, 64, 78, 92, 29, 57, 85]

// Catastrophizing Catahualpa: a plump lucky-cat statue gone bad, beckoning disaster from the top of a raincloud.
function Kat({ mood }: { mood: GhostMood }) {
  const calm = mood === 'peaceful'
  return (
    <>
      {!calm && (
        <>
          <g stroke="#6fb7e8" strokeWidth="3" strokeLinecap="round">
            {raindrops.map((x, i) => (
              <path key={x} className="rain" style={{ animationDelay: `${-0.37 * i}s` }} d={`M${x} 100l-2 7`} />
            ))}
          </g>
          <g fill="#ffd23f" stroke={ink} strokeWidth="3" strokeLinejoin="round">
            <path className="bolt" d="m36 96 12-1-6 11 8-1-17 21 4-14-8 1Z" />
            <path className="bolt" d="m78 96 12-1-6 11 8-1-17 21 4-14-8 1Z" />
          </g>
        </>
      )}
      {/* A round body, then the paw that calls the storm in. */}
      <path {...line} fill="#f3eadc" d="M28 90Q14 58 36 50h44q22 8 8 40Z" />
      <g className="paw">
        <path {...line} fill="#f3eadc" d="M80 66q9-6 8-22-7-5-7-14 1-11 13-11t13 11q0 9-5 14 3 26-16 38Z" />
        <path {...line} strokeWidth="2.500" fill="none" d="M90 20v7M98 20v7" />
      </g>
      <path {...line} fill="#f3eadc" d="m26 26-1-21 19 9q14-3 28 0l19-9-1 21q7 15-3 25-10 9-29 9t-29-9q-10-10-3-25Z" />
      <path fill="#c62f42" d="m30 19-1-9 10 5ZM86 19l1-9-10 5Z" />
      <path fill="#c62f42" d="M54 43h8l-4 4Z" />
      {katFaces[mood]}
      <path stroke={ink} strokeWidth="2" strokeLinecap="round" d="m28 44-11-3M28 49l-10 2M87 49l7 2" />
      <path {...line} strokeWidth="3" fill="#c62f42" d="M36 57q22 9 44 0v7q-22 9-44 0Z" />
      {/* The gold coin, held against its belly. */}
      <ellipse {...line} strokeWidth="3" cx="57" cy="78" rx="11" ry="13" fill="#ffd23f" />
      <path fill={ink} d="m60 67-9 12h5l-1 9 9-12h-5Z" />
      <path {...line} strokeWidth="3.500" fill="#f3eadc" d="M27 72q4-9 13-3 8 5 7 10-3 6-11 3-10-3-9-10Z" />
      <path {...line} fill={calm ? '#b9c6d6' : '#39405f'} d="M20 102Q6 101 8 90q2-7 12-6 6-5 14 0 8-4 14 1 8-3 16 0 8-5 16 0 8-4 15 1 8-3 12 2 4 2 3 5 5 2 4 5-2 8-13 6-6 6-15 2-9 7-18 1-10 7-18 1-10 7-30-5Z" />
      <path fill={calm ? '#dfe6ee' : '#5f698f'} d="M15 92q1-6 10-4 5-3 11 0-8 0-9 5-8-1-12-1ZM72 91q6-5 13-1-6 0-8 3Z" />
    </>
  )
}

// Not a ghost: an ordinary lantern, so this choice keeps still.
function Lantern() {
  return (
    <>
      <path {...line} fill="none" d="M44 27q0-17 16-17t16 17" />
      <path {...line} fill="#d9683c" d="M36 38q3-12 24-12t24 12ZM35 94h50l5 13H30Z" />
      <path {...line} fill="#fff0b8" d="M39 38h42l5 56H34Z" />
      <path fill="#f6a72c" d="M60 51q17 18 11 29-4 8-11 8t-11-8q-5-11 11-29Z" />
      <path fill="#fff6d6" d="M60 68q8 9 4 14-4 4-8 0-4-5 4-14Z" />
    </>
  )
}

const art = {
  'mind-reading': Fortuna,
  'all-or-nothing': Cookie,
  catastrophizing: Kat,
  'no-ghost': Lantern,
}

export function Ghost({ id, mood = 'smug' }: { id: AnswerId; mood?: GhostMood }) {
  const Art = art[id]
  return (
    <svg className={`ghost ghost-${id} ghost-${mood}`} viewBox="0 0 120 120" aria-hidden="true">
      {/* The outer layer hovers in each ghost's own way. This one shakes when it takes a hit. */}
      <g className="ghost-hit">
        <Art mood={mood} />
      </g>
      {mood === 'peaceful' && (
        <g className="snore" stroke="#cfe6ea" strokeWidth="3.500" strokeLinejoin="round" strokeLinecap="round" fill="none">
          <path d="M100 18h8l-8 9h8" />
          <path d="M108 4h10l-10 11h10" />
        </g>
      )}
    </svg>
  )
}
