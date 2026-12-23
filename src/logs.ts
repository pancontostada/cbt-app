import type { GhostId, VillagerName } from './encounters.js'
import type { RuneId } from './runes.js'

export type VillagerLog = {
  id: string
  villager: VillagerName
  // Three sentences, ending with the thought to work on.
  entry: [string, string, string]
  sensations: string[]
  emotions: string[]
  rating: number
  ghosts: GhostId[]
  ghostNotes: Record<GhostId, string>
  // The runes that suit this log best. Any rune can still help.
  strongRunes: RuneId[]
  factsFor: string[]
  factsAgainst: string[]
  exampleReframe: string
}

export const logs: VillagerLog[] = [
  {
    id: 'lena-meeting',
    villager: 'Lena',
    entry: [
      "My manager moved our meeting to Friday and didn't say why.",
      "I've been replaying every mistake I made this month.",
      "She's decided I'm not good enough, and by Friday I'll be out of a job.",
    ],
    sensations: ['Tight chest', 'Cold hands'],
    emotions: ['Anxious', 'Ashamed'],
    rating: 85,
    ghosts: ['mind-reading', 'catastrophizing'],
    ghostNotes: {
      'mind-reading': "“She's decided I'm not good enough” is a guess about her manager's mind.",
      catastrophizing: '“By Friday I\'ll be out of a job” jumps from a moved meeting to the worst ending.',
      'all-or-nothing':
        '“Not good enough” sounds harsh, but Lena is guessing at a verdict and an ending more than sorting things into two extremes.',
    },
    strongRunes: ['evidence', 'likelihood'],
    factsFor: ['The meeting moved with no explanation.', 'Lena did make a few mistakes this month.'],
    factsAgainst: ['Her manager moved two other meetings too.', "Lena's last review went well."],
    exampleReframe:
      "I don't know why the meeting moved, and not knowing is uncomfortable. Other meetings moved too, and my last review went well, so a busy week is more likely than losing my job.",
  },
  {
    id: 'jonah-fence',
    villager: 'Jonah',
    entry: [
      'I said I would paint the whole fence this weekend, and I finished half.',
      'The brushes are still sitting in the sink.',
      "Half a fence is the same as no fence, so I've wasted the whole weekend.",
    ],
    sensations: ['Heavy arms', 'Tired eyes'],
    emotions: ['Guilty', 'Frustrated'],
    rating: 70,
    ghosts: ['all-or-nothing'],
    ghostNotes: {
      'all-or-nothing': '“Half is the same as none” leaves no room for anything between done and wasted.',
      'mind-reading': "Jonah isn't guessing at what anyone else thinks.",
      catastrophizing: "Jonah is judging the weekend that just ended, not predicting a disaster to come.",
    },
    strongRunes: ['shades', 'friend'],
    factsFor: ["Half the fence still isn't painted.", 'Jonah planned to finish it.'],
    factsAgainst: ['The painted half looks good.', 'He spent Saturday helping his sister move.'],
    exampleReframe:
      "I didn't finish, and I'm disappointed about that. But half the fence is painted and I helped my sister move, so the weekend wasn't wasted. I can do the rest next week.",
  },
  {
    id: 'ruth-birthday',
    villager: 'Ruth',
    entry: [
      "My daughter didn't call on my birthday.",
      'I kept the phone beside me all evening.',
      "She doesn't care about me anymore, and I'll end up completely alone.",
    ],
    sensations: ['Lump in the throat', 'Hollow stomach'],
    emotions: ['Sad', 'Lonely'],
    rating: 90,
    ghosts: ['mind-reading', 'catastrophizing'],
    ghostNotes: {
      'mind-reading': "“She doesn't care about me” is a guess about what's in her daughter's heart.",
      catastrophizing: '“I\'ll end up completely alone” turns one missed call into a whole future.',
      'all-or-nothing':
        '“Completely alone” is an extreme, so this is a fair thing to notice. But the stronger pull here is the guess, and the future built on top of it.',
    },
    strongRunes: ['evidence', 'friend'],
    factsFor: ["Her daughter didn't call.", 'It was an important day to Ruth.'],
    factsAgainst: ['Her daughter called last Sunday.', 'She started working nights this week.'],
    exampleReframe:
      "It hurt that she didn't call, and it's okay to be sad about it. She called last Sunday and she's just started nights, so one missed call doesn't mean she's stopped caring. I can tell her I missed her.",
  },
]
