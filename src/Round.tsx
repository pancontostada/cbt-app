import { useState } from 'react'
import { EncounterScreen } from './EncounterScreen'
import type { AnswerId, Encounter } from './encounters'

type Props = {
  encounters: Encounter[]
  onDone: (firstPicks: AnswerId[]) => void
}

export function Round({ encounters, onDone }: Props) {
  // The first pick for each finished encounter, in order. Its length is our place in the round.
  const [firstPicks, setFirstPicks] = useState<AnswerId[]>([])
  const current = encounters[firstPicks.length]

  function next(firstPick: AnswerId) {
    const picks = [...firstPicks, firstPick]
    if (picks.length === encounters.length) onDone(picks)
    else setFirstPicks(picks)
  }

  return (
    <EncounterScreen
      // A new key gives each villager a fresh screen, with no leftover picks.
      key={current.villager}
      encounter={current}
      number={firstPicks.length + 1}
      total={encounters.length}
      onDone={next}
    />
  )
}
