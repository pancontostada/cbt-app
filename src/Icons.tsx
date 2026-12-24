const line = { stroke: 'currentColor', strokeWidth: 2, strokeLinejoin: 'round', strokeLinecap: 'round', fill: 'none' } as const

export function HouseIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path {...line} d="M3 11.500 12 4l9 7.500M5.500 10v10h13V10M10 20v-5.500h4V20" />
    </svg>
  )
}

export function GhostIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path {...line} d="M5 20.500V11a7 7 0 0 1 14 0v9.500l-2.500-2-2.250 2L12 18.500l-2.250 2-2.250-2Z" />
      <path fill="currentColor" d="M9.500 9a1.300 1.700 0 1 0 .01 0ZM14.500 9a1.300 1.700 0 1 0 .01 0Z" />
    </svg>
  )
}

export function BackpackIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path {...line} d="M9 6V5a3 3 0 0 1 6 0v1M5 12a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v8.500H5ZM8 20.500V15h8v5.500M8 17.500h8M9.500 10.500h5" />
    </svg>
  )
}
