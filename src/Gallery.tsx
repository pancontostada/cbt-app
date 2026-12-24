import { Ghost } from './Ghost'
import { RuneObject } from './RuneObject'
import { choiceById, type GhostId } from './encounters'
import { runeAgainst, runeById } from './runes'

const drawn: GhostId[] = ['mind-reading', 'all-or-nothing', 'catastrophizing']

// Outlines for the six ghosts still to come. Their names stay secret until they're met.
const shadows = [
  'M55 12a38 38 0 0 1 32 58q18-2 20 14 0 14-14 14-10 14-25 4-14 10-28 0-26 6-28-20A38 38 0 0 1 55 12Z',
  'M60 8 98 40v52q-8 14-16 4-8 14-16 2-6 12-13 0-8 12-16-2-8 10-15-4V40Z',
  'M62 6q36 34 34 62 0 40-36 42-36-2-36-40 0-18 14-32 2 12 10 14 4-28 14-46Z',
  'M12 18h96q2 18-32 42v34q-4 14-12 4-6 12-14 0-6 6-8-4V60Q10 38 12 18Z',
  'M60 8q34 0 34 38 0 28-22 38l4 26q-8 6-16-2-8 8-16 2l4-26Q26 74 26 46 26 8 60 8Z',
  'M36 8h48v26h16v12H88q8 28 8 54-8 14-16 4-6 12-14 0-6 12-14 0-8 12-14-2-8 8-14-4 0-28 8-52H20V34h16Z',
]

export function Gallery({ met }: { met: GhostId[] }) {
  return (
    <>
      <p>
        {met.length} of {drawn.length + shadows.length} ghosts met
      </p>
      <ul className="gallery">
        {drawn.map((id) => {
          const known = met.includes(id)
          const { ghostName, name, definition, hides } = choiceById(id)
          return (
            <li key={id} className={known ? 'known' : 'unknown'}>
              <Ghost id={id} />
              {known ? (
                <span>
                  <strong>{name}</strong>
                  <em>{ghostName}</em>
                  <span>{definition}</span>
                  <span>
                    <strong>Hides</strong> {hides}.
                  </span>
                  <span className="weak-to">
                    <RuneObject id={runeAgainst[id]} />
                    <span>Answered by the {runeById(runeAgainst[id]).name.replace(/^The /, '')}</span>
                  </span>
                </span>
              ) : (
                <strong>Not met yet</strong>
              )}
            </li>
          )
        })}
        {shadows.map((shape) => (
          <li key={shape} className="unknown">
            <svg className="ghost" viewBox="0 0 120 120" aria-hidden="true">
              <path d={shape} />
            </svg>
            <strong>Not met yet</strong>
          </li>
        ))}
      </ul>
    </>
  )
}
