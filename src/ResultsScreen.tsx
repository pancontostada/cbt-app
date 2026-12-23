import { useEffect, useRef, type ReactNode } from 'react'
import { Ghost } from './Ghost'
import { Villager } from './Villager'
import { choiceById, judge, type AnswerId, type Encounter } from './encounters'

type Props = {
  title: string
  encounters: Encounter[]
  firstPicks: AnswerId[]
  children: ReactNode
}

export function ResultsScreen({ title, encounters, firstPicks, children }: Props) {
  const topRef = useRef<HTMLHeadingElement>(null)
  const missed = encounters.filter((encounter, i) => judge(encounter, firstPicks[i]) === 'miss')

  useEffect(() => {
    topRef.current?.focus()
    window.scrollTo(0, 0)
  }, [])

  return (
    <main>
      <h1 ref={topRef} tabIndex={-1}>
        {title}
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
                  <strong>{choiceById(encounter.answer).name}</strong>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}

      {children}
    </main>
  )
}
