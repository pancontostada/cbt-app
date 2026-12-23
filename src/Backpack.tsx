import { RuneStone } from './RuneStone'
import { runeById, type RuneId } from './runes'

export function Backpack({ held }: { held: RuneId[] }) {
  if (held.length === 0) return <p>Your backpack is empty. You'll find runes along the way.</p>
  return (
    <ul className="backpack">
      {held.map((id) => {
        const { name, skill, question } = runeById(id)
        return (
          <li key={id}>
            <RuneStone id={id} />
            <span>
              <strong>{name}</strong>
              <em>{skill}</em>
              <span>{question}</span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}
