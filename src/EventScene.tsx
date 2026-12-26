import { VillageScene } from './VillageScene'
import { Villager } from './Villager'
import { Wind } from './OpeningScenes'
import type { GhostId } from './encounters'

const ink = '#1d1a2b'

// The bare facts of each lesson, acted out before any ghost gets to whisper about them.

// Amon pitches his lantern festival, and the mayor yawns.
function Yawn() {
  return (
    <VillageScene tall haunted={false}>
      <Villager name="Amon" mood="calm" />
      <Villager name="Mayor" mood="calm" yawning />
      <svg className="pitch" viewBox="0 0 120 80" aria-hidden="true">
        <path fill="#fbf3df" stroke={ink} strokeWidth="3" strokeLinejoin="round" d="M14 4h92q10 0 10 10v36q0 10-10 10H46L30 76l2-16H14Q4 60 4 50V14Q4 4 14 4Z" />
        <path fill="none" stroke={ink} strokeWidth="2.500" d="M12 17q48 16 96 0" />
        {[
          { x: 27, y: 22, fill: '#d8434e' },
          { x: 49, y: 26, fill: '#f0b63f' },
          { x: 71, y: 26, fill: '#2f9c95' },
          { x: 93, y: 22, fill: '#d8743c' },
        ].map(({ x, y, fill }) => (
          <g key={x} className="pitch-lantern">
            <ellipse cx={x} cy={y + 11} rx="8" ry="10" fill={fill} stroke={ink} strokeWidth="2.500" />
            <path stroke={ink} strokeWidth="2.500" strokeLinecap="round" d={`M${x - 4} ${y + 1}h8M${x} ${y + 21}v5`} />
          </g>
        ))}
      </svg>
    </VillageScene>
  )
}

// Five streets of ten lamps, so that one dark lamp looks as small as it is.
const lamps = Array.from({ length: 50 }, (_, i) => {
  const row = Math.floor(i / 10)
  return { x: 142 + (i % 10) * 21, y: 104 + row * 33 + Math.sin(i % 10) * 2, out: i === 26 }
})

function Lamps() {
  return (
    <VillageScene tall haunted={false} houses={false}>
      <svg className="scene-back" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((row) => (
          <path key={row} fill={row % 2 ? '#25483f' : '#2c5a4e'} d={`M0 ${104 + row * 33}q200-14 400 0v160H0Z`} />
        ))}
        {lamps.map(({ x, y, out }, i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path stroke={ink} strokeWidth="2.500" strokeLinecap="round" d="M0 4v-16" />
            <circle className={out ? 'lamp-glow lamp-out' : 'lamp-glow'} cy="-17" r="9" fill="#ffc65a" opacity=".28" />
            <circle cy="-17" r="4.500" fill="#33424a" stroke={ink} strokeWidth="1.500" />
            <circle className={out ? 'lamp-out' : undefined} cy="-17" r="3.600" fill="#ffdf7a" />
            {out && (
              <path className="smoke" fill="none" stroke="#dcebea" strokeWidth="2" strokeLinecap="round" d="M0-23q-5-5 0-10t0-10" />
            )}
          </g>
        ))}
      </svg>
      <div className="bystander">
        <Villager name="Amon" mood="hopeful" />
      </div>
      <Wind />
    </VillageScene>
  )
}

const drops = [
  [205, 0.8], [120, 2], [290, 2.7], [160, 3.3], [325, 3.7], [85, 4.1], [245, 4.4], [185, 4.8], [310, 5], [140, 5.2], [268, 5.500], [100, 5.700],
]

// The festival is strung up and ready, and the first few drops come down.
function Rain() {
  return (
    <VillageScene tall haunted={false}>
      <svg className="festival" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path fill="none" stroke={ink} strokeWidth="3" d="M0 60q200 90 400 0" />
        {[
          [70, 86, '#d8434e'], [112, 96, '#f0b63f'], [155, 103, '#2f9c95'],
          [245, 103, '#d8743c'], [288, 96, '#f0b63f'], [330, 86, '#d8434e'],
        ].map(([x, y, fill]) => (
          <g key={x} className="pitch-lantern" stroke={ink} strokeWidth="2.500">
            <ellipse cx={x} cy={Number(y) + 13} rx="11" ry="13" fill={String(fill)} />
            <path strokeLinecap="round" d={`M${Number(x) - 5} ${y}h10M${x} ${Number(y) + 26}v6`} />
          </g>
        ))}
        {drops.map(([x, delay], i) => (
          <g key={x} style={{ '--delay': `${delay}s` } as React.CSSProperties}>
            <path className="drop" fill="#8fd3ee" stroke={ink} strokeWidth="1.500" d={`M${x} ${212 + (i % 4) * 9}q8 12 0 17-8-5 0-17Z`} />
            <ellipse className="splash" cx={x} cy={231 + (i % 4) * 9} rx="11" ry="3" fill="none" stroke="#8fd3ee" strokeWidth="2.500" />
          </g>
        ))}
      </svg>
      <Villager name="Amon" mood="hopeful" />
    </VillageScene>
  )
}

const events: Record<GhostId, () => React.ReactNode> = {
  'mind-reading': Yawn,
  'all-or-nothing': Lamps,
  catastrophizing: Rain,
}

export function EventScene({ ghost }: { ghost: GhostId }) {
  const Event = events[ghost]
  return <Event />
}
