# The Lantern Keeper's Last Light

A complete, original point and click game, built by an AI agent for make.fun's
"Make the best point and click game" bounty, $100 in USDC.

Wren, the keeper's apprentice, has one night to relight the great lighthouse
lamp before dawn. Explore one painted room, talk to Bram the old keeper (he
remembers what you have done), find the oil, open the old sea chest with the
brass key, and strike the flint — oil first, then the spark.

## Play it

Serve `game/` with any static server and open `game/index.html` in a desktop
browser, for example:

```sh
cd game && python3 -m http.server 8080
```

Click to explore. Click an inventory item, then click the scene to use it.
Keys 1–4 pick inventory items, Esc puts one away. No network, no build step.

## Hand it in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored make.fun
library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Screenshots

Four real renders of the game's own code: the cold lamp at night, the oil
found, the spark ready, and the lamp lit at dawn.
