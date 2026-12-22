export type GhostId = 'mind-reading' | 'all-or-nothing' | 'catastrophizing'

export type Ghost = {
  id: GhostId
  name: string
  definition: string
}

export type Encounter = {
  villager: string
  situation: string
  thought: string
  answer: GhostId
  // Record<GhostId, string> makes TypeScript insist on feedback for every ghost.
  feedback: Record<GhostId, string>
}

export const ghosts: Ghost[] = [
  {
    id: 'all-or-nothing',
    name: 'All-or-Nothing',
    definition: 'Sees only two extremes, with nothing in between.',
  },
  {
    id: 'mind-reading',
    name: 'Mind Reading',
    definition: 'Claims to know what someone else is thinking.',
  },
  {
    id: 'catastrophizing',
    name: 'Catastrophizing',
    definition: 'Predicts the worst and treats it as certain.',
  },
]

export const maraEncounter: Encounter = {
  villager: 'Mara',
  situation: "Mara texted her friend this morning. It's evening, and there's no reply.",
  thought: "She's obviously sick of me.",
  answer: 'mind-reading',
  feedback: {
    'mind-reading':
      "Mara can see one fact: no reply yet. The part about being sick of her is a guess about what's in her friend's head. Her friend might be busy, tired or upset, and Mara can't tell which from silence.",
    'all-or-nothing':
      "This ghost sorts things into two extremes, like “perfect friend” or “terrible friend”. Mara isn't doing that here. Look at whose thoughts she claims to know.",
    catastrophizing:
      "This ghost predicts a disaster to come, like “I'll end up with no friends”. Mara's thought is about right now. Look at whose thoughts she claims to know.",
  },
}
