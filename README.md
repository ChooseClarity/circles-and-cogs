# Circles & Cogs

A Minecraft 1.21.1 NeoForge modpack for two, with about 260 mods. Cogs are Create and its addons. Circles are the magic mods: Thaumaturge, Botania, Neo Vitae and Witchery. Their recipes are woven together, so getting far in one takes a little of the others.

## What's in it

- **Machines:** Create with trains, airships, big cannons, steel and oil, electricity and nuclear reactors.
- **Magic:** thaumaturgy and its many addons, flower magic, blood magic, witchcraft, and Biomancy's living machines.
- **Places:** the Aether, the Otherside, the Deep Void and Infinite Dimensions, among others.
- **Home:** farming, cooking, brewing, a lot of building blocks and a lot of animals.
- **Alchemy:** ProjectE sits at the far end of the pack. Its recipes use the best things the other mods make.

## What the pack adds

- **Rewritten recipes.** Many things leave the crafting table for a machine or a ritual, often one from another mod. JEI shows the current recipe for everything.
- **A quest book on one page.** About 1,200 quests in 27 areas, linked by what their recipes need. It opens as a live graph with search, filters and color groups, and a finished quest lights up in the corner of the screen with the quests it opened. Each player has their own progress, even in a shared party.
- **Orders.** 37 quests that ask for goods in bulk, from cobblestone to the Grand Orders, which each run through six or more mods. There is no final quest.
- **The Great Cog.** A new world starts at a huge, rusted cogwheel in a ring of eight standing stones, one for each branch of the pack. Every stone wants something. What you bring mends the wheel tooth by tooth, and once all eight are lit it turns for good and asks for more. Its axle drives shafts, and after six rounds there is a door in it, with the land behind it in plain sight. An older world gets one when a player builds it.
- **The Order Window.** Sixteen customers from all over the pack come to a counter and order what your factory can already make, for as long as you play. They pay in their own goods, bring presents once they know you, and have things to tell you.
- **Crates and curios.** Crates from quests, hordes and bosses are set down and opened, and you take one of three things. Some hold one of ten small working curios.
- **Mounted parts.** The ten parts made for the pack's recipes go on walls, where a Create shaft drives them. Each does its own job, and mixing kinds makes them reach further.
- **Life rings.** When you die you see your lives as the rings of a tree: how long each one lasted, where you spent it and the quests you finished in it.
- **A planet for every world.** Arriving in a dimension, you see the land around you as a small turning planet beside the worlds you already know. Infinite dimensions get names of their own.
- **Towns at the end of the line.** Put a Freight Board far from home and a town begins. It wants bricks, bread and brass, and only takes them off a train. Every order puts up another building, from the freight shed to the observatory, and the train goes home with goods in return.
- **Ride your own factory.** Become an item on your own belt and go through your presses, saws and basins. Afterwards a trail shows where you were worked on and where you had to wait.
- **Infusions you have a hand in.** Threads of essentia slip out of a running infusion. Catch them and they wind around the matrix, a note at a time. A red one is an accident that hasn't happened yet. A matrix that won't start shows what is missing.
- **Your own night sky.** Every quest you finish becomes a star, and the quest map its constellations. A spyglass tells you their names.
- **Hordes.** 17 milestone quests each bring a themed horde at the next sundown, and each horde has its own trophy. After the last of them, new hordes keep coming every few days, each put together at random: mixed armies, a named leader, a plan of attack and one to three twists. Leaders who get away come back. The day before each of these, its army makes camp somewhere near your base, and beating a keeper there takes one twist away.
- **Research.** The Thaumonomicon has a Circles & Cogs tab with 71 entries. 42 of them ask you to scan something or do something in the world. Everything you find goes into Field Notes, a second tab with 71 drawings and notes, and ten more pages for anyone who compares them.
- **Ponder scenes.** Over 800 of them, for rites, rituals, infusions, dragonforges and machines whose mods have none.
- **Its own title screen.** An island in a lake that turns to a different place for each menu entry.
- **Its own mod,** `circles_cogs_compat`. It holds the quest graph, bundles that go up to netherite, and fixes that let mods work together, such as mechanical arms on blood altars.

## Installing (Prism Launcher)

1. Add Instance > Minecraft 1.21.1, then Edit > Version > Install Loader > NeoForge 21.1.268.
2. Edit > Settings > Java: set the maximum memory to 10 GB (10240 MiB).
3. Put `packwiz-installer-bootstrap.jar` from [its releases page](https://github.com/packwiz/packwiz-installer-bootstrap/releases) in the instance's `minecraft` folder.
4. Edit > Settings > Custom commands > Pre-launch command:
   ```
   "$INST_JAVA" -jar packwiz-installer-bootstrap.jar https://raw.githubusercontent.com/ChooseClarity/circles-and-cogs/main/pack.toml
   ```
5. Launch. The first launch downloads everything except Create: Structures Arise and Farmer's O' Plenty, which don't allow automatic downloads. The installer lists both with links.

After that, every launch updates the pack to the newest version here.

Sodium and Iris are included. Shader packs are not, so add your own.

To play together, open a singleplayer world to LAN. e4mc gives you an address the other player can join from anywhere.

## What's in this repository

The pack is in [packwiz](https://packwiz.infra.link/) form. **Everything under `kubejs/` and `config/ftbquests/` is a spoiler.**

| Path | Contents |
|---|---|
| `pack.toml`, `index.toml` | Pack version and the list of files with their hashes |
| `mods/` | Download details for each mod, plus the jars that ship with the pack |
| `config/` | Mod settings, and the quest book in `config/ftbquests/` |
| `kubejs/` | Recipes, items, research, textures and scripts |
| `kubejs/circles_cogs/DESIGN.md` | Design notes, with every recipe change |

A push to `main` reaches players at their next launch.
