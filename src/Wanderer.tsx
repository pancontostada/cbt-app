const line = {
  stroke: '#1d1a2b',
  strokeWidth: 3.5,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const

// The player: a wandering samurai whose head is a paper lantern.
export function Wanderer() {
  return (
    <svg className="wanderer" viewBox="0 0 180 204" aria-hidden="true">
      <ellipse cx="90" cy="195" rx="48" ry="7" fill="#0b1b1d" opacity=".35" />
      <g className="villager-body">
        <path {...line} strokeWidth="6" stroke="#77492f" d="M142 196V60" />
        <rect {...line} x="38" y="104" width="34" height="50" rx="10" fill="#a8683c" />
        <path {...line} fill="none" d="M38 122h20" />
        <path {...line} fill="#2f3a66" d="M58 108q32-14 64 0l14 82q-46 10-92 0Z" />
        <path {...line} fill="#fbf3df" d="m76 103 14 26 14-26Z" />
        <path {...line} fill="none" d="m74 104 34 48M106 104l-20 28" />
        <path {...line} fill="#d8434e" d="M52 146q38 9 76 0l2 13q-40 9-80 0ZM68 158l-7 22 12-3 4-17Z" />
        <path {...line} fill="#2f3a66" d="M118 110q19 5 27 29l-10 8q-10-8-19-10Z" />
        <circle {...line} cx="142" cy="143" r="7" fill="#ffdf9a" />
        <path {...line} fill="#ffdf9a" d="M66 58h48q12 22 0 46H66q-12-24 0-46Z" />
        <path fill="none" stroke="#e0a94e" strokeWidth="2.500" d="M62 71h56M60 83h60M63 94h54" />
        <g className="eyes">
          <ellipse cx="79" cy="80" rx="4.500" ry="6.500" fill="#1d1a2b" />
          <ellipse cx="101" cy="80" rx="4.500" ry="6.500" fill="#1d1a2b" />
        </g>
        <path {...line} strokeWidth="3" fill="none" d="M84 93q6 4 12 0" />
        <path {...line} fill="#cfa35c" d="M90 22q28 18 58 42-58 14-116 0 30-24 58-42Z" />
        <path stroke="#9c7437" strokeWidth="2.500" fill="none" d="M90 26 64 66M90 26l26 40M90 26v42" />
      </g>
    </svg>
  )
}
