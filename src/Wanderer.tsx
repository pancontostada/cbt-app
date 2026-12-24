const ink = '#1d1a2b'
const line = { stroke: ink, strokeWidth: 3.5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

// The player: a wandering samurai. His hat hides half his face, but there's a flower tucked in the brim.
export function Wanderer() {
  return (
    <svg className="wanderer" viewBox="0 0 180 204" aria-hidden="true">
      <ellipse cx="90" cy="195" rx="50" ry="7" fill="#0b1b1d" opacity=".35" />
      <g className="villager-body">
        {/* The scarf's tail, loose in the wind. */}
        <path className="scarf" {...line} fill="#c23b46" d="M112 114q22-6 32 4 9 6 21-1-3 17-18 17-9 0-15-6-9-5-20-2Z" />
        {/* The sheath, worn at the hip behind the sleeve. */}
        <path {...line} fill="#8f2632" d="m108 144 58 25q7 4 5 8-4 4-10 1l-56-25Z" />
        <path stroke="#e6b84f" strokeWidth="4" d="m149 163-4 9" />
        {/* Wide trousers, then the robe. */}
        <path {...line} fill="#39415f" d="M62 148h56l12 43q-20 6-37 1l-3-22-3 22q-17 5-37-1Z" />
        <path stroke={ink} strokeWidth="2.500" strokeLinecap="round" d="m72 162-5 24M108 162l5 24" />
        <path {...line} fill="#273057" d="M62 114q28-13 56 0l5 40q-33 9-66 0Z" />
        <path {...line} strokeWidth="3" fill="#f4ead2" d="m78 112 13 26 12-26Z" />
        <path {...line} strokeWidth="3" fill="none" d="m76 113 26 38M104 113l-13 25" />
        <path {...line} fill="#e6b84f" d="M57 143q33 9 66 0l1 11q-34 9-68 0Z" />
        {/* Sleeves: one arm at rest, one hand on the sword. */}
        <path {...line} fill="#273057" d="M63 114q-17 5-24 33l5 12 18-2 5-22Z" />
        <circle {...line} strokeWidth="3" cx="50" cy="162" r="6" fill="#e2ab7c" />
        <path {...line} fill="#273057" d="M117 114q18 6 22 25l-14 13-14-10Z" />
        <path {...line} strokeWidth="9" d="m84 131 24 12" />
        <path stroke="#f4ead2" strokeWidth="4" strokeLinecap="round" strokeDasharray="3 5" d="m84 131 21 10.500" />
        <path {...line} strokeWidth="3" fill="#e6b84f" d="m111 136 5 2-6 15-5-2Z" />
        <circle {...line} strokeWidth="3" cx="119" cy="148" r="6" fill="#e2ab7c" />
        {/* The face: a soft jaw, in the hat's shadow. */}
        <path {...line} fill="#e2ab7c" d="M63 76h54q3 21-8 32-9 8-19 8t-19-8q-11-11-8-32Z" />
        <path fill="#a86f55" d="M65 78h50q1 7 0 11-25 7-50 0-1-4 0-11Z" />
        <path fill={ink} d="M61 72q-5 14 1 25 5-4 5-14ZM119 72q5 14-1 25-5-4-5-14Z" />
        <g className="eyes">
          <path fill="#fff8ea" d="M70 91q8-7 16 0-1 8-8 8t-8-8ZM110 91q-8-7-16 0 1 8 8 8t8-8Z" />
          <circle cx="79" cy="92" r="5" fill={ink} />
          <circle cx="101" cy="92" r="5" fill={ink} />
          <circle cx="80.500" cy="92" r="1.500" fill="#fff" />
          <circle cx="102.500" cy="92" r="1.500" fill="#fff" />
          <path {...line} strokeWidth="3" fill="none" d="M69 91q8-7 17 0M111 91q-8-7-17 0" />
        </g>
        <path {...line} strokeWidth="2.500" fill="none" d="M85 106h10" />
        {/* The scarf, up to the chin. */}
        <path {...line} fill="#c23b46" d="M65 108q25 14 50 0 6 6 2 14-27 13-54 0-4-8 2-14Z" />
        <path stroke="#8f2632" strokeWidth="2.500" strokeLinecap="round" fill="none" d="M72 119q18 6 34 1" />
        {/* The straw hat, pulled low. */}
        <path {...line} fill="#cfa35c" d="M89 27q7-3 13 3 28 18 57 48 2 4-3 5-66 15-132 0-5-1-3-5 32-34 68-51Z" />
        <path fill="#a97e3f" d="M22 80q68 15 136 0 0 3-3 3-65 14-130 0-3 0-3-3Z" />
        <path stroke="#a97e3f" strokeWidth="2.500" strokeLinecap="round" fill="none" d="M88 34Q62 52 46 74M94 34l-3 47M101 35q22 18 34 39M64 47q28 9 57 0M45 62q46 13 91 0" />
        <g transform="translate(128 70)">
          <g {...line} strokeWidth="2" fill="#fbd3dc">
            <circle cy="-6" r="4.500" />
            <circle cx="6" cy="-1" r="4.500" />
            <circle cx="4" cy="6" r="4.500" />
            <circle cx="-4" cy="6" r="4.500" />
            <circle cx="-6" cy="-1" r="4.500" />
          </g>
          <circle r="3.500" fill="#e6b84f" />
        </g>
      </g>
    </svg>
  )
}
