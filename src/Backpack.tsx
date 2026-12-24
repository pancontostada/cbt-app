import { RuneObject } from './RuneObject'
import { runeById, type RuneId } from './runes'

export function Backpack({ held }: { held: RuneId[] }) {
  if (held.length === 0) return <p>Your backpack is empty. You'll find runes along the way.</p>
  return (
    <ul className="backpack">
      {held.map((id) => {
        const { name, instruction, example } = runeById(id)
        return (
          <li key={id}>
            <RuneObject id={id} />
            <span>
              <strong>{name}</strong>
              <span>{instruction}</span>
              <em>“{example}”</em>
            </span>
          </li>
        )
      })}
    </ul>
  )
}
