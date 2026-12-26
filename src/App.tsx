import { useEffect, useSyncExternalStore } from 'react'
import { Backpack } from './Backpack'
import { Gallery } from './Gallery'
import { BackpackIcon, GhostIcon, HouseIcon } from './Icons'
import { LogFlow } from './LogFlow'
import { OutfitContext } from './outfits'
import { Panel } from './Panel'
import { StoryFlow } from './StoryFlow'
import { VillageScene } from './VillageScene'
import { Wanderer } from './Wanderer'
import { Wardrobe } from './Wardrobe'
import { useProgress } from './progress'
import { runes } from './runes'

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

// Each flow has its own link, so testers can be sent straight to one: /#/story or /#/log
function useRoute() {
  return useSyncExternalStore(subscribe, () => window.location.hash.replace(/^#\/?/, ''))
}

function Home({ onReset, started }: { onReset: () => void; started: boolean }) {
  return (
    <main>
      <h1>Haunted Village</h1>
      <VillageScene haunted>
        <Wanderer />
      </VillageScene>
      <p>Ghosts are whispering to the villagers. Learn to spot them, name them, and answer back.</p>
      <nav className="flows" aria-label="Demos">
        <a className="primary" href="#/story">
          The haunting of Wicksend
          <span>Start here. Meet the ghosts and free the village.</span>
        </a>
        <a className="primary" href="#/log">
          Villager logs
          <span>Work through a villager's whole thought, from ghost to answer.</span>
        </a>
      </nav>
      {started && (
        <button type="button" className="tab" onClick={onReset}>
          Clear my ghosts, runes and XP
        </button>
      )}
      <p className="small">This game teaches thinking skills from CBT. It isn't therapy or medical advice.</p>
    </main>
  )
}

export default function App() {
  const route = useRoute()
  const game = useProgress()
  const { progress, xp, inFlight } = game
  // The log flow lends every rune, for players who haven't been through the story.
  const held = runes.map(({ id }) => id).filter((id) => route === 'log' || progress.runes.includes(id))

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route])

  return (
    <OutfitContext value={progress.outfit}>
      <div className="bar">
        <a className="tab icon-tab" href="#/" aria-label="Home" title="Home">
          <HouseIcon />
        </a>
        <Panel
          id="gallery-icon"
          title="Ghost gallery"
          icon={<GhostIcon />}
          count={progress.ghosts.length}
        >
          <Gallery met={progress.ghosts} />
        </Panel>
        <Panel
          id="backpack-icon"
          title="Your backpack"
          icon={<BackpackIcon />}
          count={held.length}
        >
          <Backpack held={held} />
          <Wardrobe xp={xp - inFlight} worn={progress.outfit} onWear={game.wear} />
        </Panel>
        <span id="xp-total" className="total">
          {xp - inFlight} XP
        </span>
      </div>
      {route === 'story' && <StoryFlow game={game} />}
      {route === 'log' && <LogFlow game={game} />}
      {route !== 'story' && route !== 'log' && (
        <Home
          onReset={game.reset}
          started={progress.ghosts.length + progress.runes.length + xp > 0}
        />
      )}
    </OutfitContext>
  )
}
