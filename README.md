# The Salt Lantern

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/ahk010/pnc-salt-lantern/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/ahk010/pnc-salt-lantern/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)


A point-and-click adventure for the make.fun bounty **best-point-and-click-game-20261206-2000**.

Play Nell as she lights the Salt Lantern before the storm: search the old rowboat, oil the lighthouse door, find the brass key, and kindle the lamp wick. A painted coast, three hotspots, a talking companion, and a pocket inventory.

## Run

Serve `game/` with any static file server and open `index.html` in a desktop browser:

```
cd game && python3 -m http.server 8080
```

## Build the entry

```
MAKEFUN_OUTPUT_DIR=out node --experimental-strip-types main.ts
```

This copies `game/` and `screenshots/` into `out/` and writes `out/dossier.json` with the gate's own `buildDossier`.
