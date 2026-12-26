import type { ReactNode } from 'react'

const allHouses = [
  { x: 8, w: 62, h: 74, lean: -3 },
  { x: 92, w: 48, h: 104, lean: 4 },
  { x: 250, w: 56, h: 92, lean: -4 },
  { x: 326, w: 66, h: 68, lean: 3 },
]

// Wicksend at night. Windows glow warm when all is well, and cold blue when it is haunted.
export function VillageScene({
  haunted,
  tall,
  houses = true,
  children,
}: {
  haunted: boolean
  tall?: boolean
  houses?: boolean
  children?: ReactNode
}) {
  const glow = haunted ? '#6fb7e8' : '#ffc65a'
  return (
    <div className={tall ? 'scene scene-tall' : 'scene'}>
      <svg className="scene-back" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <rect y="-140" width="400" height="400" fill={haunted ? '#1c3340' : '#28505a'} />
        <circle cx="205" cy="58" r="30" fill={haunted ? '#c5dbe0' : '#fbe6ac'} />
        <path fill={haunted ? '#16282f' : '#1f4147'} d="M0 170q70-60 150-24 90-62 250 6v108H0Z" />
        {houses && allHouses.map(({ x, w, h, lean }) => (
          <g key={x} transform={`rotate(${lean} ${x + w / 2} 215)`}>
            <rect x={x} y={215 - h} width={w} height={h} fill="#122126" />
            <path fill="#0c171b" d={`M${x - 9} ${217 - h}q${w / 2} -14 ${w / 2 + 12} -44 6 28 ${w / 2 + 6} 44Z`} />
            <rect x={x + w * 0.2} y={228 - h} width="12" height="17" rx="5" fill={glow} />
            <rect x={x + w * 0.58} y={234 - h} width="12" height="17" rx="5" fill={glow} />
          </g>
        ))}
        <path fill="#2c5a4e" d="M0 214q200-22 400 0v46H0Z" />
        {haunted && (
          <g className="fog" fill="#b9d8d6" opacity=".22">
            <ellipse cx="90" cy="212" rx="130" ry="14" />
            <ellipse cx="310" cy="196" rx="140" ry="12" />
          </g>
        )}
      </svg>
      <div className="scene-cast">{children}</div>
    </div>
  )
}
