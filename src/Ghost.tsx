import type { ReactNode } from 'react'
import type { AnswerId } from './encounters'

const ink = '#1d1a2b'
const line = { stroke: ink, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

// Smug while it haunts, spooked once it's named, peaceful when the right rune answers it.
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
    <path {...line} strokeWidth="3.500" fill="none" d="M39 48q7 7 14 0M67 48q7 7 14 0M53 60q7 5 14 0" />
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
      <path {...line} fill="none" d="M34 50q8 8 16 0" />
      <path stroke="#fff6e2" strokeWidth="4" strokeLinecap="round" fill="none" d="M70 50q8 8 16 0" />
    </>
  ),
}

// The Black-and-White Cookie: two halves, and no crumbs in the middle.
function Cookie({ mood }: { mood: GhostMood }) {
  // Each half of the mouth is drawn in the other half's color.
  const mouth = {
    smug: ['M35 72q6-9 12 0t13 0', 'M60 72q6-9 12 0t13-2'],
    spooked: ['M42 80q5-13 18-12', 'M60 68q13-1 18 12'],
    peaceful: ['M46 69q6 6 14 6', 'M60 75q8 0 14-6'],
  }[mood]
  return (
    <>
      <path {...line} fill="#d99a55" d="M60 10c-29 0-48 20-48 47 0 20 5 29 2 45 9 5 14-4 21-4s8 12 16 12 9-10 17-10 10 9 17 7c8-2 7-11 13-11 5 0 8 4 12 1-5-14-2-24-2-40 0-6-1-11-3-16-7 2-12-2-12-8-7 1-12-5-9-12-7-7-15-11-24-11Z" />
      <path fill="#fff6e2" d="M60 17c-25 0-41 17-41 40 0 13 7 26 20 31 7 3 14 4 21 4Z" />
      <path fill="#33272f" d="M60 17v75c22 0 41-12 41-35 0-4 0-7-1-10-7 0-12-4-13-10-7-1-11-6-10-12-5-5-11-8-17-8Z" />
      {cookieFaces[mood]}
      <g className="squiggle">
        <path {...line} fill="none" d={mouth[0]} />
        <path stroke="#fff6e2" strokeWidth="4" strokeLinecap="round" fill="none" d={mouth[1]} />
      </g>
    </>
  )
}

const katFaces: Faces = {
  smug: (
    <>
      <path fill="#ffd23f" stroke={ink} strokeWidth="2.500" strokeLinejoin="round" d="M33 29q13 0 21 11-14 6-21-11ZM83 29q-13 0-21 11 14 6 21-11Z" />
      <path stroke={ink} strokeWidth="3" strokeLinecap="round" d="M44 32v7M72 32v7" />
      <path {...line} strokeWidth="3" fill="#8f1f35" d="M42 47q8 4 16 0 8 4 16 0-3 12-16 12T42 47Z" />
      <path fill="#fff" d="m46 49 5 1-3 6ZM70 49l-5 1 3 6Z" />
    </>
  ),
  spooked: (
    <>
      <circle {...line} strokeWidth="2.500" cx="45" cy="34" r="8.500" fill="#fff" />
      <circle {...line} strokeWidth="2.500" cx="71" cy="34" r="8.500" fill="#fff" />
      <circle cx="45" cy="35" r="2" fill={ink} />
      <circle cx="71" cy="35" r="2" fill={ink} />
      <path {...line} strokeWidth="3" fill="none" d="m47 53 4-4 4 4 4-4 4 4 4-4 3 4" />
    </>
  ),
  peaceful: (
    <path {...line} strokeWidth="3.500" fill="none" d="M38 35q7 6 13 0M65 35q7 6 13 0M50 47q4 5 8 0 4 5 8 0" />
  ),
}

// Kat Astrophe: a lucky cat gone bad, beckoning disaster from the top of a thundercloud.
function Kat({ mood }: { mood: GhostMood }) {
  return (
    <>
      {mood !== 'peaceful' && (
        <g fill="#ffd23f" stroke={ink} strokeWidth="3" strokeLinejoin="round">
          <path className="bolt" d="m30 96 12-1-6 11 8-1-17 21 4-14-8 1Z" />
          <path className="bolt" d="m57 98 12-1-6 11 8-1-17 21 4-14-8 1Z" />
          <path className="bolt" d="m84 96 12-1-6 11 8-1-17 21 4-14-8 1Z" />
        </g>
      )}
      {/* Tail, body, then the paw that calls the storm in. */}
      <path {...line} fill="#4a3a63" d="M34 80Q12 78 15 58q1-9 8-8 6 2 3 9-2 8 10 9Z" />
      <path {...line} fill="#f3eadc" d="M36 84q-6-22 10-34h26q14 12 8 34Z" />
      <g className="paw">
        <path {...line} fill="#f3eadc" d="M78 68q12-8 11-27-8-6-7-15 2-9 11-9 11 1 11 11 0 8-4 13 1 24-17 38Z" />
        <path {...line} strokeWidth="2.500" fill="none" d="M89 19v6M96 19v6" />
      </g>
      <path {...line} fill="#f3eadc" d="m31 28-3-26 19 11q11-3 22 0L88 2l-3 26q5 14-3 22-9 9-24 9t-24-9q-8-8-3-22Z" />
      <path fill="#c62f42" d="m33 20-1-11 9 6ZM83 20l1-11-9 6Z" />
      {/* Smoke-dark markings around the eyes. */}
      <path fill="#4a3a63" d="M32 27q12-5 24 11-3 8-13 7-14-2-11-18ZM84 27q-12-5-24 11 3 8 13 7 14-2 11-18Z" opacity={mood === 'peaceful' ? 0.25 : 1} />
      <path fill="#c62f42" d="M54 42h8l-4 4Z" />
      {katFaces[mood]}
      <path stroke={ink} strokeWidth="2" strokeLinecap="round" d="m30 45-13-3M30 49l-12 3M85 47l8 1" />
      <path {...line} strokeWidth="3" fill="#c62f42" d="M39 58q19 8 38 0v7q-19 8-38 0Z" />
      <ellipse {...line} strokeWidth="3" cx="58" cy="74" rx="8.500" ry="10" fill="#ffd23f" />
      <path fill={ink} d="m60 66-7 9h4l-1 7 7-9h-4Z" />
      {/* The thundercloud. */}
      <path {...line} fill={mood === 'peaceful' ? '#b9c6d6' : '#39405f'} d="M20 102Q6 101 8 89q2-9 12-9 3-9 14-6 6 6 12 7 10-4 18 2 8-8 18-5 6-5 14 0 6 4 5 9 11 1 10 9-2 8-13 7-6 7-15 2-9 8-18 1-10 7-18 1-10 8-27-5Z" />
      <path fill={mood === 'peaceful' ? '#dfe6ee' : '#5f698f'} d="M15 90q1-7 10-6 4-8 11-4-8 1-9 7-8-1-12 3ZM72 87q6-7 13-3-6 0-8 5Z" />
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
    </svg>
  )
}
