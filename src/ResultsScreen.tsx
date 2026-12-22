import { useEffect, useRef } from 'react'
import { Ghost } from './Ghost'
import { Villager } from './Villager'
import { choices, encounters, judge, type AnswerId } from './encounters'

type Props = {
  firstPicks: AnswerId[]
  onReplay: () => void
}

function nameOf(id: AnswerId) {
  return choices.find((choice) => choice.id === id)?.name
}

export function ResultsScreen({ firstPicks, onReplay }: Props) {
  const topRef = useRef<HTMLHeadingElement>(null)
  const missed = encounters.filter((encounter, i) => judge(encounter, firstPicks[i]) === 'miss')

  useEffect(() => {
    topRef.current?.focus()
    window.scrollTo(0, 0)
  }, [])

  return (
    <main>
      <h1 ref={topRef} tabIndex={-1}>
        The village is quiet
      </h1>
      <div className="village">
        {encounters.map(({ villager }) => (
          <Villager key={villager} name={villager} mood="calm" />
        ))}
      </div>
      <p>
        You read {encounters.length - missed.length} of {encounters.length} thoughts correctly on
        your first look.
      </p>

      {missed.length > 0 && (
        <>
          <h2>The ones that fooled you at first</h2>
          <ul className="missed">
            {missed.map((encounter) => (
              <li key={encounter.villager}>
                <Ghost id={encounter.answer} />
                <span>
                  {encounter.villager}: “{encounter.thought}”
                  <strong>{nameOf(encounter.answer)}</strong>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}

      <h2>One thing to try</h2>
      <p>
        These ghosts don't only haunt villagers. If one visits you this week, see if you can name it.
        You don't have to tell anyone.
      </p>

      <button type="button" className="primary" onClick={onReplay}>
        Play again
      </button>
    </main>
  )
}
