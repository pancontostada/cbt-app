import { Wanderer } from './Wanderer'
import { outfits, type OutfitId } from './outfits'

type Props = { xp: number; worn: OutfitId; onWear: (id: OutfitId) => void }

export function Wardrobe({ xp, worn, onWear }: Props) {
  return (
    <section>
      <h3>Outfits</h3>
      <div className="outfits">
        {outfits.map(({ id, name, xp: needed }) => {
          const locked = xp < needed
          return (
            <button
              key={id}
              type="button"
              className={locked ? 'outfit locked' : 'outfit'}
              aria-pressed={worn === id}
              disabled={locked}
              onClick={() => onWear(id)}
            >
              <Wanderer outfit={id} />
              <strong>{locked ? 'Locked' : name}</strong>
              <span>{locked ? `Reach ${needed} XP` : worn === id ? 'Wearing' : 'Wear'}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
