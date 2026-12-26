import { useContext, type ReactNode } from 'react'
import { OutfitContext, outfitById, type Outfit, type OutfitId } from './outfits'

const ink = '#1d1a2b'
const line = { stroke: ink, strokeWidth: 3.5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
const skin = '#e2ab7c'

// 'away' is seen from behind. 'lift' holds one thing overhead, and 'lift-two' has a hand for each.
export type Pose = 'rest' | 'away' | 'lift' | 'lift-two'

const mapleLeaf = 'm0-9 2 5 5-2-1 5 4 2-6 3v5h-2v-5l-6-3 4-2-1-5 5 2Z'

// Each unlocked outfit has its own pattern on the robe.
const patterns: Partial<Record<OutfitId, ReactNode>> = {
  maple: (
    <g fill="#f0b63f">
      <path transform="translate(68 134)" d={mapleLeaf} />
      <path transform="translate(112 126) rotate(25) scale(.8)" d={mapleLeaf} />
      <path transform="translate(76 172) rotate(-20) scale(.8)" d={mapleLeaf} />
      <path transform="translate(110 176) rotate(15)" d={mapleLeaf} />
    </g>
  ),
  moon: (
    <g fill="#5b4a9c">
      <path d="M69 126a8 8 0 1 0 6 13 9 9 0 0 1-6-13Z" />
      <circle cx="112" cy="126" r="2" />
      <circle cx="106" cy="134" r="1.500" />
      <circle cx="74" cy="174" r="2" fill="#fff" />
      <circle cx="111" cy="170" r="1.500" fill="#fff" />
      <circle cx="106" cy="180" r="2" fill="#fff" />
    </g>
  ),
}

// The Band of Friendship. He never takes it off.
function Band({ x, y, turn = 0 }: { x: number; y: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path {...line} strokeWidth="2.500" fill="#b5532f" d="M-8-4H8v8H-8Z" />
      <circle {...line} strokeWidth="2" r="4" fill="#f3cf74" />
    </g>
  )
}

function RaisedArm({ from, to, robe }: { from: number; to: number; robe: string }) {
  const at = (part: number) => `${from + (to - from) * part} ${122 - 92 * part}`
  return (
    <>
      <path {...line} strokeWidth="14" fill="none" d={`M${at(0.5)}L${at(1)}`} />
      <path stroke={skin} strokeWidth="8" d={`M${at(0.5)}L${at(1)}`} />
      <path {...line} strokeWidth="25" fill="none" d={`M${at(0)}L${at(0.68)}`} />
      <path stroke={robe} strokeWidth="18" strokeLinecap="round" d={`M${at(0)}L${at(0.68)}`} />
      <circle {...line} strokeWidth="3" cx={to} cy="28" r="7" fill={skin} />
    </>
  )
}

function Hat({ hat, hatShade, away }: Outfit & { away: boolean }) {
  return (
    <g transform={`translate(0 ${away ? 14 : 9})`}>
      <path {...line} fill={hat} d="M89 27q7-3 13 3 28 18 57 48 2 4-3 5-66 15-132 0-5-1-3-5 32-34 68-51Z" />
      <path fill={hatShade} d="M22 80q68 15 136 0 0 3-3 3-65 14-130 0-3 0-3-3Z" />
      <path stroke={hatShade} strokeWidth="2.500" strokeLinecap="round" fill="none" d="M88 34Q62 52 46 74M94 34l-3 47M101 35q22 18 34 39M64 47q28 9 57 0M45 62q46 13 91 0" />
    </g>
  )
}

// The player: a wandering samurai. His hat is pulled down over his eyes.
export function Wanderer({ pose = 'rest', outfit }: { pose?: Pose; outfit?: OutfitId }) {
  const worn = useContext(OutfitContext)
  const look = outfitById(outfit ?? worn)
  const { robe, trousers, sash, scarf, scarfShade, sheath } = look
  const away = pose === 'away'
  const hands = pose === 'lift' ? [62, 118] : pose === 'lift-two' ? [34, 146] : null

  return (
    <svg className="wanderer" viewBox="0 0 180 204" aria-hidden="true">
      <ellipse cx="90" cy="195" rx="50" ry="7" fill="#0b1b1d" opacity=".35" />
      <g className="villager-body">
        {/* The scarf's tail, loose in the wind. */}
        <path className="scarf" {...line} fill={scarf} d="M112 114q22-6 32 4 9 6 21-1-3 17-18 17-9 0-15-6-9-5-20-2Z" />
        {/* The sheath, worn at the hip behind the sleeve. */}
        <g transform={away ? 'translate(180 0) scale(-1 1)' : undefined}>
          <path {...line} fill={sheath} d="m108 144 58 25q7 4 5 8-4 4-10 1l-56-25Z" />
          <path stroke="#e6b84f" strokeWidth="4" d="m149 163-4 9" />
        </g>
        {/* Wide trousers, then the robe. */}
        <path {...line} fill={trousers} d="M62 148h56l12 43q-20 6-37 1l-3-22-3 22q-17 5-37-1Z" />
        <path stroke={ink} strokeWidth="2.500" strokeLinecap="round" d="m72 162-5 24M108 162l5 24" />
        <path {...line} fill={robe} d="M62 114q28-13 56 0l5 40q-33 9-66 0Z" />
        {!away && (
          <>
            <path {...line} strokeWidth="3" fill="#f4ead2" d="m78 112 13 26 12-26Z" />
            <path {...line} strokeWidth="3" fill="none" d="m76 113 26 38M104 113l-13 25" />
          </>
        )}
        {patterns[look.id]}
        <path {...line} fill={sash} d="M57 143q33 9 66 0l1 11q-34 9-68 0Z" />
        {away && <path {...line} strokeWidth="3" fill={sash} d="m90 152-15-9v18ZM90 152l15-9v18ZM85 147h10v11H85Z" />}
        {!hands && (
          <>
            <path {...line} fill={robe} d="M63 114q-17 5-24 33l5 12 18-2 5-22Z" />
            <circle {...line} strokeWidth="3" cx="50" cy="168" r="6" fill={skin} />
            <Band x={51} y={160} turn={-6} />
          </>
        )}
        {pose === 'rest' && <path {...line} fill={robe} d="M117 114q18 6 22 25l-14 13-14-10Z" />}
        {away && (
          <>
            <path {...line} fill={robe} d="M117 114q17 5 24 33l-5 12-18-2-5-22Z" />
            <circle {...line} strokeWidth="3" cx="130" cy="164" r="6" fill={skin} />
          </>
        )}
        {/* The sword's hilt, with a hand on it unless both are busy. */}
        {!away && (
          <>
            <path {...line} strokeWidth="9" d="m84 131 24 12" />
            <path stroke="#f4ead2" strokeWidth="4" strokeLinecap="round" strokeDasharray="3 5" d="m84 131 21 10.500" />
            <path {...line} strokeWidth="3" fill="#e6b84f" d="m111 136 5 2-6 15-5-2Z" />
          </>
        )}
        {pose === 'rest' && <circle {...line} strokeWidth="3" cx="119" cy="148" r="6" fill={skin} />}
        {hands && (
          <>
            <RaisedArm from={68} to={hands[0]} robe={robe} />
            <RaisedArm from={112} to={hands[1]} robe={robe} />
            <Band x={68 + (hands[0] - 68) * 0.88} y={41} turn={pose === 'lift' ? -4 : -20} />
          </>
        )}
        {!away && (
          <>
            {/* The face: a soft jaw, in the hat's shadow. */}
            <path {...line} fill={skin} d="M63 76h54q3 21-8 32-9 8-19 8t-19-8q-11-11-8-32Z" />
            <path fill="#a86f55" d="M65 80h50q1 12 0 18-25 7-50 0-1-6 0-18Z" />
            <path fill={ink} d="M61 72q-5 14 1 25 5-4 5-14ZM119 72q5 14-1 25-5-4-5-14Z" />
            <path {...line} strokeWidth="2.500" fill="none" d="M85 107h10" />
          </>
        )}
        {away && <path {...line} fill={ink} d="M66 78h48q3 22-4 32-20 8-40 0-7-10-4-32Z" />}
        {/* The scarf, up to the chin. */}
        <path {...line} fill={scarf} d="M65 108q25 14 50 0 6 6 2 14-27 13-54 0-4-8 2-14Z" />
        <path stroke={scarfShade} strokeWidth="2.500" strokeLinecap="round" fill="none" d="M72 119q18 6 34 1" />
        <Hat {...look} away={away} />
        {look.id === 'moon' && !away && (
          <path {...line} strokeWidth="2.500" fill="#f3cf74" d="M84 56a11 11 0 1 0 15 11 12 12 0 0 1-15-11Z" />
        )}
      </g>
    </svg>
  )
}
