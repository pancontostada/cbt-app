import { useEffect, useState } from 'react'
import { Ghost } from './Ghost'
import { VillageScene } from './VillageScene'
import { Villager } from './Villager'
import { Wanderer } from './Wanderer'
import { prefersReducedMotion } from './motion'

// These match the wind and shadow animations in index.css.
const SCARE_MS = 4200

export function Wind() {
  return (
    <svg className="wind" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g fill="none" stroke="#dcebea" strokeWidth="4" strokeLinecap="round">
        <path pathLength="100" d="M-20 90q90-34 180 0t150-10q34-18 16-36-20-12-24 8" />
        <path pathLength="100" d="M-20 140q120 30 220 0t230-6" />
        <path pathLength="100" d="M-20 186q80-26 170-6t130 0q40-10 28-32-16-14-24 4" />
        <path pathLength="100" d="M-20 62q140 26 250-4t200 8" />
      </g>
    </svg>
  )
}

// Amon with three dark shapes hanging over him. They stay hard to make out until the samurai looks.
function HauntedAmon({ mood, ghosts }: { mood: 'calm' | 'haunted'; ghosts: 'arriving' | 'lurking' | 'revealed' }) {
  return (
    <div className="haunted-amon">
      <div className={`shapes shapes-${ghosts}`}>
        <Ghost id="mind-reading" />
        <Ghost id="all-or-nothing" />
        <Ghost id="catastrophizing" />
      </div>
      <Villager name="Amon" mood={mood} />
    </div>
  )
}

// A calm night, then the wind, then three shapes behind him, then the fright.
export function WindScene() {
  const [scared, setScared] = useState(prefersReducedMotion)
  useEffect(() => {
    const timer = setTimeout(() => setScared(true), SCARE_MS)
    return () => clearTimeout(timer)
  }, [])
  return (
    <VillageScene tall haunted={scared}>
      <HauntedAmon mood={scared ? 'haunted' : 'calm'} ghosts="arriving" />
      <Wind />
    </VillageScene>
  )
}

export function WhisperScene() {
  return (
    <VillageScene tall haunted>
      <HauntedAmon mood="haunted" ghosts="lurking" />
    </VillageScene>
  )
}

export function OutsideScene() {
  return (
    <VillageScene tall haunted>
      <div className="walks-in">
        <Wanderer />
      </div>
      <HauntedAmon mood="haunted" ghosts="revealed" />
    </VillageScene>
  )
}

const farHouses = [
  { x: 132, w: 20, h: 22 },
  { x: 158, w: 16, h: 33 },
  { x: 180, w: 22, h: 24 },
  { x: 208, w: 15, h: 38 },
  { x: 228, w: 22, h: 26 },
  { x: 255, w: 17, h: 20 },
]

// The road to Wicksend, over the samurai's shoulder.
export function RoadScene() {
  return (
    <div className="scene scene-tall">
      <svg className="scene-back" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <rect y="-140" width="400" height="400" fill="#1c3340" />
        <circle cx="275" cy="42" r="24" fill="#c5dbe0" />
        <g fill="#c5dbe0">
          <circle cx="90" cy="40" r="1.500" />
          <circle cx="140" cy="22" r="1.200" />
          <circle cx="205" cy="38" r="1.500" />
          <circle cx="325" cy="76" r="1.300" />
          <circle cx="110" cy="78" r="1.200" />
        </g>
        <path fill="#16282f" d="M0 132q60-52 120-22 70-48 150-8 60-30 130 14v144H0Z" />
        {farHouses.map(({ x, w, h }) => (
          <g key={x}>
            <path fill="#0c171b" d={`M${x} 136v-${h}h${w}v${h}ZM${x - 4} ${137 - h}l${w / 2 + 4}-14 ${w / 2 + 4} 14Z`} />
            <rect className="far-window" x={x + w / 2 - 2.500} y={142 - h} width="5" height="7" rx="2" fill="#6fb7e8" />
          </g>
        ))}
        <path fill="#2c5a4e" d="M0 140q200-16 400 0v120H0Z" />
        <path fill="#234a41" d="M0 176q90-22 170 0t230-6v90H0Z" />
        {/* The road narrows as it winds toward the village. */}
        <path fill="#8c7a5b" d="M192 134q-26 14 4 26 40 14-6 36-52 24-78 64h190q-14-34 8-62 26-32-44-46-46-10-60-18Z" />
        <path fill="none" stroke="#a8956f" strokeWidth="3" strokeLinecap="round" d="M196 140q-6 10 14 18M232 172q18 12-4 26M176 222q-18 14-28 30" />
        <g fill="#12241f">
          <path d="M52 214q-4-40 14-66 18 26 14 66ZM86 196q-3-28 10-46 12 18 10 46Z" />
          <path d="M326 208q-4-42 14-70 18 28 14 70ZM302 186q-3-24 8-40 11 16 8 40Z" />
        </g>
        <g className="fog" fill="#b9d8d6" opacity=".25">
          <ellipse cx="180" cy="136" rx="110" ry="9" />
          <ellipse cx="270" cy="128" rx="80" ry="7" />
        </g>
      </svg>
      <div className="scene-cast">
        <Wanderer pose="away" />
      </div>
    </div>
  )
}
