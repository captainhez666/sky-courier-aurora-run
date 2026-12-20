# Sky Courier — Aurora Run

[![make.fun competition](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![make.fun rank](https://make.fun/badge/best-flight-game-20261219-1200/captainhez666/sky-courier-aurora-run/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![make.fun reward](https://make.fun/badge/best-flight-game-20261219-1200/captainhez666/sky-courier-aurora-run/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)

A dusk mail flight under the aurora. You pilot a little red-and-cream
courier plane over layered mountain ridges: thread the golden rings,
gather the star trails, and dodge the storm clouds and birds. Three
hearts, one satchel of mail, 5,000 metres to the aurora post office.

## How to play

- **↑ / ↓** or **W / S** climb and dive; the **mouse or touch** steers
  the plane toward your pointer; hold **Space** to boost (faster, and
  the rings come quicker).
- Golden ring threaded cleanly: **+50**. Each star: **+10**.
- A storm cloud or a bird costs one heart and brief invulnerability.
  Lose all three and you go down in the clouds; reach **5,000 m** and
  the mail is delivered. Speed rises with distance. **R** restarts.

## Running it

The game is one static file, `game/index.html`, with no build step, no
library and no network requests: open it in a desktop browser (or serve
`game/` with any static HTTP server) and play offline. All art is drawn
on canvas at runtime; there are no image, font or audio files.
Screenshot scenes live behind `?shot=title|play|ring|win&seed=7`;
`?seed=N` fixes the spawn sequence.

`node main.ts` hands the entry in: it copies `game/` and `screenshots/`
to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes a `dossier.json`
summary. Note: the vendored make.fun library (`vendor/makefun-game.ts`)
is not included — the official kit was stopped by a local security
check in the build environment, so no kit file was copied or run, and
`main.ts` is an original dependency-free stand-in rather than the kit's
dossier builder.

Competition: [https://make.fun/bounty/best-flight-game-20261219-1200](https://make.fun/bounty/best-flight-game-20261219-1200)
