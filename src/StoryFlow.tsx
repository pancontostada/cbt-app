import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Ghost } from './Ghost'
import { LessonScreen, type Lesson } from './LessonScreen'
import { ResultsScreen } from './ResultsScreen'
import { Round } from './Round'
import { RuneObject } from './RuneObject'
import { RuneOverlay } from './RuneOverlay'
import { StreamedText } from './StreamedText'
import { VillageScene } from './VillageScene'
import { Villager } from './Villager'
import { Wanderer } from './Wanderer'
import { encounters, type AnswerId } from './encounters'
import type { Game } from './progress'
import type { RuneId } from './runes'

type Scene = {
  title?: string
  haunted: boolean
  cast: ReactNode
  text: string
  // Shown full screen before the scene itself.
  rune?: RuneId
  next?: string
}

// One bad evening for Amon the lamplighter, and the three ghosts that ride along with it.
const lessons: Lesson[] = [
  {
    ghost: 'mind-reading',
    situation: 'Amon told the mayor his plan for the lantern festival. Halfway through, she yawned.',
    whisper: "She thinks I'm a bore.",
    answer: "I saw a yawn. What she thinks of me is a guess. She might just be tired.",
  },
  {
    ghost: 'all-or-nothing',
    situation: 'Amon lit fifty street lamps tonight. The wind blew one of them out.',
    whisper: "One went dark, so I'm a useless lamplighter.",
    answer: "Forty-nine out of fifty isn't useless. It's closer to a 98 than a zero.",
  },
  {
    ghost: 'catastrophizing',
    situation: 'A few drops of rain begin to fall. The festival is tomorrow.',
    whisper: 'It will pour, the festival will be ruined, and there will never be another.',
    answer: "Worst: we cancel. Best: clear skies. Most likely: a damp evening, and a lot of umbrellas.",
  },
]

const opening: Scene[] = [
  {
    title: 'Wicksend',
    haunted: false,
    cast: <Villager name="Amon" mood="calm" />,
    text: 'In the village of Wicksend, everyone carries a small flame. This is Amon, the lamplighter. His burns warm and gold.',
  },
  {
    haunted: true,
    cast: (
      <>
        <Ghost id="mind-reading" />
        <Ghost id="all-or-nothing" />
        <Ghost id="catastrophizing" />
      </>
    ),
    text: 'Then one night a cold fog rolled in, and something came with it.',
  },
  {
    haunted: true,
    cast: <Villager name="Amon" mood="haunted" />,
    text: "The ghosts didn't rattle chains. They whispered. And the whispers sounded so much like Amon's own thoughts that he believed them.",
  },
  {
    haunted: true,
    cast: <Wanderer />,
    text: "Far down the road, a wandering samurai saw a flame turn blue. That's you.",
  },
  {
    haunted: true,
    cast: (
      <>
        <Wanderer />
        <Villager name="Amon" mood="haunted" />
      </>
    ),
    text: "From the outside, you could see what Amon couldn't. A whisper is not a fact. It can be looked at, named, and answered.",
  },
  {
    title: 'What you carry',
    haunted: true,
    rune: 'friend',
    cast: (
      <>
        <Wanderer />
        <RuneObject id="friend" />
      </>
    ),
    text: 'Every ghost hides something. A rune shows it again. The portrait helps a little with any ghost, but each ghost has one rune it can\'t stand.',
    next: 'Go to Amon',
  },
]

const closing: Scene[] = [
  {
    title: "Amon's flame is gold again",
    haunted: true,
    cast: (
      <>
        <Wanderer />
        <Villager name="Amon" mood="calm" />
      </>
    ),
    text: 'The whispers may come back one day. But now Amon knows what they are. He points down the street, where five more windows glow blue.',
  },
  {
    title: 'Into the village',
    haunted: true,
    cast: <Wanderer />,
    text: "Listen to each thought. Name its ghost, then choose the rune that shows what the ghost hides. But take care: some thoughts hurt because they're true, and there's no ghost there at all.",
    next: 'Enter the village',
  },
]

const noop = () => {}

function SceneScreen({ scene, game, onNext }: { scene: Scene; game: Game; onNext: () => void }) {
  const [rune, setRune] = useState(scene.rune)
  const nextRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (!rune) nextRef.current?.focus({ preventScroll: true })
  }, [rune])

  if (rune) {
    return (
      <RuneOverlay
        id={rune}
        onTake={() => {
          game.collect(rune)
          setRune(undefined)
        }}
      />
    )
  }

  return (
    <main className="story">
      {scene.title && <h1>{scene.title}</h1>}
      <VillageScene haunted={scene.haunted}>{scene.cast}</VillageScene>
      <p className="narration">
        <StreamedText text={scene.text} onDone={noop} />
      </p>
      <button ref={nextRef} type="button" className="primary" onClick={onNext}>
        {scene.next ?? 'Next'}
      </button>
    </main>
  )
}

// The demo stops after five villagers. The other five in encounters.ts are ready for later.
const villagers = encounters.slice(0, 5)

export function StoryFlow({ game }: { game: Game }) {
  const [place, setPlace] = useState(0)
  const [firstPicks, setFirstPicks] = useState<AnswerId[] | null>(null)
  const next = () => setPlace(place + 1)

  const lessonIndex = place - opening.length
  const lesson = lessons[lessonIndex]
  if (lesson) {
    return (
      <LessonScreen
        key={place}
        lesson={lesson}
        last={lessonIndex === lessons.length - 1}
        game={game}
        onDone={next}
      />
    )
  }

  const scene = opening[place] ?? closing[lessonIndex - lessons.length]
  if (scene) return <SceneScreen key={place} scene={scene} game={game} onNext={next} />

  if (!firstPicks) return <Round encounters={villagers} onDone={setFirstPicks} />

  return (
    <ResultsScreen title="Five flames relit" encounters={villagers} firstPicks={firstPicks}>
      <section className="demo-end">
        <h2>That's the end of the story demo</h2>
        <p>
          Next, try the second demo: take one villager's thought all the way, from naming the ghosts
          to writing a fairer thought.
        </p>
        <a className="primary" href="#/log">
          Skip ahead to Villager logs
        </a>
        <p>
          <a href="#/">Back to the start</a>
        </p>
      </section>
    </ResultsScreen>
  )
}
