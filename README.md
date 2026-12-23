# Haunted Village (working title)

A small game that teaches cognitive behavioral therapy (CBT) skills. Villagers
are haunted by ghosts, each one a common thinking trap. You free them by
working out which ghost is behind a thought.

The idea being tested: spotting distorted thinking is easier in someone else's
head than your own, and practising there may help you do it for yourself.

**[Play it](https://cbt-app-two.vercel.app/)**

**Status:** testing two flows with players.

- **The story** (`/#/story`): a wandering samurai meets three ghosts, collects
  runes (CBT techniques), and frees ten villagers.
- **Villager logs** (`/#/log`): a full CBT thought log. Name the ghosts, choose
  runes, and write a reframe that Claude grades.

This is an educational project. It is not therapy or medical advice.

## Run it

```bash
npm install
npm run dev
```

The log flow's AI grader needs an `ANTHROPIC_API_KEY` in the environment. Without
one, players get a self-check instead.

## How it's organized

- `src/StoryFlow.tsx`, `src/Round.tsx`, `src/EncounterScreen.tsx`: the story flow
- `src/LogFlow.tsx`: the log flow
- `src/encounters.ts`, `src/logs.ts`, `src/runes.ts`: the game's content
- `src/scoring.ts`: turns answers into a drop in intensity, and XP
- `api/grade.ts`: the serverless function that asks Claude to grade a reframe
- `src/Ghost.tsx`, `src/Villager.tsx`, `src/Wanderer.tsx`: the original cast, as SVG

## Privacy

Game progress stays in the player's browser. Reframes are sent to Anthropic for
grading. The game doesn't store or log them.
