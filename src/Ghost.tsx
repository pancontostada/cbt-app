import type { AnswerId } from './encounters'

const ink = '#1d1a2b'
const line = { stroke: ink, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

// Fortuna: a hooded wisp who gazes into a crystal ball and "sees" what you think.
function Fortuna() {
  return (
    <>
      <path {...line} fill="#a78bea" d="M60 8C36 8 24 30 23 55c-1 22-12 30-15 43 10 4 17-3 22-2 6 2 8 13 17 13 8 0 9-8 15-8s9 8 17 7c8-2 8-12 14-13 6 0 11 5 19 1-4-12-14-20-15-41C96 29 84 8 60 8Z" />
      <path fill="#7d5fc9" d="M60 12c-19 0-30 15-32 35 9-13 19-18 32-18s23 5 32 18c-2-20-13-35-32-35Z" />
      <path fill="#ffd75e" d="m60 13 3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1Z" />
      <ellipse cx="46" cy="47" rx="7" ry="8" fill="#fff" />
      <ellipse cx="74" cy="47" rx="7" ry="8" fill="#fff" />
      <circle cx="48" cy="50" r="4" fill={ink} />
      <circle cx="72" cy="50" r="4" fill={ink} />
      <path {...line} strokeWidth="3" fill="none" d="M38 37q8-6 15 0M67 37q7-6 15 0M54 61q6 4 12-1" />
      <circle {...line} cx="60" cy="86" r="18" fill="#8fe6df" />
      <path {...line} strokeWidth="3" fill="#fff" d="M48 87q12-13 24 0-12 12-24 0Z" />
      <circle cx="60" cy="87" r="4.5" fill="#e2558f" />
      <path stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" d="M48 78q3-5 7-6" />
      <path {...line} fill="#a78bea" d="M30 72q-6 14 9 19 8 0 5-7-8-3-6-10ZM90 72q6 14-9 19-8 0-5-7 8-3 6-10Z" />
    </>
  )
}

// The Black-and-White Cookie: two halves, two moods, no crumbs in the middle.
function Cookie() {
  return (
    <>
      <path {...line} fill="#d99a55" d="M60 10c-29 0-48 20-48 47 0 20 5 29 2 45 9 5 14-4 21-4s8 12 16 12 9-10 17-10 10 9 17 7c8-2 7-11 13-11 5 0 8 4 12 1-5-14-2-24-2-40 0-6-1-11-3-16-7 2-12-2-12-8-7 1-12-5-9-12-7-7-15-11-24-11Z" />
      <path fill="#fff6e2" d="M60 17c-25 0-41 17-41 40 0 13 7 26 20 31 7 3 14 4 21 4Z" />
      <path fill="#33272f" d="M60 17v75c22 0 41-12 41-35 0-4 0-7-1-10-7 0-12-4-13-10-7-1-11-6-10-12-5-5-11-8-17-8Z" />
      <circle cx="42" cy="50" r="7" fill={ink} />
      <circle cx="44.500" cy="47.500" r="2.500" fill="#fff" />
      <path {...line} strokeWidth="3" fill="none" d="M32 38q8-7 16-2M37 67q9 12 23 7" />
      <path fill="#fff6e2" d="M70 46l19 6c-2 9-17 10-19-6Z" />
      <circle cx="79" cy="52" r="3" fill={ink} />
      <path stroke="#fff6e2" strokeWidth="3.500" strokeLinecap="round" fill="none" d="m69 40 19 6M62 74q10-9 22-3" />
      <circle cx="30" cy="59" r="4" fill="#f5a59b" />
    </>
  )
}

// Kat Astrophe: a storm cloud in the shape of a cat, sure that every drizzle is the end.
function Kat() {
  return (
    <>
      <path {...line} fill="#ffd23f" d="m91 78 19-8-7 14 13-2-23 25 5-15-13 2Z" />
      <path {...line} fill="#4d7298" d="m25 39 1-31 22 17q12-4 24 0L94 8l1 31q17 7 14 22 3 17-15 20-6 12-20 7-12 10-25 1-15 5-22-7Q8 79 11 62 7 46 25 39Z" />
      <path fill="#f08a7c" d="m32 31 1-12 9 9ZM88 31l-1-12-9 9Z" />
      <path fill="#7199bf" d="M21 53q2-9 11-9 7-11 19-6-12 3-14 12-9-3-16 3Z" />
      <circle cx="44" cy="55" r="11" fill="#fff" />
      <circle cx="76" cy="55" r="11" fill="#fff" />
      <circle cx="44" cy="55" r="3.500" fill={ink} />
      <circle cx="76" cy="55" r="3.500" fill={ink} />
      <path {...line} strokeWidth="3" fill="none" d="M31 43l13-5M89 43l-13-5" />
      <ellipse {...line} strokeWidth="3" cx="60" cy="75" rx="8" ry="7" fill="#b63d52" />
      <path fill="#f08a7c" d="m56 63h8l-4 4Z" />
      <path {...line} strokeWidth="2.500" fill="none" d="M27 65l-13-2M28 71l-12 4M93 65l13-2" />
      <path stroke="#8fd3ee" strokeWidth="5" strokeLinecap="round" d="m33 95-3 8M50 100l-3 9M69 99l-3 8" />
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

export function Ghost({ id }: { id: AnswerId }) {
  const Art = art[id]
  return (
    <svg className={`ghost ghost-${id}`} viewBox="0 0 120 120" aria-hidden="true">
      <Art />
    </svg>
  )
}
