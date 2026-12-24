import { RuneObject } from './RuneObject'
import type { Rune, RuneId } from './runes'

type Props = {
  options: Rune[]
  picks: RuneId[]
  disabled: (id: RuneId) => boolean
  onPick: (id: RuneId) => void
}

export function RuneChoice({ options, picks, disabled, onPick }: Props) {
  return (
    <div className="choices">
      {options.map(({ id, name, instruction }) => (
        <button
          key={id}
          type="button"
          className="choice"
          aria-pressed={picks.includes(id)}
          disabled={disabled(id)}
          onClick={() => onPick(id)}
        >
          <RuneObject id={id} />
          <span>
            <strong>{name}</strong>
            <span className="definition">{instruction}</span>
          </span>
        </button>
      ))}
    </div>
  )
}
