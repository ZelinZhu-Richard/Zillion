# Zillion

Five categories, 20 seconds each. Name something that fits, then try to find a rarer answer. Each round banks only your highest score. A Legendary find ends the round immediately. A perfect flight earns 500 points.

## Run locally

Use Node 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Run `npm test` for Vitest and `npm run build` for the type check and production bundle. Run `npm run preview` to play the built version. The game is a static Vite app with relative asset URLs. It needs no account, environment variables or API server.

## Play

- Submit a guess to score it immediately. For guesses of four or more characters, the game fixes a single typo when only one answer matches. A corrected spelling counts as the same answer for repeats.
- Daily challenge uses the UTC calendar date. The timer keeps running in the background. Refreshing resumes the flight or shows its result if the clock ran out.
- Unlimited creates a fresh seed and avoids the previous flight’s categories.
- Challenge a friend copies a link with the seed and score. Open the link in another browser running the same build to play those prompts. A localhost link only works on a machine serving the game at that address. Scores are honor-based.
- Statistics holds the discovery collection. Finish a flight with Rare, Epic or Legendary finds to unlock ships at 3, 10 and 25 distinct category and answer pairs. Equip them in the Hangar.
- Sound, motion preferences, records, daily results and progress stay in this browser under `zillion.v1`. The game also honors the device’s reduced-motion preference.

## Extend the game

The game uses React, TypeScript, original SVG sprites, local fonts and Web Audio. The game clock, deck and scoring functions are separate from the interface.

The twelve subject modules in `src/data` define 153 prompts. Each prompt supplies a stable ID, a question and five ordered groups of comma-separated answers. Within each group, use a vertical bar for alternative spellings of a canonical answer. Points are editorial ratings of 10, 25, 50, 80 and 100. Open-ended categories have finite lists.

The expanded deck uses a `v2-` prefix for Unlimited seeds and daily dates from December 16, 2026 UTC. Earlier dates and unversioned challenge links retain the original seven subjects. Keep prompt order stable within a release. Changing a subject’s order or size can change the prompts generated from existing seeds. Run the tests after editing the lists to catch conflicting aliases, broken tiers and unplayable rounds.
