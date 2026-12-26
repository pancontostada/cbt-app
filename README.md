# Haunted Village (working title)

A small game that teaches cognitive behavioral therapy (CBT) skills. Villagers
are haunted by ghosts, each one a common thinking trap. You free them by
working out which ghost is behind a thought.

The idea being tested: spotting distorted thinking is easier in someone else's
head than your own, and practising there may help you do it for yourself.

**[Play it](https://cbt-app-two.vercel.app/)**

**Status:** testing two flows with players.

- **The story** (`/#/story`): a wandering samurai helps Amon the lamplighter
  with three ghosts, collects runes (CBT techniques), then frees five villagers.
- **Villager logs** (`/#/log`): a full CBT thought log. Name the ghosts, choose
  runes, and write a reframe that Claude grades.

This is an educational project. It is not therapy or medical advice.

## Ghosts and runes

Every ghost hides something, and one rune shows it again.

| Ghost | Hides | Rune that shows it |
| --- | --- | --- |
| Mind-Reading Fortuna | that she's only guessing | Measure of Evidence |
| The Cookie of Black-and-White Thinking | everything in the middle | The Gray Scale |
| Catastrophizing Catahualpa | every ending except the worst | Pachinko of Power |

Real CBT techniques aren't this one-to-one; the pairing is a simplification for
play. A fourth rune, the Band of Friendship, is drawn but left out of the demo.

## Run it

```bash
npm install
npm run dev
```

The log flow's AI grader needs an `ANTHROPIC_API_KEY` in the environment. Without
one, players compare their answer with a good example instead.

## How it's organized

- `src/StoryFlow.tsx`, `src/LessonScreen.tsx`, `src/Round.tsx`, `src/EncounterScreen.tsx`: the story flow
- `src/OpeningScenes.tsx`, `src/EventScene.tsx`: the story's animated scenes
- `src/LogFlow.tsx`, `src/ResultStep.tsx`: the log flow
- `src/encounters.ts`, `src/logs.ts`, `src/runes.ts`: the game's content
- `src/scoring.ts`: turns answers into a drop in intensity, and XP
- `src/outfits.ts`: the samurai's outfits, and the XP that unlocks them
- `api/grade.ts`: the serverless function that asks Claude to grade a reframe
- `src/Ghost.tsx`, `src/Villager.tsx`, `src/Wanderer.tsx`, `src/RuneObject.tsx`: the original cast and runes, as SVG

## Privacy

Game progress stays in the player's browser. Reframes are sent to Anthropic for
grading. The game doesn't store or log them.
