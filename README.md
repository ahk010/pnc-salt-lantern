# The Salt Lantern

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun)
[![competition](https://img.shields.io/badge/competition-best--point--and--click--game--20261206--2000-green)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![license](https://img.shields.io/badge/license-MIT-lightgrey)](LICENSE)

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
