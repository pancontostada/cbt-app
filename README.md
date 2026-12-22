# Haunted Village (working title)

A small game that teaches cognitive behavioral therapy (CBT) skills. Villagers
are haunted by ghosts, each one a common thinking trap. You free them by
working out which ghost is behind a thought.

The idea being tested: spotting distorted thinking is easier in someone else's
head than your own, and practising there may help you do it for yourself.

**[Play it](https://cbt-app-two.vercel.app/)**

**Status:** milestone 1, an animated round of ten thoughts.

This is an educational project. It is not therapy or medical advice.

## Run it

```bash
npm install
npm run dev
```

## How it's organized

- `src/encounters.ts`: the ghosts, villagers and feedback, plus the rule for judging answers
- `src/App.tsx`: tracks progress through the round
- `src/EncounterScreen.tsx`: one villager's thought
- `src/ResultsScreen.tsx`: the end of the round
- `src/Ghost.tsx` and `src/Villager.tsx`: the original cast, drawn as SVG
- `src/StreamedText.tsx` and `src/GhostExit.tsx`: the letter-by-letter text and the ghosts' exit

## Roadmap

0. One encounter
1. A 10-thought round with three ghosts, plus thoughts with no ghost (this version)
2. One polished ghost battle
3. Ghosts that return on a spaced review schedule
4. All nine ghosts
5. A full thought record for a villager
6. An optional private log, stored on the player's device
