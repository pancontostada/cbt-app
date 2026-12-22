# Haunted Village (working title)

A small game that teaches cognitive behavioral therapy (CBT) skills. Villagers
are haunted by ghosts, each one a common thinking trap. You free them by
working out which ghost is behind a thought.

The idea being tested: spotting distorted thinking is easier in someone else's
head than your own, and practising there may help you do it for yourself.

**[Play it](https://cbt-app-two.vercel.app/)**

**Status:** milestone 0, one playable encounter with placeholder styling.

This is an educational project. It is not therapy or medical advice.

## Run it

```bash
npm install
npm run dev
```

## How it's organized

- `src/encounter.ts`: the ghosts, the villager, and the feedback text
- `src/App.tsx`: the game screen, which reads from that data

## Roadmap

0. One encounter (this version)
1. A 10-thought round with three ghosts, plus thoughts with no ghost
2. One polished ghost battle
3. Ghosts that return on a spaced review schedule
4. All nine ghosts
5. A full thought record for a villager
6. An optional private log, stored on the player's device
