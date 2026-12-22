import { useState } from 'react'
import { EncounterScreen } from './EncounterScreen'
import { ResultsScreen } from './ResultsScreen'
import { encounters, type AnswerId } from './encounters'

export default function App() {
  // The first pick for each finished encounter, in order. Its length is our place in the round.
  const [firstPicks, setFirstPicks] = useState<AnswerId[]>([])
  const current = encounters[firstPicks.length]

  if (!current) {
    return <ResultsScreen firstPicks={firstPicks} onReplay={() => setFirstPicks([])} />
  }

  return (
    <EncounterScreen
      // A new key gives each villager a fresh screen, with no leftover picks.
      key={current.villager}
      encounter={current}
      number={firstPicks.length + 1}
      total={encounters.length}
      onDone={(firstPick) => setFirstPicks([...firstPicks, firstPick])}
    />
  )
}
