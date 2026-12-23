import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Ghost } from './Ghost'
import { ResultsScreen } from './ResultsScreen'
import { Round } from './Round'
import { RuneStone } from './RuneStone'
import { StreamedText } from './StreamedText'
import { VillageScene } from './VillageScene'
import { Villager } from './Villager'
import { Wanderer } from './Wanderer'
import { choiceById, encounters, type AnswerId, type GhostId } from './encounters'
import type { Game } from './progress'
import { runeAgainst, runeById, type RuneId } from './runes'

type Scene = {
  title?: string
  haunted: boolean
  cast: ReactNode
  text: string
  detail?: ReactNode
  ghost?: GhostId
  rune?: RuneId
}

// Each ghost is introduced by a whisper, then its rune is tried out on that same whisper.
const lessons: { ghost: GhostId; intro: string; whisper: string; answer: string }[] = [
  {
    ghost: 'mind-reading',
    intro: 'The first ghost gazes into a crystal ball. It swears it knows what everyone thinks of you.',
    whisper: 'He yawned while I was talking. He thinks I\'m dull.',
    answer: 'The yawn is a fact. What he thinks of me is a guess. He might just be tired.',
  },
  {
    ghost: 'all-or-nothing',
    intro: 'The second ghost is half light, half dark. It has never heard of the middle.',
    whisper: 'I got one step wrong, so I can\'t dance.',
    answer: 'One wrong step out of fifty is not a zero. It\'s closer to a 90.',
  },
  {
    ghost: 'catastrophizing',
    intro: 'The third ghost is a storm cloud with whiskers. To it, every drizzle is the end of the world.',
    whisper: 'I have a cough. This is how it ends.',
    answer: 'Worst: something serious. Best: gone by morning. Most likely: a cold, and a few days of soup.',
  },
]

const scenes: Scene[] = [
  {
    title: 'Wicksend',
    haunted: false,
    cast: (
      <>
        <Villager name="Mara" mood="calm" />
        <Villager name="Tomas" mood="calm" />
        <Villager name="Ruth" mood="calm" />
      </>
    ),
    text: 'In the village of Wicksend, everyone carries a small flame. On a good day, it burns warm and gold.',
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
    cast: (
      <>
        <Villager name="Mara" mood="haunted" />
        <Villager name="Tomas" mood="haunted" />
        <Villager name="Ruth" mood="haunted" />
      </>
    ),
    text: 'The ghosts didn\'t rattle chains. They whispered. And the whispers sounded so much like the villagers\' own thoughts that nobody noticed.',
  },
  {
    haunted: true,
    cast: <Wanderer />,
    text: 'Far down the road, a wandering samurai saw the windows turn blue. That\'s you.',
  },
  {
    haunted: true,
    cast: (
      <>
        <Wanderer />
        <Villager name="Mara" mood="haunted" />
      </>
    ),
    text: 'From the outside, you could see what the villagers couldn\'t. A whisper is not a fact. It can be looked at, named, and answered.',
  },
  {
    title: 'Your backpack',
    haunted: true,
    cast: (
      <>
        <Wanderer />
        <RuneStone id="friend" />
      </>
    ),
    text: 'You carry one rune already, worn smooth from years of use.',
    detail: <RuneCard id="friend" />,
    rune: 'friend',
  },
  ...lessons.flatMap(({ ghost, intro, whisper, answer }): Scene[] => {
    const { ghostName, name, definition } = choiceById(ghost)
    const rune = runeAgainst[ghost]
    return [
      {
        title: ghostName,
        haunted: true,
        cast: <Ghost id={ghost} />,
        text: intro,
        detail: (
          <div className="card">
            <strong>{name}</strong>
            <p>{definition}</p>
            <p className="whisper">“{whisper}”</p>
          </div>
        ),
        ghost,
      },
      {
        title: 'You found a rune',
        haunted: true,
        cast: (
          <>
            <Wanderer />
            <RuneStone id={rune} />
          </>
        ),
        text: 'It hums when the ghost comes near. Try it on that whisper.',
        detail: (
          <RuneCard id={rune}>
            <p className="whisper">“{whisper}”</p>
            <p>{answer}</p>
          </RuneCard>
        ),
        rune,
      },
    ]
  }),
  {
    title: 'Into the village',
    haunted: true,
    cast: (
      <>
        <Wanderer />
        <Villager name="Otto" mood="haunted" />
        <Villager name="Priya" mood="haunted" />
      </>
    ),
    text: 'Now listen closely, and name the ghost behind each thought. But take care. Some thoughts hurt because they\'re true, and there\'s no ghost there at all.',
  },
]

function RuneCard({ id, children }: { id: RuneId; children?: ReactNode }) {
  const { name, skill, question } = runeById(id)
  return (
    <div className="card">
      <strong>{name}</strong>
      <em>{skill}</em>
      <p>{question}</p>
      {children}
    </div>
  )
}

const noop = () => {}

function SceneScreen({ scene, onNext, last }: { scene: Scene; onNext: () => void; last: boolean }) {
  const nextRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    nextRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <main className="story">
      {scene.title && <h1>{scene.title}</h1>}
      <VillageScene haunted={scene.haunted}>{scene.cast}</VillageScene>
      <p className="narration">
        <StreamedText text={scene.text} onDone={noop} />
      </p>
      {scene.detail}
      <button ref={nextRef} type="button" className="primary" onClick={onNext}>
        {last ? 'Enter the village' : 'Next'}
      </button>
    </main>
  )
}

const HALF = 5
const nights = [encounters.slice(0, HALF), encounters.slice(HALF)]

export function StoryFlow({ game }: { game: Game }) {
  const [sceneIndex, setSceneIndex] = useState(0)
  const [night, setNight] = useState(0)
  const [firstPicks, setFirstPicks] = useState<AnswerId[] | null>(null)
  const scene = scenes[sceneIndex]

  function next() {
    if (scene.ghost) game.meet(scene.ghost)
    if (scene.rune) game.collect(scene.rune)
    setSceneIndex(sceneIndex + 1)
  }

  if (scene) {
    return (
      <SceneScreen
        key={sceneIndex}
        scene={scene}
        onNext={next}
        last={sceneIndex === scenes.length - 1}
      />
    )
  }

  if (!firstPicks) return <Round key={night} encounters={nights[night]} onDone={setFirstPicks} />

  if (night === 0) {
    return (
      <ResultsScreen title="Five flames relit" encounters={nights[0]} firstPicks={firstPicks}>
        <p>Five more windows still glow blue.</p>
        <button
          type="button"
          className="primary"
          onClick={() => {
            setFirstPicks(null)
            setNight(1)
          }}
        >
          Help the other five
        </button>
      </ResultsScreen>
    )
  }

  return (
    <ResultsScreen title="The village is quiet" encounters={nights[1]} firstPicks={firstPicks}>
      <h2>One thing to try</h2>
      <p>
        These ghosts don't only haunt villagers. If one visits you this week, see if you can name it.
        You don't have to tell anyone.
      </p>
      <a className="primary" href="#/">
        Back to the start
      </a>
    </ResultsScreen>
  )
}
