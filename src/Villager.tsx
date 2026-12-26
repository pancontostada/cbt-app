import type { ReactNode } from 'react'
import type { VillagerName } from './encounters'

const ink = '#1d1a2b'
const line = { stroke: ink, strokeWidth: 3.5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

type Look = {
  wax: string
  drip: string
  width: number
  height: number
  // Drawn around the middle of the face, at 0,0.
  face?: ReactNode
  // Drawn around the middle of the chest, at 0,0.
  outfit?: ReactNode
  // Drawn around the raised hand, at 0,0.
  prop?: ReactNode
  // Something standing next to them, and how far they step aside to make room.
  beside?: ReactNode
  shift?: number
}

// Otto's little car, parked nose first with a learner's plate.
function Car() {
  return (
    <>
      <ellipse cx="136" cy="195" rx="46" ry="6" fill="#0b1b1d" opacity=".35" />
      <path {...line} fill="#2b2433" d="M98 172h16v20H98ZM158 172h16v20h-16Z" />
      <path {...line} fill="#d8434e" d="m106 138 9-30q3-8 11-8h20q8 0 11 8l9 30Z" />
      <path {...line} strokeWidth="3" fill="#bfe6ea" d="m113 137 7-23q2-5 7-5h18q5 0 7 5l7 23Z" />
      <path stroke="#fff" strokeWidth="3" strokeLinecap="round" d="m124 131 7-15M132 131l4-8" />
      <path {...line} fill="#d8434e" d="M100 136h72q8 1 8 10v28q0 5-5 5H97q-5 0-5-5v-28q0-9 8-10Z" />
      <circle {...line} strokeWidth="3" cx="105" cy="151" r="7.500" fill="#fff0b8" />
      <circle {...line} strokeWidth="3" cx="167" cy="151" r="7.500" fill="#fff0b8" />
      <path {...line} strokeWidth="3" d="M121 148h30M121 155h30" />
      <path {...line} strokeWidth="3" fill="#c9ced6" d="M90 168h92v9H90Z" />
      <path {...line} strokeWidth="2.500" fill="#fff" d="M127 161h18v16h-18Z" />
      <path stroke="#d8434e" strokeWidth="3" fill="none" d="M133 164.500v9h7" />
    </>
  )
}

const looks: Record<VillagerName, Look> = {
  // The mayor of Wicksend, in her tall hat and chain of office.
  Mayor: {
    wax: '#c9b8d8', drip: '#e8dcf0', width: 80, height: 122,
    face: <><path {...line} fill="#3b2a4d" d="M-29-22v-26q29-9 58 0v26Z" /><path stroke="#e6b84f" strokeWidth="6" d="M-28-27q28-6 56 0" /><path {...line} fill="#3b2a4d" d="M-48-20q48-13 96 0 2 6-4 7-44-11-88 0-6-1-4-7Z" /></>,
    outfit: <><path {...line} fill="#5b3a78" d="M-42-7 0 9l42-16 4 42h-92Z" /><path {...line} strokeWidth="7" fill="none" d="M-28-8Q0 34 28-8" /><path stroke="#f3cf74" strokeWidth="4" strokeDasharray="5 3" fill="none" d="M-28-8Q0 34 28-8" /><circle {...line} strokeWidth="3" cy="19" r="7" fill="#f3cf74" /></>,
  },
  // The lamplighter, with his pole and his patched coat.
  Amon: {
    wax: '#e9d3b0', drip: '#fff3dc', width: 72, height: 110,
    face: <path {...line} fill="#b5532f" d="M-37-19q37-15 74 0l9 8q-46-12-92 0Z" />,
    outfit: <><path {...line} fill="#3d6b52" d="M-37-10 0 6l37-16 3 45h-80Z" /><path {...line} strokeWidth="3" d="M0 6v28" /><path {...line} strokeWidth="2.500" fill="#e2a94a" d="M12 14h14v12H12Z" /><path {...line} fill="#d8743c" d="M-30-12q30 15 60 0l1 8q-31 16-62 0Z" /></>,
    prop: <><path {...line} strokeWidth="5" stroke="#77492f" fill="none" d="M0 46v-112q0-10 13-9" /><path {...line} strokeWidth="2.500" fill="#ffdf7a" d="M7-74h13l3 17H4Z" /></>,
  },
  Mara: {
    wax: '#e88fa2', drip: '#f7bcc6', width: 66, height: 112,
    outfit: <path {...line} fill="#2f9c95" d="M-36-13q36 13 72 0v13q-15 6-28 7l3 24H-6L-8 7q-15 0-28-7Z" />,
    prop: <><rect {...line} x="-9" y="-22" width="18" height="28" rx="4" fill="#38355c" /><path stroke="#9ff0e4" strokeWidth="3" d="M-4-13h8M-4-7h5" /></>,
  },
  Tomas: {
    wax: '#ecc47d', drip: '#fbe3b3', width: 100, height: 90,
    face: <path {...line} fill="#7a4a2d" d="M0 9q-8-6-15 0-5 5-11 2 7 11 18 7 5-1 8-5 3 4 8 5 11 4 18-7-6 3-11-2-7-6-15 0Z" />,
    outfit: <path {...line} fill="#fffaf0" d="M-29-3h58l5 35h-68ZM-10 10h20v11h-20Z" />,
    prop: <><path {...line} fill="#c4773a" d="M-20 1q-3-17 17-19 23-1 23 13 0 11-14 11h-18Q-19 6-20 1Z" /><path {...line} strokeWidth="2.500" d="m-9-13 5 9M2-15l5 9" /></>,
  },
  Ines: {
    wax: '#76c3b2', drip: '#b4e5d8', width: 58, height: 132,
    face: <><path {...line} fill="#e85d4a" d="M-31-28q31-9 62 0v10q-31-9-62 0Z" /><path {...line} fill="#e85d4a" d="m24-26 17-8-2 11 7 7-19-1Z" /></>,
    outfit: <path {...line} fill="#4467a3" d="M-20-4h9v11h22V-4h9v44h-40ZM-7 15H7v10H-7Z" />,
    prop: <path {...line} fill="#c9ced6" d="M-5 8v-22q-11-7-5-19l8 8 7-3 1-10q12 8 0 22v24Z" />,
  },
  Otto: {
    wax: '#ee9a54', drip: '#ffcb94', width: 84, height: 84,
    face: <><path {...line} d="M-42-25h84" /><g {...line} fill="#d5f3f2"><circle cx="-13" cy="-25" r="11" /><circle cx="13" cy="-25" r="11" /></g></>,
    outfit: <path {...line} fill="#7d4b35" d="M-43-8 0 4l43-12 1 35H4V4h-8v23h-40Z" />,
    shift: -32,
    beside: <Car />,
  },
  Priya: {
    wax: '#c176ad', drip: '#e7addb', width: 70, height: 120,
    face: <><path {...line} fill="#38284e" d="M-37-14q3-26 37-27 34 1 37 27-22-3-37-15-15 12-37 15Z" /><path {...line} fill="#38284e" d="M-34-15q-16 9-9 23-10 9-2 20-6 8 2 16 12-5 7-15 8-10 0-20 5-8 5-17Z" /><circle cx="-39" cy="42" r="5" fill="#ffcc4d" /></>,
    outfit: <path {...line} fill="#f6c343" d="M-36-7 0 13 36-7l3 39h-78Z" />,
    prop: <><path {...line} fill="#fffaf0" d="m-15-17 26-6 6 24-26 6Z" /><path stroke="#9b8fae" strokeWidth="3" d="m-7-11 14-3M-5-4l14-3" /></>,
  },
  Jonah: {
    wax: '#a0c66b', drip: '#d2e9a5', width: 74, height: 102,
    face: <path {...line} fill="#fff" d="M-37-27q37-9 74 0v10q-37-9-74 0Z" />,
    outfit: <><path {...line} fill="#ef6c45" d="M-38-9q38 12 76 0l2 28q-40 10-80 0Z" /><path stroke="#fff" strokeWidth="5" d="M-37 6q37 10 75 0" /></>,
    prop: <><path {...line} fill="#64b9df" d="M-8-17H8V9H-8Z" /><path {...line} fill="#fff" d="M-5-25H5v8H-5Z" /></>,
  },
  Lena: {
    wax: '#83abe0', drip: '#bdd6f7', width: 60, height: 124,
    face: <><g {...line} fill="none"><rect x="-26" y="-12" width="22" height="19" rx="3" /><rect x="4" y="-12" width="22" height="19" rx="3" /><path d="M-4-4h8" /></g></>,
    outfit: <><path {...line} fill="#fffaf0" d="M-31-10 0 2l31-12 2 41h-66Z" /><path {...line} fill="#d8434e" d="m-5 1h10L4 8l5 16-9 7-9-7 5-16Z" /></>,
    prop: <><path {...line} fill="#fffaf0" d="M-13-28h20l8 8V7h-28Z" /><path stroke="#9b8fae" strokeWidth="3" d="M-7-17H4M-7-10H9" /><path stroke="#d8434e" strokeWidth="3.500" d="M-7-3H5" /></>,
  },
  Sam: {
    wax: '#b3a5cf', drip: '#dcd2ee', width: 88, height: 98,
    face: <path {...line} fill="#6e4b3a" d="M-43-16q-2-22 16-25 7-9 17-2 13-7 21 2 20-3 29 25-15 2-24-8-13 9-27 1-14 11-32 7Z" />,
    outfit: <><path {...line} fill="#557f63" d="M-46-7q46 14 92 0l1 38h-94Z" /><path stroke="#c8dfb7" strokeWidth="4" fill="none" d="m-44 14 11-7 11 7 11-7 11 7 11-7 11 7 11-7 11 7" /></>,
    prop: <><path {...line} fill="none" d="M0 0q19 9 10 23-10 10-18 2" /><circle {...line} r="9" cy="-7" fill="#d8434e" /><path {...line} strokeWidth="2.500" fill="#ffd75e" d="m0-13 2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z" /></>,
  },
  Kofi: {
    wax: '#e2b53f', drip: '#f8dc86', width: 72, height: 116,
    face: <path {...line} fill="#2e2a3c" d="M-37-15q-2-18 13-22 24-5 48 0 15 4 13 22-9-10-37-10t-37 10Z" />,
    outfit: <><path {...line} fill="#3f4f86" d="M-37-10 0 25l37-35 3 42h-80Z" /><path {...line} fill="#fffaf0" d="M-17-7 0 16 17-7Z" /><path {...line} fill="#ef6c45" d="m0-3-13-7v14L0-3l13 7v-14Z" /></>,
    prop: <><path {...line} fill="none" d="M-7 3v-7H7v7" /><rect {...line} x="-18" y="3" width="36" height="24" rx="4" fill="#955b3a" /><path {...line} d="M-18 13h36" /></>,
  },
  Ruth: {
    wax: '#f0b197', drip: '#ffd9c8', width: 82, height: 88,
    face: <><path {...line} fill="#e8e5ec" d="M-41-12q-3-25 20-28Q0-49 21-40q23 3 20 28-13-1-22-13-19 9-38 0-9 12-22 13Z" /><circle {...line} cx="35" cy="-37" r="12" fill="#e8e5ec" /></>,
    outfit: <><path {...line} fill="#8b4a78" d="M-43-10Q0 7 43-10l5 22L0 32l-48-20Z" /><circle {...line} strokeWidth="2.500" cy="4" r="6" fill="#ffd75e" /></>,
    prop: <path {...line} strokeWidth="6" stroke="#77492f" fill="none" d="M0 14v-44q0-12 11-11 8 2 6 9" />,
  },
}

// Distressed, then hopeful once the ghost has a name, then calm when it's gone.
export type Mood = 'haunted' | 'hopeful' | 'calm'

const brows: Record<Mood, string> = {
  haunted: 'M-24-12q7-2 12-8M24-12q-7-2-12-8',
  hopeful: 'M-21-15q6-5 12-2M21-15q-6-5-12-2',
  calm: 'M-20-14q6-4 11-1M20-14q-6-4-11-1',
}

const mouths: Record<Mood, ReactNode> = {
  haunted: <path {...line} strokeWidth="3" fill="none" d="M-10 16q3-7 7-3 3 3 6 0 4-4 7 3" />,
  hopeful: <ellipse {...line} strokeWidth="3" cy="13" rx="4" ry="3.500" fill="#7a2f3a" />,
  calm: <path {...line} strokeWidth="3" fill="#7a2f3a" d="M-8 10q8 3 16 0-2 9-8 9t-8-9Z" />,
}

export function Villager({ name, mood, yawning }: { name: VillagerName; mood: Mood; yawning?: boolean }) {
  const { wax, drip, width, height, face, outfit, prop, beside, shift = 0 } = looks[name]
  const ground = 190
  const top = ground - height
  const left = 90 - width / 2
  const right = 90 + width / 2
  const faceY = top + 38
  const chestY = faceY + 29
  const handX = right + 17
  const handY = chestY + 10
  const eye = { haunted: 8, hopeful: 7, calm: 6 }[mood]

  return (
    <svg className={`villager villager-${mood}${yawning ? ' villager-yawning' : ''}`} viewBox="0 0 180 204" aria-hidden="true">
      {beside}
      <g transform={`translate(${shift} 0)`}>
        <ellipse cx="90" cy="195" rx={width / 2 + 16} ry="7" fill="#0b1b1d" opacity=".35" />
        <g className="villager-body">
          <g className="flame" style={{ transformOrigin: `90px ${top - 2}px` }}>
            <path className="flame-outer" d={`M90 ${top - 43}q20 21 13 34-4 8-13 8t-13-8q-5-12 13-34Z`} />
            <path className="flame-inner" d={`M90 ${top - 23}q9 10 5 16-5 5-10 0-4-6 5-16Z`} />
          </g>
          <path {...line} d={`M90 ${top - 4}v10`} />
          <path {...line} strokeWidth="13" fill="none" d={`M${left + 5} ${chestY + 2}q-15 8-9 25M${right - 5} ${chestY + 2}q9 14 17 8`} />
          <path stroke={wax} strokeWidth="7" strokeLinecap="round" fill="none" d={`M${left + 5} ${chestY + 2}q-15 8-9 25M${right - 5} ${chestY + 2}q9 14 17 8`} />
          <path {...line} fill={wax} d={`M${left - 4} ${ground}q-3-9 3-18l1-${height - 38}q0-20 20-20h${width - 40}q20 0 20 20l1 ${height - 38}q6 9 3 18Z`} />
          <path fill={drip} d={`M${left + 3} ${top + 22}q0-18 17-18h${width - 40}q17 0 17 18-3 7-7 0-3-6-8-3l-2 9q-4 5-7-1-3-11-10-8H${left + 25}l-2 13q-5 6-9 0l-1-9q-6-7-10-1Z`} />
          <g transform={`translate(90 ${chestY})`}>{outfit}</g>
          <g transform={`translate(90 ${faceY})`}>
            <g className="eyes">
              <ellipse cx="-14" cy="-2" rx="4.500" ry={eye} fill={ink} />
              <ellipse cx="14" cy="-2" rx="4.500" ry={eye} fill={ink} />
              <circle cx="-12.500" cy="-5" r="1.700" fill="#fff" />
              <circle cx="15.500" cy="-5" r="1.700" fill="#fff" />
            </g>
            {mouths[mood]}
            {yawning && (
              <g className="yawn">
                <ellipse {...line} strokeWidth="3" cy="15" rx="9" ry="12" fill="#7a2f3a" />
                <path fill="#ee8f8f" d="M-6 21q6-5 12 0-2 5-6 5t-6-5Z" />
              </g>
            )}
            <path {...line} strokeWidth="3" fill="none" d={brows[mood]} />
            {mood === 'haunted' && (
              <g className="tears" fill="#8fd3ee" stroke={ink} strokeWidth="1.500">
                <path d="M-18 6q5 7 0 10-5-3 0-10Z" />
                <path d="M18 6q5 7 0 10-5-3 0-10Z" />
              </g>
            )}
            {face}
          </g>
          <g transform={`translate(${handX} ${handY})`}>
            {prop}
            <circle {...line} strokeWidth="3" r="6" fill={wax} />
          </g>
        </g>
      </g>
    </svg>
  )
}
