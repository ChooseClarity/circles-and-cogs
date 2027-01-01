# Circles & Cogs - Design notes

> **SPOILERS.** This file lists every recipe change in the pack. Players who want surprises should not read past this line.

## Shape of the pack

Two braided strands, cogs (Create and addons) and circles (Thaumaturge, Botania, NeoVitae, Witchery), climb five tiers to a capstone. Each tier's key machines borrow one ingredient from another strand, so progress means a little of several mods at a time. Side dimensions (Aether, Otherside, Deep Void, Alfheim, Infinite Dimensions) supply materials at fixed points.

Design rules:
- Gates add one cross-mod ingredient to an existing recipe. They never invent new grind.
- Where it makes sense there are two roads (brass: mixing or crucible; blood altar: thaumium or steel).
- Later tiers unlock cheaper versions of earlier bottlenecks (see Easing).
- ProjectE is the reward at the end, not a shortcut at the start.

## Recipe gates

Gates that replace a recipe keep its original ID, so mod guidebooks show the new version.

### Tier 1 - The Spark

- Crucible: dust a Create Basin instead of a cauldron - `thaumaturge:dust_trigger/cauldron_to_crucible`
- Brass: mixing needs a pinch of Salis Mundus (batched so salis is not a bottleneck) - `create:mixing/brass_ingot`
- Blazing Hot molten brass also needs salis (batched: 8 ingots worth) - `blazinghot:mixing/molten_brass`

### Tier 2 - Brass & Runes

- Runic Altar is braced with a glyphed plate - `botania:runic_altar`
- Runic Altar is braced with a glyphed plate - `botania:runic_altar_alt`
- Precision Mechanism: one deploy step dusts it with mana powder - `create:sequenced_assembly/precision_mechanism`
- Distillery is plumbed with a Create fluid pipe - `witchery:distillery`
- Generator coils are wound around manasteel - `create_new_age:shaped/generator_coil`

### Tier 3 - Steel, Sky & Infusion

- Infusion Matrix needs a precision mechanism at its crown - `thaumaturge:arcane_workbench/infusion_matrix`
- Blast furnace output is warded with a thaumium plate - `tfmg:crafting/materials/blast_furnace_output`
- Levitite blend needs sky-stuff: an ambrosium shard and an Aer crystal - `aeronautics:mixing/levitite_blend`
- Blood altar base needs thaumium OR steel (two roads) - `neovitae:ara_vitae`
- Thaumostatic Harness needs 2 skyforged frames, 2 enchanted gravitite, a precision mechanism and 2 thaumium plates - `thaumaturge:infusion/thaumostatic_harness`

### Tier 4 - Bark, Blood & Alfheim

- Terrestrial plate is set on thaumium - `botania:terra_plate`
- Alfheim portal frame is weighted with enchanted gravitite - `botania:alfheim_portal`

### Tier 5 - Void & Atom

- Reactor rods are clad in void metal - `create_new_age:mechanical_crafting/reactor_rod`
- The infinite altar needs a void-laced core (portal-collision shortcut removed) - `infinity:altar`

### Capstone - The Philosopher's Stone

- Philosopher's Stone: a 5x5 mechanical crafting of every road walked - `projecte:philosophers_stone`

### Easing recipes

- T3+: superheated mixing makes brass without salis - `circles_cogs:easing/brass_superheated`
- T3+: superheated molten brass without salis - `circles_cogs:easing/molten_brass_superheated`
- T3+: bulk livingrock in a basin - `circles_cogs:easing/livingrock_bulk`
- T3+: bulk livingwood in a basin - `circles_cogs:easing/livingwood_bulk`
- T4+: bulk thaumium from crystals and quicksilver - `circles_cogs:easing/thaumium_bulk`
## Custom components

Ten pack-only parts (`kubejs:*`), each made by joining two strands and each with a fully automatable recipe. Textures are in `kubejs/assets/kubejs/textures/item/` and can be replaced freely.

| Component | Tier | Automatable recipe | Used in |
|---|---|---|---|
| arcane_cog | T1 | Heated mixer: 4 cogwheels + salis -> 4 (or 2 by hand at the arcane workbench) | 16 recipes: automagia, create, create_enchantment_industry, create_thaumaturgy, createbigcannons, createdieselgenerators, simulated |
| mana_gear | T2 | Mana pool: arcane cog, 1500 mana | 15 recipes: aeronautics, botania, create_enchantment_industry, create_new_age, createdieselgenerators |
| glyphed_plate | T2 | Sequenced assembly: brass sheet, deploy mana powder, deploy ordo crystal, press -> 2 | 16 recipes: automagia, create_thaumaturgy, simulated |
| hex_plate | T2 | Heated mixer: 2 iron sheets + foul fume + 2 wood ash -> 2 | 12 recipes: createbigcannons, createdieselgenerators, witchery |
| vis_capacitor | T3 | Sequenced assembly: overcharged iron sheet, aer + ignis crystals, copper wire, press | 9 recipes: create_new_age, create_thaumaturgy, createdieselgenerators, tfmg |
| sanguine_ingot | T3 | Blood altar: steel ingot, 2000 LP | 9 recipes: biomancy, neovitae, witchery |
| skyforged_frame | T3 | Mechanical crafting: 2 zanite, 2 levitite, gyroscopic mechanism -> 2 | 5 recipes: aeronautics, create_thaumaturgy, simulated |
| vital_gel | T4 | Mixer: 2 flesh bits, bile, mana powder, 250 mB essentia vitae -> 2 | 12 recipes: biomancy, neovitae, witchery |
| elven_circuit | T4 | Elven trade: TFMG circuit board + mana pearl | 9 recipes: botania, create_new_age, create_thaumaturgy, tfmg |
| void_core | T5 | Infusion (Infusion Trigger automates it): elven circuit catalyst, void plates, soul shards, salis | 5 recipes: create_new_age, create_thaumaturgy, projecte |

Extra automation route: enchanted gravitite in a heated mixer (gravitite ore + 2 ambrosium).

Economy notes: early components come in batches (4 cogs per salis, 2 plates per assembly) because many machines use them; late components come singly and only a few recipes use them.

## Cross-mod machines

Important items whose only recipe now runs on another mod's crafter (new recipe IDs, originals removed). JEI notes on each item say where it is made.

- `create:electron_tube` - `circles_cogs:crossmod/electron_tube_crucible`
- `create:rose_quartz` - `circles_cogs:crossmod/rose_quartz_mana`
- `thaumaturge:mechanism_simple` - `circles_cogs:crossmod/mechanism_simple_assembly`
- `thaumaturge:fabric` - `circles_cogs:crossmod/fabric_spinning`
- `thaumaturge:nitor_yellow` - `circles_cogs:crossmod/nitor_runic`
- `botania:rune_water` - `circles_cogs:crossmod/rune_water_crucible`
- `botania:rune_fire` - `circles_cogs:crossmod/rune_fire_crucible`
- `botania:rune_earth` - `circles_cogs:crossmod/rune_earth_crucible`
- `botania:rune_air` - `circles_cogs:crossmod/rune_air_crucible`
- `botania:mana_string` - `circles_cogs:crossmod/mana_string_spinning`
- `witchery:attuned_stone` - `circles_cogs:crossmod/attuned_stone_runic`
- `witchery:ritual_chalk` - `circles_cogs:crossmod/ritual_chalk_compacting`
- `neovitae:tabula_rasa` - `circles_cogs:crossmod/tabula_rasa_filling`
- `neovitae:alchemy_flask` - `circles_cogs:crossmod/alchemy_flask_cauldron`
- `biomancy:primordial_core` - `circles_cogs:crossmod/primordial_core_cauldron`
- `deeperdarker:reinforced_echo_shard` - `circles_cogs:crossmod/reinforced_echo_infusion`

### Round 2: finished machines, tools and products

- `create:redstone_link` - `circles_cogs:crossmod/redstone_link_arcane`
- `create:display_link` - `circles_cogs:crossmod/display_link_arcane`
- `create:content_observer` - `circles_cogs:crossmod/content_observer_arcane`
- `create:stockpile_switch` - `circles_cogs:crossmod/stockpile_switch_arcane`
- `create:stock_ticker` - `circles_cogs:crossmod/stock_ticker_arcane`
- `create:redstone_requester` - `circles_cogs:crossmod/redstone_requester_arcane`
- `create:goggles` - `circles_cogs:crossmod/goggles_arcane`
- `create:schematic_table` - `circles_cogs:crossmod/schematic_table_arcane`
- `create:schematicannon` - `circles_cogs:crossmod/schematicannon_arcane`
- `create:spout` - `circles_cogs:crossmod/spout_mana`
- `create:hose_pulley` - `circles_cogs:crossmod/hose_pulley_runic`
- `botania:hourglass` - `circles_cogs:crossmod/hourglass_mech`
- `botania:forest_eye` - `circles_cogs:crossmod/forest_eye_mech`
- `botania:prism` - `circles_cogs:crossmod/prism_mech`
- `botania:corporea_crystal_cube` - `circles_cogs:crossmod/corporea_crystal_cube_mech`
- `botania:spark` - `circles_cogs:crossmod/spark_mech`
- `botania:corporea_funnel` - `circles_cogs:crossmod/corporea_funnel_mech`
- `botania:corporea_retainer` - `circles_cogs:crossmod/corporea_retainer_mech`
- `botania:cobble_rod` - `circles_cogs:crossmod/cobble_rod_arcane`
- `botania:dirt_rod` - `circles_cogs:crossmod/dirt_rod_arcane`
- `botania:fire_rod` - `circles_cogs:crossmod/fire_rod_arcane`
- `botania:smelt_rod` - `circles_cogs:crossmod/smelt_rod_arcane`
- `botania:divining_rod` - `circles_cogs:crossmod/divining_rod_arcane`
- `botania:gravity_rod` - `circles_cogs:crossmod/gravity_rod_arcane`
- `botania:rainbow_rod` - `circles_cogs:crossmod/rainbow_rod_arcane`
- `botania:terraform_rod` - `circles_cogs:crossmod/terraform_rod_arcane`
- `botania:missile_rod` - `circles_cogs:crossmod/missile_rod_arcane`
- `botania:terra_sword` - `circles_cogs:crossmod/terra_sword_infusion`
- `witchery:spinning_wheel` - `circles_cogs:crossmod/spinning_wheel_mech`
- `witchery:cauldron` - `circles_cogs:crossmod/witch_cauldron_mech`
- `witchery:brazier` - `circles_cogs:crossmod/brazier_runic`
- `witchery:poppet` - `circles_cogs:crossmod/poppet_runic`
- `witchery:broom` - `circles_cogs:crossmod/broom_infusion`
- `thaumaturge:bellows` - `circles_cogs:crossmod/bellows_mech`
- `thaumaturge:turret_basic` - `circles_cogs:crossmod/turret_basic_mech`
- `thaumaturge:turret_advanced` - `circles_cogs:crossmod/turret_advanced_mech`
- `thaumaturge:levitator` - `circles_cogs:crossmod/levitator_mech`
- `thaumaturge:grapple_gun` - `circles_cogs:crossmod/grapple_gun_mech`
- `thaumaturge:centrifuge` - `circles_cogs:crossmod/centrifuge_mech`
- `create_new_age:basic_solar_heating_plate` - `circles_cogs:crossmod/solar_plate_runic`
- `create_new_age:advanced_solar_heating_plate` - `circles_cogs:crossmod/adv_solar_plate_infusion`
- `create_new_age:layered_magnet` - `circles_cogs:crossmod/layered_magnet_arcane`
- `create_new_age:redstone_magnet` - `circles_cogs:crossmod/redstone_magnet_arcane`
- `aeronautics:propeller_bearing` - `circles_cogs:crossmod/propeller_bearing_arcane`
- `simulated:altitude_sensor` - `circles_cogs:crossmod/altitude_sensor_arcane`
- `biomancy:decomposer` - `circles_cogs:crossmod/decomposer_infusion`
- `create_enchantment_industry:experience_lantern` - `circles_cogs:crossmod/experience_lantern_cauldron`

## ProjectE

Every ProjectE and ProjectExtended item has a pack recipe on another mod's machine (only the config-disabled Tome is untouched). Storage-block unpacking, bag dyeing and fuel down-conversions are unchanged. Philosopher's-stone and bucket ingredients are replaced, since machines would consume them.

| Machine | Recipes |
|---|---|
| create:mechanical_crafting | 33 |
| thaumaturge:infusion | 27 |
| witchery:spinning_wheel | 16 |
| botania:runic_altar | 14 |
| thaumaturge:arcane_workbench_shaped | 7 |
| thaumaturge:crucible | 6 |
| create:compacting | 5 |
| create:mixing | 2 |
| botania:terra_plate | 1 |

Since 0.3.67 every recipe is built around the finest thing another mod makes for the same job (see "ProjectE as the pinnacle"). Fuels and covalence dusts in the crucible; dark matter by infusion; red matter on the terrestrial plate; tools, armour and furnaces by mechanical crafters; rings and stones by infusion; collectors, relays and Klein-star merging on the runic altar; alchemical bags on the spinning wheel.

## Research (Thaumonomicon)

A "Circles & Cogs" category (unlocked after First Steps) holds 71 entries (see "Bigger research tree"). Every new arcane-workbench, crucible and infusion recipe in the pack (74) requires one of them. Each entry needs a related item in hand plus observation or theory knowledge from the research table. Data lives in `kubejs/data/circles_cogs/thaumaturge/`, text in `kubejs/assets/circles_cogs/lang/en_us.json`.

Entries: The Braid > Arcane Cog, Brewed Circuits > Runes of the Crucible > Flower-Mage Wands; Clockwork Sight > Sympathetic Links, Arcane Blueprints > Lodestone Lore, Skyward Engineering; Borrowed Infusions > Nothing, Held Still > Equivalent Exchange > Covalence and Fuel, Tables of Exchange, Dark Matter > Artifacts, Klein Stars > Condensation, Gem Armour.

## Hordes, one per milestone quest (Undead Nights)

Seventeen milestone quests, the seven finales and ten of the biggest others (Sophie: favorites from the top 5% by size), each bring their own horde at the next sundown (server_scripts/circles_cogs/hordes_by_finale.js, hand-written). They can be finished in any order and each horde comes once per world. After a horde come two quiet nights, or one if three or more hordes are waiting. Beds refuse to work only on a night when a horde is due or under way. A quest that was already finished before its horde was added brings nothing. The state is in server persistentData (cc_horde_*), so a restart mid-horde carries on. Undead Nights' own horde nights are off, and its horde list (undeadnights_horde_mobs_config.json) is not used: the script spawns mobs itself through the mod, because spawn_horde ignored default_horde and picked at random from the level's listOfPossibleHordes.

| Finale | Usual level | Horde | Leader in the last wave |
|---|---|---|---|
| 1 Blaze Rods | I | The Ashen March: horde zombies, ashen, zombified piglins | wither skeleton |
| 2 The Arcane Cog | II | The Night Shift: zombies with goggles and wrenches, brainy zombies | mad thaumaturge |
| 3 The Sky Door | II | What Fell Through: swets, cockatrices, phantoms, brainy zombies | valkyrie |
| 4 Skyforged Frame | III | The Crimson Procession: crimson shades, knights, rangers, phantoms | crimson paladin |
| 5 Elven Circuitry | IV | The Wild Hunt: hounds, pech, ents, shattered | horned huntsman |
| 6 Void-Laced Core | V | The Pit Opens: corpses, cultists, bone crawlers, gravekeepers, hollowed | executioner |
| 7 The Philosopher's Stone | V | The Failed Exchanges: taint crawlers, overanimated, quicksilver, dissolved | eldritch golem |
| 8 The Crucible | I | What Boiled Over: zombie villagers, brainy zombies, slimes, thaumic slimes, witches | giant brainy zombie |
| 9 The Infusion Matrix | II | Instability: mind spiders, inhabited zombies, wisps, gibs | eldritch guardian |
| 10 Mechanical Crafters | II | Nine by Nine: husks with crafters for heads, always in nines | elite zombies |
| 11 The Assembly Line | II | Mass Production: identical zombies with casings for heads, one or two extra waves, each bigger | illusioner |
| 12 The Blood Altar | III | The Price: imps, vampires, blood demons, elite zombies | corrodis demon |
| 13 Bio-Forge | III | Rejected Drafts: flesh cubes, hungry blobs, lampreys, gore expectorators | amalgam |
| 14 Building a Train | II | The Great Train Robbery: pillagers, plunderers, vindicators | ravager |
| 15 The Dream World | II | What You Dreamt: harmless insanities, poltergeists, scarecrows, vexes | masked hunter |
| 16 The Ender Dragon | IV | The Empty Throne: endermites, endermen, phantoms (clears the rain) | giant enderman |
| 17 The Outer Lands | IV | The Door Left Open: eldritch crabs, inhabited zombies, mind spiders, eldritch guardians | giant eldritch guardian |

Defence sets the crowd, read from finished quests. By hand: 8 to 18 mobs a wave, 2 or 3 waves, from one side. Sentries (turrets, spud sentry, guard seal, small cannon): 11 to 25, from two sides. Guns (cannon and ammunition, autocannon, machine gun, mortar): 20 to 55, 3 to 5 waves, from three sides, and the fodder has 40% less health.

Gear moves the level one down or up to two up from the usual one. It is the better of armour worn (armour plus toughness) and armour quests finished. A hand wave is sized to about a minute to a minute and a half of killing at that level. Melee hits are capped per level (CC_HIT_CAP), because Thaumaturge champions can roll triple damage.

Players within 96 blocks share one horde, 60% bigger per extra player. A new wave waits while more than 60 horde mobs are up. Quests need these kinds, so keep them in: horde zombie (15 in horde 1), elite and demolition zombie, brainy zombie, cultist knight, shattered, rotten corpse, gravekeeper, taint crawler.

Hordes start about 70 blocks out, raids 50 to 64, whatever the view distance (Sophie, 2026-12-31). Mobs only move inside the simulation distance, so a test game needs at least 6 chunks of both, or they stand frozen.

Horde zombies break blocks at every level, only where a wall is in their way and mobs may grief: level I wooden doors, dirt, glass and the like, higher levels harder ones (blockBreakingTier in undeadnights_difficulty_config.json). A cobblestone wall holds the first horde, its wooden door does not. Played with a bot in full iron on Normal (0.3.133): from a doorway the first horde is won unhurt, in the open it kills in the second wave, two players in the open lose one of them there.

Test with /cc_horde <1-17> [hand|sentries|guns <level>].

### Trophies

Each horde has one trophy. The leader (the first kind in the last wave, bombers aside) carries it and does not despawn. When it dies, by any cause, everyone who fought that horde or has finished its quest gets their own, once per player: on the ground next to the leader, for its owner only, or straight into the inventory if they are far away. A player who finishes the quest later, or was offline, gets it then. Hordes beaten before trophies existed count.

The horde bell (iron, bone, slimy rotten flesh) calls, at night, the easiest horde whose quest somebody online has finished but whose leader was never killed, and a raid (below) when there are none and all seventeen have come. It covers quests finished before hordes existed and leaders that got away. It is not used up.

| Horde | Trophy | Does |
|---|---|---|
| 1 | Banked Coal | burning stops outside fire, no magma or campfire damage; lava still hurts |
| 2 | Punch Card | 40% faster mining at night in the Overworld |
| 3 | Valkyrie's Tether | the void puts you back on your last solid ground, every 2 minutes |
| 4 | Crimson Votive | a night's sleep clears temporary warp and one normal warp |
| 5 | Huntsman's Horn (used) | hostile mobs within 48 blocks glow for 20 s, every 45 s |
| 6 | Gravekeeper's Key (used) | to where you last died, every 10 minutes |
| 7 | Refused Exchange | a killing blow takes all levels instead, from 30 levels up |
| 8 | Skimming Ladle | harmful effects last half as long |
| 9 | Fixed Point | no knockback, no slow blocks |
| 10 | Ninth Part | every ninth melee hit does triple damage |
| 11 | Interchangeable Part | held items and armor mend 1 durability every 4 s |
| 12 | Thrall's Cup | a kill heals one heart |
| 13 | Spare Heart | three more hearts |
| 14 | Stolen Payroll | Hero of the Village while worn |
| 15 | The Way Back (used) | home to your bed, every 10 minutes |
| 16 | Heirless Pearl (used) | endless ender pearl without damage, every 3 s |
| 17 | Door Ajar | +3 block reach, +1.5 hitting reach |

Worn trophies go in two trophy slots of their own (data/circles_cogs/curios, item tag curios:trophy), so they compete with each other and not with other mods' trinkets. Worn ones stay on when you die. Effects: server_scripts/circles_cogs/trophies.js. Falling out of the bottom of the Overworld still leads to the Deep Void; the tether does not stop that.

### Raids: hordes that keep coming

Sophie (2026-12-26): custom, varied hordes with rng twists, for ever; no ending. server_scripts/circles_cogs/raids.js, hand-written. "Raid" is only the name in the code, to tell them from the milestone hordes; the game calls both hordes.

They start once all seventeen milestone hordes have come, beaten or not (Sophie, 2026-12-28), then 3 to 6 days apart. Each is made up the morning before and announced (leader and armies). Milestone hordes go first. The horde bell calls one at any night after that, once no milestone horde is left to call.

- Armies: one or two of the milestone hordes, mixed; the crowd comes from the first.
- Leader: a name, a title and a trait of their own. If they get away (12 minutes, or a wipe) they hold a grudge, gain a trait and lead a later raid (40% while anyone holds one). The five latest grudges are kept.
- Rank: starts at 1, up one for a win, down one when the leader gets away, no top. Each rank adds 6% health and 5% crowd (crowd stops at double, 45 a wave and 80 standing). Every five ranks raise the Undead Nights level by one above what the gear says, to 5. Two twists from rank 4, three from rank 9.

| Plan | How it goes |
|---|---|
| storm | waves over land, like the milestone hordes |
| ring | two big waves from eight sides |
| siege | a camp 50 blocks out with a drummer; small waves every 45 s until the drummer dies, then the leader. After eight waves the leader comes anyway, half again as strong |
| rite | a camp with three chanters around the leader, who grows for three minutes. Kill the chanters and the leader wakes as small as they are |
| duel | one to three champions from other armies, one by one, then the leader, with a small crowd |
| drop | they fall from the sky onto the base |

| Twist | Does |
|---|---|
| Giants | half as many, half again as tall, nearly double health |
| Knee-High | 70% more, small, half health |
| In a Hurry | 30% faster |
| Thin Air | low gravity for them and the players near them |
| Short Fuses | they explode a moment after dying; blocks are safe |
| Twice Dead | four in ten get up once |
| Thirsty | their hits heal them |
| Stormcalled | thunderstorm; every 5 s lightning speeds up and strengthens a few |
| Unseen | invisible until close or hurt |
| Cold Hands | hits slow and freeze |
| Under the Banner | those near a banner carrier take 40% less |
| Bad Blood | half as many again, and the two armies fight each other |
| Overloaded | slower, double supplies |
| Skipping | three in ten hits make them teleport |

Everyone who was there gets a war chest (a barrel with supplies of the armies that marched, horde spoils, and a relic coffer from a returning leader or every fifth rank) and the horde's own banner with its name, armies, twists, rank and night. Supplies are things the players could already make, never conveniences (Sophie: early ones water down the late upgrades).

Camps are display entities and mobs that stand still, so nothing in the world is changed. The leader's health is kept between 40 + 40 per level and three times that, because some leaders are ordinary mobs. The gravekeeper leads The Pit Opens here, because the executioner can only be hurt after a sprinting hit stuns it and no gun would ever stop it.

#### The camp before the raid

Sophie agreed on 2026-12-26: strike first, or trust your walls. Drop it if it isn't fun. raid_camp.js and raid_camp_looks.js, hand-written.

- A raid is made up the morning before it comes ("tomorrow night"), and its army camps 280 to 420 blocks from the base. The chat names the direction, the coordinates and the twists; smoke shows the way.
- One quarter per twist: about four guards who already fight by that twist, and its keeper. Killing one keeper takes that twist off the raid, and the other keepers slip away, so a camp only ever strips one. Not going costs nothing. The camp leaves when the raid starts.
- The leader's tent holds a book of orders that gives away the plan, the leader's trait and any grudge. Two barrels hold supplies, about 40% of a war chest.
- All 17 armies have their own timber, ground and centerpiece (a stolen locomotive, a broken infusion matrix, a giant bed, a fallen sky island and so on). A site too tight for the centerpiece goes without it.
- Real blocks, placed when a player comes within 140 blocks. Every replaced block is recorded in cc_camp_<id> and put back after the raid starts, once the land is loaded. Never near a bed, near blocks with an inventory, or in chunks where players have spent over 10 minutes. If there is no room it moves up to three times, then the raid comes without a camp.
- Guards can't be hurt by the camp itself or by each other, except over Bad Blood. Mobs that fly off, burn, fade or leave growths behind are kept out (CC_CAMP_NOT).
- Any error in a camp gives up that camp, puts the land back and leaves the raid alone.
- Building takes 0.2 to 1.1 seconds on the server, once per camp.

Test: /cc_raid start <storm|ring|siege|rite|duel|drop|any> <rank> [twist,twist], /cc_raid camp <rank> [twist,twist], /cc_raid end, /cc_raid show. This changes the real rank and grudges.

Thaumaturgic Concilium mobs no longer spawn naturally (its nine biome modifiers are overridden with neoforge:none in kubejs/data; the tainted-lands spawns stay). Some join the hordes instead (2, 4, 5 and 7).

Loot crates: FTB Quests' own mob drops count every dying mob as a boss (its check is whether the entity can use a portal, which a corpse cannot), so all crate drop weights are 0. server_scripts/circles_cogs/mob_crates.js drops them instead: Horde Spoils 5% from Undead Nights mobs and 1.5% from other monsters killed by a player, a Relic Coffer from bosses (a named list, or 250+ max health), nothing from passive mobs.

## Essentia (kubejs/data/thaumaturge/data_maps/item/base_aspects.json)

Generated, do not hand-edit. Thaumaturge works out most items' aspects itself from recipes; this file fills in every item it could not reach (14,723 entries) and merges with the mods' own aspect maps. `kubejs/circles_cogs/aspect_values.csv` lists each item, its aspects and what set them. Result on the test server: 28,228 of 28,231 items have aspects. The three left without are air, Thaumaturge's essentia crystal (its aspect lives on the stack) and Thaumaturge's quartz nugget (the mod cuts it to a ninth of quartz's 5 vitreus).

- Recipes first, using Thaumaturge's own rule: the ingredients' aspects added up, times 0.75, split across the output count. This also covers every recipe type the mod does not read itself: chisel tables (a chiseled variant copies its block), Botania, Blood Magic, Biomancy, Lili's Pottery, the foundry and so on. Mana, life points, vis and heat add praecantatio, victus, auram and ignis. Molten metal counts as its ingot per 90 mB.
- Names next, for pieces of a known block: a slab is half its block, stairs three quarters, a pane three eighths. Connected or rearranged variants copy their block, and an encased shaft is the shaft plus half its casing material. A bucket is the bucket plus its fluid. A spawn egg is the mob's own aspects from Thaumaturge's mob table, plus 3 praecantatio.
- Judged by hand for what no recipe makes: modded ores at the vanilla scale (iron ore is terra 5 + metallum 15), the TFMG, Big Cannons, Blazing Hot, Propulsion and Deep Dark ingots, Forsaken sin crystals, and wand rods and caps. Everything else goes by keyword (flesh, bone, gear, rune, fruit and so on, about 1,150 items), with a mod's own theme as the last resort.
- Fixed: around 75 metals and sheets that Thaumaturge had read as clay (they are cast in clay molds, and fluids carry no aspects). Steel had come out as aqua 1 + terra 1. Deep Void dark steel is now metal, not stone.
- No essentia from nothing: none of these items can be crafted from ingredients worth less than itself. Thaumaturge settles block/nugget pairs itself. A block worth too little to split (slabs, crates, wire spools) is raised just enough that its pieces keep at least 1.
- Rebuild: dump the test server, run asp/fill.py and asp/export.py, start the test server and read config/thaumaturge/aspect_index.json, then run asp/raise_step.py and asp/export.py again until asp/verify.py shows only those three items empty.

## Rebuilding

All scripts are generated by the build pipeline (recipes, components, cross-mod, ProjectE, quests, audit, research - research last). Edit the generators, not the output.

## Files

- `kubejs/server_scripts/circles_cogs/tierN_gates.js`, `capstone_gates.js`, `easing.js`: recipe changes
- `kubejs/server_scripts/circles_cogs/zz_audit.js`: logs `[C&C audit]` lines to `logs/kubejs/server.log` on world load and flags any bypass recipe
- `kubejs/startup_scripts/circles_cogs/components.js`, `kubejs/assets/kubejs/`: component items, names, textures
- `kubejs/server_scripts/circles_cogs/crossmod.js`, `crossmod_products.js` (+ matching `client_scripts/*_info.js`): cross-mod machine moves
- `kubejs/server_scripts/circles_cogs/components.js`, `consumers_t1..t5.js`: component recipes and the recipes that use them
- `kubejs/client_scripts/circles_cogs/tier1_info.js`, `components_info.js`: JEI notes where guidebooks are now wrong
- `kubejs/server_scripts/circles_cogs/projecte.js` (+ `client_scripts/.../projecte_info.js`): ProjectE recipes
- `kubejs/data/circles_cogs/thaumaturge/`: research category and entries
- `config/ftbquests/quests/`: quest book (text in `lang/en_us.snbt`)
- `kubejs/server_scripts/circles_cogs/trophies.js`, `kubejs/startup_scripts/circles_cogs/trophies.js`: horde trophies
- `kubejs/server_scripts/circles_cogs/hordes_by_finale.js`: hordes, and who gets a trophy (levels in `config/undeadnights_difficulty_config.json`)

## Known risks to watch

- Modded mobs in hordes are spawned outside their home biome or dimension. If one behaves badly (stands still, despawns, crashes), remove it from `hordes_by_finale.js`.
- The capstone needs a nether star, so the Wither is mandatory.

## Quest book v3 (top-down, paths)
Generator: `gen/quests_v3.py` (15 chapters, ~300 quests). Main chapters read top to bottom; every quest walks a path, shown as a tinted ring and name colour:
Hammer (making), Candle (magic), Shield (defence, hordes, bosses), Compass (dimensions, biomes, travel), Braid (gates and pack components).
Each main chapter opens with quest links to the earlier-chapter quests it builds on, and ends at a Braid gear that opens the next chapter.
Gates ask for one Shield build per chapter (iron kit, saw gate, sentry, autocannon, poppets, void arms), never for a horde kill.
Folded into the main road: Nether + fortress + blaze (Prologue), magic biomes + witches' well (I), jetpack + artillery + sentry (II),
Aether + Slider + airship maiden voyage + Dream World (III), Alfheim, End + dragon + elytra, Valkyrie Queen, Gaia, blood dungeon,
Nightmare, deep dark (IV), Outer Lands, Otherside, Deep Void, Pit, Warden, Wither, Eldritch Warden, Apostle (V).
Side chapters are compendiums laid out as branch blocks; they link to main-road quests, and "collect any N" quests sit in a finale row with lines hidden.

## Aether gate
The Aether opens at the end of Chapter II. Water no longer lights a glowstone frame; Skyborn Water (runic altar: water bucket, rune of air,
air crystal, glyphed plate, 2 glowstone dust, 10k mana) does, via the tag `aether:aether_portal_activation_items`.
Configs: `aether-server.toml` "Disables Aether Portal creation" = true; `aether-common.toml` "Enables Immersive Portals compatibility" = false
(Immersive Aeronautics bundles Immersive Portals; the Aether's IP compat pack would otherwise light portals with a water bucket and skip the gate).
Aether portals are therefore ordinary portals, not seamless Immersive Portals ones.

## Cross-mod round 3: rituals and machines (gen/crossmod3_gen.py -> crossmod_rituals.js)
One mod's thing made with another mod's own mechanic; each mechanic used once (item application twice):
- Biomancy primordial core <- NeoVitae alchemy array (living flesh + weak blood shard)
- Thaumaturgic Exploration dreamcatcher <- Witchery chalk-circle rite
- CEI blaze enchanter <- NeoVitae hellfire forge
- Aether incubator <- Biomancy bio-forge
- Aeronautics aviator's goggles <- Aether altar (enchanting Create goggles)
- Thaumaturgic Wonders timewinder <- Masterful Botany rune ritual (season runes around a clock)
- Create Thaumaturgy essentia pump <- item application (arcane casing + mechanical pump)
- Blazing Hot blaze mixer <- item application (blaze casing + whisk)
- Witchery voodoo poppet <- Create haunting
- Create Radar radar bearing <- New Age energising (turntable)
Each has a quest that describes the in-world method (Arcana, Workshop, Rails, Chapters III and IV).

### Unused data-driven mechanics (candidates for the next round)
Botania pure daisy / petal apothecary, ExtraBotany pedestal smash, Aether freezer, Biomancy digesting/decomposing,
TFMG vat/winding/coking, Diesel Generators hammering/bulk fermenting, CEI grinding, NeoVitae alchemy table/athanor,
Infinity collision portals, Witchery cauldron infusion/brewing, Farmer's Delight cutting.

### Exposure patches to write later (mechanic exists but is not data-driven here)
- NeoVitae Master Ritual Stone rituals (code-defined; only alchemy arrays are recipes) - expose a "ritual crafting" hook
- Thaumaturge dust-trigger multiblocks - data-driven but need structure blueprints authored for each
- Aromara arcane brazier, Forsaken Magic primewell, Thaumaturgic Wonders machines (alkahest vat, catalyzation chamber,
  coalescence matrix), The Deep Void soul forge - no recipe types exposed
- Vinery / Brewery / Meadow processing (fermentation barrel, brewing station, cheese form) - check for their own types,
  otherwise patch

## Wrapped consumers (components_gen.py `wrap()`)
Ten component recipes moved off the crafting grid into another mod's mechanic, component kept as an ingredient
(new ids `circles_cogs:wrapped/*`, original recipe removed; not marker-checked by the audit because custom
recipe types may not report ingredients):
- weighted ejector: Create deploying (arcane cog onto a depot)
- Botania brewery: Witchery distillery (mana gear)
- Witchery bear trap: ExtraBotany pedestal smash (hex plate)
- Witchery arthana: NeoVitae blood altar (sanguine ingot)
- Biomancy bio-forge: NeoVitae alchemy table (sanguine ingot)
- Aeronautics gyroscopic propeller bearing: Aether altar (skyforged frame)
- Witchery death-protection poppet: Biomancy bio-forge (vital gel)
- Botania gaia pylon: Masterful Botany mana infuser (elven circuit via natura pylon + another)
- Botania corporea index: Botania elven trade (elven circuit)
- Create Thaumaturgy void metal gearbox: Thaumaturgic Wonders catalyzation chamber (void core, alienist stone)

## Exposure patch survey (Dec 2026)
Already data-driven, no patch needed: Thaumaturgic Wonders catalyzation chamber.
Existing KubeJS addons checked: KubeJS NeoVitae (forge, tabula, athanor, array, altar; no rituals), KubeThaum (research),
KubeJS Blood Magic (Blood Magic, not NeoVitae). Nothing for The Deep Void or Thaumaturgic Wonders on 1.21.1.
Needs a small companion mod ("circles_cogs_compat", NeoForge + mixins), each adding a data recipe type:
- The Deep Void soul forge: MCreator procedure SoulForgeOnTickUpdateProcedure hard-codes soul shard + netherite.
- Thaumaturgic Wonders alkahest vat, coalescence matrix, flux distiller: logic in block entities, no recipes.
- NeoVitae Master Ritual Stone rituals: code-defined.

### Wrap batch 2 (21 more; 31 of 106 component consumers now use another mod's mechanic)
Create sequenced assembly: mechanical arm. Create mixing: clockwork bearing, stirling engine, New Age heater (superheated).
Create deploying: elevator pulley, train controls. Create item application: sequenced gearshift.
Create compacting: mechanical grindstone, Witchery censer. NeoVitae hellfire forge: quickfiring mechanism, cannon welder.
Botania runic altar: mana pump. Masterful Botany infuser: mana fluxfield, reinforced energiser. Witchery cauldron: alchemy catalyst.
NeoVitae alchemy table: CEI printer. NeoVitae blood altar: chalice. Biomancy bio-forge: teleposer. NeoVitae alchemy array: ritual reader.
Aether altar: gimbal sensor. Botania elven trade: natura pylon.
Plan: keep converting in batches, spreading across mechanics; avoid gate items whose quest text names a crafting route.

## Recipe audit v2 (gen/audit_gen.py writes the whole zz_audit.js)
Four checks on world load, ending with "[C&C audit] done: N warning(s)":
gates (including every wrapped and crossmod3 output, so any leftover recipe for them shows as UNEXPECTED),
markers, wraps (exists, original removed, contains its component and output) and exists.
Custom types that hide ingredients/results are read through the recipe codec (Recipe.CODEC to JSON) instead of being skipped.

## Circles & Cogs Compat mod (mods/circles_cogs_compat-0.1.6.jar)
Small NeoForge mod (ModDevGradle 2.0.150, NeoForge 21.1.268) built in the workspace; patches apply only when their target mod is installed.
- The Deep Void soul forge: mixin on SoulForgeGUIWhileThisGUIIsOpenTickProcedure; crafting now reads the mod's own
  the_deep_void:soul_forge_jei_type recipes (slot 0 + slot 1 -> slot 2, whole stacks at once, like the original), so new
  recipes work and show in JEI. Pack recipe: soul shard + steel -> nethersteel.
- Thaumaturgic Wonders alkahest vat: new type circles_cogs_compat:alkahest_dissolving {ingredient, result}; matching items
  transmute instead of dissolving for vis and float in the vat. Pack recipes: rotten flesh -> 2 flesh bits, bone -> 3 bone fragments.
  No JEI page; listed on the vat's JEI info tab.
Verified on a headless test server with the real Deep Void / Thaumaturgic Wonders / Thaumaturge jars: recipes parse, and a
self-test (-Dcircles_cogs_compat.selftest=true) force-loads both patched classes.
Next: Thaumaturgic Wonders coalescence matrix and flux distiller, NeoVitae master ritual stone rituals.
Note: Parchment mappings are skipped (its maven redirects to ldtteam.jfrog.io), and the IntelliJ idea-ext plugin is excluded
(plugins-artifacts.gradle.org); neither is needed to build.

## One-page quest book (0.3.17, Dec 23)
The whole book is one chapter, `config/ftbquests/quests/chapters/one_page.snbt`, 1,008 quests (0.3.19 added thirteen cross-area orders; `orders.js` holds the fertilizer recipe for one of them). It replaces the chapter files that the sections below describe.
- No chapter locks: recipes decide the order. Each dimension gates the quests that need its materials, and boss drops gate what is made from them.
- Quest, task and reward ids are kept, so finished quests stay finished. 237 quests were cut (headings, sightseeing, decoration) and 24 doubles merged.
- Size follows how many quests build on a quest or use the words it teaches, with landmarks set by hand. Links between distant quests show on hover (`dep_line_visibility`).
- All text was rewritten: a term is taught once in bold, later uses are underlined, explain themselves on hover and open the quest that teaches them. Jokes stay in subtitles.
- Boss drops (0.3.21, `boss_drops.js` in startup and server scripts, loot tables in `kubejs/data`): the Sun Spirit drops a Sunheart, a block that heats boilers like a superheated burner without fuel (Create's BoilerHeater registry, so basins ignore it). The Warden of the Pit drops the Warden's Shackle, the smithing template of the voidrium chestplate. The Bishop's Star of Lang replaces the ender pearl in the Mirror Gate infusion, which now makes two gates.
- Circles and Cogs is also a prerequisite of the ten old side areas' openers, next to what they already needed, so every area visibly starts from it. FTB fades lines to locked quests, so soft gold strokes (`line.png` page images) are drawn along all lines that leave it. Never add it to The Blood Altar, which needs only one of its prerequisites.
- The Deep Void is its own area (0.3.28) and needs Iron Hide, not The End: abductors take players there from the first night. Its bosses open with Onyx OR Dark Steel (`min_required_dependencies: 1`; never add an easy prerequisite to such a quest).
- FTB counts a kill only while the quest is open. The Apostle, the Warden of the Pit and the Gravekeeper therefore use advancements (two of them ours, `kubejs/data/circles_cogs/advancement/deep_void/`), so a boss killed early completes its quest once that opens.
- A place sits with its boss: The End beside the Ender Dragon, the Wither beside Fire Below, Echoes from Below and the Sculk Snapper in The Otherside's area.
- Gear before fights (0.3.30): Diamond or Better and Netherite or Better complete with any chestplate in the item tags `circles_cogs:chestplates/*` (chosen by armor value: 7 or more plus thaumium, then netherite's 8 armor and 3 toughness plus late-game sets). Big bosses wait for one of them. Boss kills are advancements (`advancement/boss/`), so early kills count.
- Estrogen (0.3.36) is a small optional area for the Estrogen mod's silly utilities. Nothing outside it needs its quests, and it should stay that way. Moths and Centrifuge moved there from The Workshop.
- Line colors: `kubejs/assets/ftbquests/ftb_quests_theme.txt`. The pack's own Thaumonomicon entries were rewritten in the same style (`kubejs/assets/circles_cogs/lang/en_us.json`).

## Quest book: coverage pass (gen/quests_cov.py, cov/)
Goal: every installed content mod has a place in the book. Method: cov/index.py reads registries (items, entities, structures,
biomes), lang, Ponder text and guidebooks straight from the jars; cov/adv.py indexes every mod advancement; quest tasks use real
IDs validated against both (the generator now fails on any unknown item/entity/structure/biome/advancement).
Metric (cov/metric.py: quests referencing each content mod, by its own registry namespace):
  before: 52/140 mods covered (88 with none, 24 with 1-2, 28 with 3+), 358 quests
  after: 140/140 covered (0 with none, 79 with 1-2, 61 with 3+), 717 quests
New side chapters: Field Journal (Animal Garden, Camerapture), The Stable (Icy's Better Horses, Horse Expert, Feeding Trough),
Builder's Yard (decor, furniture, storage, Supplementaries), The Factory Must Grow (TFMG, Blazing Hot), Addon Bench (Create addons),
Thaumic Annex (Forsaken Magic, Bases, Concilium, Tinkerer, Exploration, Wonders, Automagia, Aromara), Ruins and Relics (Lootr and
structure mods). Existing chapters gained Steam 'n' Rails, Propulsion, Extra Botany, Deep Void depth, Nullscape, Moog's, Infinity,
more biomes, villager/farm tools and Nether fruit.
Layout: side chapters with 4+ branches put loose quests in the middle under the root; the two biggest themes were split into
their own chapters rather than wrapped, since wrapped rows send root lines through the row above.

## The great move off the crafting table (gen/ov_gen.py, ov_core.py, ov_foundry.py, ov_sections.py)
The crafting table is a Prologue station. Everything after it is made on a mod machine. Scripts: `server_scripts/circles_cogs/overhaul_*.js`,
molten metals in `startup_scripts/circles_cogs/overhaul_fluids.js`, JEI notes in `client_scripts/circles_cogs/overhaul_info.js`.

Counts (build of 15 Dec 2026, every recipe loaded on the headless test server, 0 failed):
- 1,295 items have a new way of being made: 1,167 moved off the crafting table onto a mod machine, 90 metal storage items
  (blocks, ingots, nuggets of mod metals) moved to the compactor and the saw, 38 Sophisticated tier recipes gated.
- 117 recipes removed with no replacement: 108 ore-smelting recipes (the foundry replaces them) and 9 bypasses found by the audit.
- 26 consistency fixes (alloys mix molten, plain heat melts metal) and 23 new foundry recipe groups (melting and molds).
- Machines used: mechanical crafting 380, compactor 290, infusion 122, arcane workbench 116, runic altar 101, terrestrial plate 54,
  elven trade 31, hellfire forge 23, petal apothecary 18, chalk circle rituals 15, bio-forge 11, witch's cauldron 10, and a dozen more.

How items were routed: each item keeps its own ingredients and moves to the machine its tier and family call for.
- tech: T1 compactor (or a mixer for soft goods, or a casing pressed by hand), T2 mechanical crafters (a third of brass-age machines
  go to the arcane workbench instead), T3 to T5 mechanical crafters with a precision mechanism, elven circuitry, or a void-laced core added.
- magic: T1 to T2 arcane workbench, T3 and up infusion. botany: apothecary, runic altar, elven trade, terrestrial plate.
  witchcraft: spinning wheel (textiles), witch's cauldron, then chalk circles. blood: hellfire forge, bio-forge, alchemy table.
- Hand-written showpieces: 5x5 storage controller, track station, autocrafter, distillation controller; chalk circles for the master
  ritual stone, waystone, eternal catalyst, ender chest, recovery compass; a seasons rune ritual for the mana infuser; a bio-forged iron farm;
  an infused everlasting upgrade.
- Kept on the crafting table on purpose (bootstrap): shafts, cogs, water wheels, millstone, press, basin, andesite alloy, iron tools and armour,
  bucket, shears, shield, vanilla iron/gold/copper nuggets, ingots, and blocks, decorative blocks and furniture.

The foundry: a furnace smelts raw iron, copper, and gold into 6 nuggets only. A heated basin melts raw ore (120 mB), crushed ore (135),
ore blocks (240), raw blocks (1080), and clusters (225). Molten metal is cast on a casting depot (now a copper casing on a basin, by hand).
Alloys mix molten (brass, bronze, steel, cast iron, constantan, nethersteel). Bauxite electrolysis pours molten aluminum.
New fluids: molten lead, nickel, lithium, platinum, aluminum, constantan.
Melting down (gen/ov_melt.py, plan from melt/plan.py over the live recipes): 1,044 more things melt back into molten metal in a heated basin
(netherite and sturdy alloy need superheat). That covers every metal block, ingot, nugget and sheet of the 20 metals, plus tools, armour
and objects that are mostly metal (bars, doors, rails, catwalks, lamps, casings, Create parts made from andesite alloy). An item gives back
what its cheapest recipe put in, rounded down to 10 mB, so nothing melts into more metal than it took. A basin tank holds 1000 mB, so
bigger things (anvils, cannon parts) give 1000, and raw ore blocks now give 1000 (they were 1080, which never fit, so they could not melt).
Not melted: food (golden apples and the like), creative items, and magic items unless they are a tool or armour. Almost Unified is pinned so TFMG steel, cast iron, aluminum,
lead, nickel, and constantan are the canonical outputs, and Create brass.

Sophisticated Storage and Backpacks: in-grid tier upgrades stay in the grid (their contents survive) but need pressed plates and a chapter
part: arcane cogs (copper), andesite casings (iron), mana gears (gold), vis capacitors (diamond), elven circuitry (netherite). Upgrade cards,
tier items, stack upgrades, and controllers climb from the compactor to mechanical crafters to infusion.

Checks: `gen/tiercheck.py` confirms no main-chapter quest item is routed above its chapter and no new recipe needs an ingredient from a
later tier. The test server (`/home/claude/srv`, NeoForge dev launch with the instance jars) found and fixed: the audit script crashing on load
(Rhino const redeclaration), 9 bypass recipes, disabled items, and a vat recipe with too many inputs.

## The Spark workshop (gen/ov_workshop.py) - what replaced "pressed together in a compactor"
The compactor only does what a press over a basin really does: squeezing loose material into a block (TNT, casting sand,
powder charges, shot, stack upgrades) and stamping sheet metal into a shape (cauldrons, minecart bodies, doors, pipes, chutes,
burner cages, whisks, propellers, the brass hand). Compacting went from 234 builds to about 60; storage packing is unchanged.
- Before the deployer: a machine is its working part pressed into an andesite casing by hand. Mixer = whisk, fan = propeller,
  piston = piston pole, deployer = brass hand, saw = Saw Blade, drill = Drill Head. Saw Blade and Drill Head are new items
  (kubejs:saw_blade, kubejs:drill_head, startup_scripts/circles_cogs/workshop_parts.js), stamped in the compactor.
- After the deployer: anything with a real base part is built on an assembly line. The base rides the belt (a casing, an upgrade base,
  a rail, a chute, a clock...), deployers fit each other part (at most twice each, five fits), then a press or a saw finishes it.
  The transitional item is the base itself. Each line's first fit is unique for its base, so a deployer never starts the wrong job
  (checked against every deploying, item application and assembly recipe in the pack: 0 clashes).
- Two-part things are one deployer step (blade onto handle, cogwheel onto pipe, chest into minecart). True 1:1 variants are a
  wrench turn (vertical gearboxes). Inverted clutches and gearshifts get a redstone torch.
- Natural processes: rails, iron bars and chain are sawn from iron sheet; pressure plates are pressed sheets; the soul lantern is a
  haunted lantern; splashing and blasting sails are filled with water or lava by a spout, the other sails get their block deployed on.
- Loose raw materials with no part to build on go to mechanical crafters, same pattern (pistons, droppers, chassis, latches...).
- Bug fixed: filters, attribute filters, package filters, schedules and iron handles had been routed from their "clear" recipe,
  so they could only be made from themselves. Clearing recipes now stay; the real recipe is the one routed.
- Wrapped consumers fixed the same way: mechanical grindstone, censer, clockwork bearing, stirling engine and heater are now
  assembly lines instead of compacting or mixing solid parts.

Witchery ritual names: Witchery titles a ritual by looking its recipe id up as a translation key. gen/ritual_names.py gives each
of our rituals "Binding of the <result>" plus a tooltip, in kubejs/assets/circles_cogs/lang/en_us.json (runs after research_gen).

## Hand-made recipes, batch 1 (gen/ov_handmade.py)
The review found that only about 20 recipes were truly designed; everything else reused its old crafting grid on a new
machine. Batch 1 rewrites the 52 items the quest book actually asks for that were still on a rule route. They are
imported at the top of ov_sections.py, so they claim their items before the routing tables (which then skip them).
- Hearth: wooden household goods (cutting board, traps, cheese form, feeding trough) are carved from any log at the
  woodcutter, so the first chapter needs no brass. Herbal cauldron = stick set in a cauldron by hand; tea kettle =
  iron sheets pressed around a stick; sack = flax spun with string. Slicer = andesite casing + turntable + a knife.
  Trading depot = depot + emerald + electron tube. Villager booths are glass/emerald/bed layouts on crafters; the
  auto trader is a trader booth fitted with a precision mechanism, hopper and netherite.
- Rails and sky: schedule = obsidian plate pressed onto paper (4); binoculars = two spyglasses; radar monitor, thruster,
  liquid burner and lidar are assembly lines on the obvious base (brass casing, fluid tank, blaze burner, optical sensor).
- Workshop: distillation controller and oil scanner are built on a pipe / a clock; the ore drill is a drill head
  fitted with two iron blocks; the vein finder is an eye of ender steeped in the crucible (terra, sensus, metallum).
- Factory (TFMG): coke oven and blast stove are lined with fireproof brick and cast iron; the casting basin is filled
  with molten cast iron; copper spools are wound (8 loops of copper wire); rebar is sawn from a rebar pile; engines and
  the chemical vat are built on heavy machinery casings / steel tanks.
- Bench: hydraulic press = mechanical press + tank + copper block ram; industrial fan = industrial casing + propeller;
  handheld drill = drill head + brass grip; blaze balloon = sail tied over a blaze burner; centrifuge = tank + 2 pumps;
  pattern schematic = empty schematic inked pink; dashboard = display board in a brass casing.
- Arcana: iron witch's oven = furnace cased in molten iron; gravitite chest/sword = zanite piece infused with enchanted
  gravitite around a skyforged frame (Gravitite Infusions research); void chest/sword = thaumium piece infused with void
  metal around a void-laced core (Gifts from Below).
Every deployer start is checked against the live pack and claimed (no clashes); tiercheck stays clean.

## Hand-made recipes, batch 2: the compactor routes
35 of the 49 items still "pressed into shape in a compactor" now have a real recipe: lanterns are torches caged in
iron bars, fluid tanks and oil barrels are barrels clad in metal, the flywheel is a brass block seated on a shaft, the
steam whistle is gold wrapped round a pipe, the faucet is a pipe with a lever valve, keys are filed from gold on the saw,
the roaster is an iron grate over a campfire, the cookpot a cauldron lined with copper, sickles and cleavers are built
on a stick, the sophisticated storage tier upgrades are levers fitted with sheets, and so on (gen/ov_handmade.py, HAND2).
14 stay in the compactor on purpose: plain sheet forming (minecart, cauldron, iron door and trapdoor, watering can,
girder, foundry lid, shot, shot balls, spring, fluid and platinum pipes) and the three parts Create's own machines are
built from (whisk -> mixer, propeller -> fan, brass hand -> deployer), which must not need those machines.
Also: the light lens (its route had picked up the phantom-lens variant: a loop) is bound on the runic altar, and the
quickfiring mechanism takes any cast iron ingot (it asked for Big Cannons' own, which the unifier hides).

## Hand-made recipes, batch 3 (HAND4)
The mechanical-crafter fallbacks and the leftover compactor/mixer/hand routes. Rule from Sophie: a mechanical-crafter
layout of the original recipe is fine when a crafting table doesn't make sense; replace it only for a cool alternative.
So plow, seeder, crank and linear chassis stay laid out on crafters. New: knives and felting needles ground with
sandpaper, the mincer is an iron plate on a grindstone, the sprinkler a barrel filled at a spout, sails are wool
stretched on a placed frame, sticky pistons and stickers get slime by hand, the chain conveyor is a chain looped over
a large cogwheel, pulse repeater/extender/timer are a repeater fitted with brass / a torch / amethyst, the hourglass
is glass with gold caps and sand, the gas mask a leather cap with visor and filter, powder charges are packed by a
deployer, casting sand is mixed, and so on.

## Hand-made recipes, batch 4 (HAND5, HAND6, DROP): important items that only had their own mod's recipe
Ranked by how many recipes use them and by the quest book. Arcane stone is plain stone steeped in the crucible; the
transmitter is a lightning rod fitted with copper and redstone; soap is ash and pork fat boiled in a heated mixer;
canvas, awnings, rope and dark cloth are spun; refined cinnabar and gelling agent are mixed; the redstone root grows
in an apothecary; the millstone is a grindstone in a casing; the water wheel is slab paddles on a shaft (planks on a
shaft are Create's own cogwheel recipe); the cooking pot is a cauldron lined with iron; the nature's compass is a
compass dropped in a mana pool; thaumium and void plates are press-only. Left alone on purpose: each mod's signature
recipes (wand caps and rods, runes, casings, precision mechanism, the basin, mana pool, salis mundus, woodcutter).
Unpacking recipes (block -> items, rugs, repairs) are kept when an item gets a hand-made recipe.

## Hand-made recipes, batch 9 (HAND9, Dec 18): quest items still on their own mod's table recipe
Found with audit/candidates.py: items whose crafting recipe is still the mod's own, unchanged from its jar, ranked by
how many recipes use them and whether a quest asks for one (bootstrap items and mod signatures left alone).
Steam 'n' Rails parts are built on the belt on an andesite or train casing (handcar, semaphore, track switch, coupler,
remote lens on a precision mechanism); the fuel interface is a chute in a placed train casing, the whistle a brass reed
deployed into a copper ingot, the coalburner smokestack seven iron sheets compacted round a campfire. TFMG's turbine
engine and concrete hose are built on a heavy machinery casing; the thermite grenade is compacted. The configurable
gearbox is a gearbox seated in large cogwheels on the belt, the girder strut a girder split on the saw (2), the blaze
arrow an arrow spouted with molten blaze gold, the resonarium plate compacted, the album paper bound into a book and
quill, the jar a glass block corked with a slab. The Deep Void pendant and lantern keep their own recipes: the soul
forge is only found in the Deep Void, and the pendant is the way home.

## Progression depth (audit/depth.py, gen/quest_autodeps.json)
For every quest item: the cheapest route counting machines, heat and research, with each machine (and End and boss
drops) anchored at the main chapter whose quest first asks for it. Main chapters must need nothing from later;
side-chapter quests that do are given an extra prerequisite on the main quest that introduces the machine (written
to quest_autodeps.json, read by quests_v3.py; the audit reads the book with NO_AUTODEPS so the gates don't hide
themselves). Found so far: the jetpack wanted an elytra (now a rune of air in its place), and the Lesser Wonders
research asked for a nether star, which locked the athanor and hellforged metal behind the Wither (now a ghast tear).
Quest text was also audited against the live recipes (audit/questtext.py, audit/changed_quests.py).

## Hand-made recipes, batch 5 (HAND7): the generic magic routes
Replaced only where there is a better idea; Deep Void gear stays infused, Aether and Thaumaturge trinkets stay at the
arcane workbench, vanilla redstone stays at the arcane workbench (the braid). New: every void metal tool and armour
piece is infused from its thaumium counterpart around a void-laced core, and every gravitite piece from its zanite
counterpart (frame for the big armour pieces), the same way the void sword and gravitite chestplate already were.
Elementium tools and armour are traded to the elves as their manasteel counterpart plus elementium (HAND8); the
mana lens is a glass pane rimmed with manasteel; the open bucket is pressed from elementium in a bowl mold.
Manaweave cloth and red string are spun; light relay variants take their redstone part by hand; the pool minecart,
ghost rail and manasteel shield are deployed; red string blocks are cased in livingrock on an assembly line. Create
addon parts (portable interfaces, torsion spring, optical sensor, data link) are fitted into casings by hand.

## One recipe per saw input (gen/saw_unique.py, depcheck --saw)
The mechanical saw cycles through every recipe an input has, and a filter can only pick an output you already own,
so across the whole pack every saw input has exactly one recipe. Plank shapes (526 runtime recipes) are left to the
woodcutter; Big Cannons moulds moved from the saw to the woodcutter (any log); Diesel Generators molds, spring wire,
cartridge sheets, Create Casing shafts, the lightning rod, the zinc handle, the iron door and the spring moved to the
stonecutter; cast iron, steel and bronze ingots grind into nuggets in a millstone (their saw slot starts Big Cannons
assembly lines). Create's server config is shipped in config/create-server.toml (NeoForge 1.21.1 keeps server configs there, shared by every world) with allowStonecuttingOnSaw,
allowShapelessInMixer and allowShapedSquareInPress all false: otherwise the saw also runs every stonecutter recipe,
the mixer every shapeless crafting recipe and the press every square one, invisibly. Machines with a picker (woodcutter, stonecutter) are fine with many results; machines without one
must have one recipe per input (depcheck --conflicts for the rest, --saw for the saw).

## Every crafter (gen/ov_crafters.py)
Helpers for the 54 machines ov_core didn't cover, each copied from a real recipe of its type: the Create addons
(fan washes, sanding/seething/freezing sails, hydraulic press, pressure crucible, grindstone, cannon foundry, TFMG
blasting/casting/coking/polarizer/winding/distillation, Diesel Generators fermenting/molding/casting/distilling,
slicer, insolator), the farm and kitchen mods (mincer, drying silo, cutting board, crafting bowl, stove, cooking
pot, roaster, Meadow cook pot/cheese form/felting/woodcutter, pottery, Vinery wine and cider, Brewery, tea kettle,
brewing cauldron) and magic (shapeless arcane workbench, pure daisy, decomposer, bio-lab, athanor, hellfire
transforms, witch's oven, distillery, witch's cauldron brews). `python3 ov_crafters.py` writes one sample of each
into the test server (zz_smoketest.js, never shipped); all 54 load. Quirks: tea always carries an effect, the
athanor always needs a chance output.

## Dependency checker (gen/depcheck.py)
Works forward from what the world gives you over the live recipe dump: an item counts as reachable once one of its
recipes has every ingredient, its machine, its heat source and its Thaumonomicon research reachable. Research entries
open when their parents are complete and complete when their craft/obtain asks are met (and the research table exists,
for entries with research notes). Run after every server test:
  depcheck.py ITEM...    the tree that first makes each item, or the chain of missing pieces down to the loop
  depcheck.py --ours     everything our recipes make      --quests   everything the quest book asks for
  depcheck.py --all      every item some recipe needs      --hidden   our recipes asking for unifier-hidden items
  depcheck.py --conflicts  two recipes a machine can't tell apart (same input, different result); --basin adds
                           basin subsets (only a problem when items trickle in one at a time: Create tries big recipes first)
Shapeless machines (runic altar, infusion, mixer, ...) now refuse a second item with the same ingredients; the
second goes to a shaped station instead (that is why some axes are at the arcane workbench while their pickaxes
are infused). Rose quartz is a quartz BLOCK in a mana pool (4 out): single quartz in a pool is Botania's mana quartz.
  depcheck.py --saw        saw inputs our recipes crowd. The saw CYCLES through every recipe for an input (a filter
                           picks one), so crowding is waste, not a dead end; the press, fan, spout, millstone and
                           deployer don't cycle, so --conflicts also counts an assembly line's first step as a recipe there.
Early iron parts each have their own input: bars = ingot on the saw (3), rails = a bar in the press, chain = a bar on
the saw, trapdoors = an iron door in the press (2), chute = an iron sheet deployed onto bars.
Every recipe type in the pack is mapped to its machine (or to the crafting grid, or to nothing for in-world
conversions); a station naming an item that doesn't exist is reported instead of silently blocking. Special cases
outside the recipe list: salis mundus (a special crafting recipe) and TFMG's first magnet (lightning striking a
dropped magnetic alloy ingot; the generator quest says so).
Natural items: nothing makes them, NATURAL list/tags, stone families, other mods' crate pairs, weathered copper.

## EMC values (kubejs/data/circles_cogs/pe_custom_conversions/circles_cogs_emc.json)

Generated, do not hand-edit. Every item with a price is listed as a fixed ProjectE value (26,869 items). `kubejs/circles_cogs/emc_values.csv` lists each price and what set it.

- Source: the live recipe set, dumped from the test server after every KubeJS change (34,444 recipes).
- Anchors: ProjectE's own defaults (vanilla items, tag values for planks, logs, ingots and gems) are kept exactly as ProjectE has them.
- Everything made by a recipe costs its cheapest recipe: ingredients plus a charge for the work. Mana is 1 EMC per 100, vis 2, each essentia 16, a vis crystal 64, life points 1 per 10, superheat 32, heat 4. Casting molds are not consumed.
- Chance-only outputs (washing, haunting) and recycling (biomancy decomposing) do not set prices, so red sand does not make gold cheap.
- Items no recipe makes are priced by hand (key materials) or by category (stone 1, plants 8-32, mob drops by rarity, gear found in the world by rarity).
- Not priced, on purpose: ores (ProjectE's own rule, so silk touch plus fortune cannot print EMC), raw ores (ProjectE blacklists these too), spawn eggs, creative and structure blocks, random-loot bags, sequenced-assembly part-builds, and anything worth under 1 EMC (slabs of cobble, glass panes).
- Duplicate loops found and dropped from pricing: Infinity netherite slab/stairs back into blocks (also removed from the game, see consistency), Farmer's Charm mincer stone into two cobble, Nether's Exoticism jabuticaba wood, Deep Void rotten logs from planks.
- Metal is priced consistently (Dec 18): every metal's ingots and nuggets are anchors (ProjectE's price where it has one,
  else the METAL table), molten metal is worth exactly the ingot it casts into (no cheap route lowers it), and anything
  that melts is worth at least the metal it melts back into (103 items raised, "melt floor"). Before this, cheap
  routes (a gold nugget transmuted in the crucible, a createdeco sheet standing in for a createcasing one) let you buy
  an item, melt it, cast an ingot and burn it for more EMC. Tag members are only interchangeable for pricing where the
  unifier really merges them. A fixed price over three times an always-available crafting recipe for it is capped at
  the recipe (trident, name tag, rotten flesh). emc/meltcheck.py lists any melt that still pays: it should print 0.
- Rebuild: dump the test server (srv/devscripts/zz_dump_recipes.js), then run emc/run.py, emc/export.py and emc/meltcheck.py in the build workspace.

## Quest book v3 (gen/quests_v3.py, gen/book_main.py, gen/side/, gen/layered.py) - 1.0.20 to 1.0.24
- Side chapters are rewritten in gen/side/*.py with REDO(key, ...), run in sorted order after book_main. A quest moved
  between chapters keeps its progress through home=<old chapter>. zz_desc_*.py files deepen text without changing keys,
  tasks or deps; zz_more_thaum.py appends quests to Auromancy, Golemancy and Automagy, and Essentia Works.
- Single checkmark "gate" quests are gone (GATES in quests_v3.py); their dependents inherit the gate's prerequisites.
- Layout: main chapters top-down (Sugiyama). Side chapters: spokes, then a force pass (gravity to the hub, pairwise
  repulsion push=2.0, edge springs spring=0.6, then exact overlap clearing). Orphans and bare links hang off the
  first real hub for layout only. Collector finales sit centred below everything with their lines hidden.
- Halos: HALO(s) rounds the ring to half grid units so it lands on FTB's 4 px zoom steps and stays centred.
- Mechanics claims in quest text are checked against the mods' own lang/research pages where possible.

## EMC pass, 1.0.25 (emc/run.py, emc/capfix.py, emc/export.py)
- The EMC file now lives at data/projecte/pe_custom_conversions/zz_circles_cogs_emc.json and sets every value both
  'before' and 'after', so ProjectE's own defaults (trident, name tag, saddles, chest boats) cannot override it.
- Conversion floors: anything that smelts, blasts, or runs through a Neo Vitae machine into a fixed-price item is worth
  at least that item (Neo Vitae dusts were 58 EMC and smelted into diamonds, emeralds, and netherite scrap).
- capfix.py: no output of an ordinary crafting recipe may be worth more than the recipe costs. Outputs that cannot drop
  (they melt or convert into more) raise their lone ingredient instead (raw ore blocks are now nine raw ores' worth).
- Melt plan: a tag of mixed metals (an iron or gold ring) no longer counts as metal, so Aether ice rings and pendants
  stop melting into gold.
- Loops removed in game: jabuticaba planks no longer cut back into branches, and the mincer gives one cobblestone per stone.
- Verified on the test server: 26874 of 26886 values match the live ProjectE map exactly. The other 12 are raw ores,
  which ProjectE itself keeps at 0.

## Version numbers
The pack is numbered 0.x until it has been played through. Builds 1.0.1 to 1.0.25 were renumbered: 1.0.25 is 0.2.0.
Headings below keep their old 1.0.x labels. 0.2.x is for fixes, and 0.3.0 is the next deliberate milestone.

## Factory lines run end to end (0.3.7, full pack on a test server)
- Andesite alloy from cobblestone and lava: three drills and three millstones at 64 RPM made 801 alloy in 168,000 ticks
  with no jam (about 45 minutes per 256, 100 mB of lava each). Wash on a 14 block belt at 32 RPM under a 128 RPM fan.
- A flat one block gap between water and lava turns the lava source to obsidian when the gap opens. A hole beside the
  water prevents it. A Create drill over a belt never opens the gap, so primed flat builds keep running.
- Only brass funnels filter. Funnels cannot move items from a chest straight into a deployer; chutes and hoppers can.
- Precision loop: 30 blocks of belt ran 28 sheets cleanly and locked up for good when a chest poured in 64.
- Parcels: the frogport must stand on the packager at both ends. The packager needs a redstone signal and a sign.

## Infusion trigger and reactor (0.3.8, full pack on a test server)
- Infusion trigger: refuses with no matrix awake or an incomplete altar, starts on a redstone pulse when ready, about 20 seconds
  a run for infused seeds. Pedestals were filled by command, so loading them by mechanical arm is not covered.
- Altar stability: a bare symmetrical altar finished one run, then lost crystals in the second and stayed stuck "infusing".
  Twelve candles (three colours, four each, mirrored through the centre) held stability at 25 for 8 of 8 back to back.
- Reactor: 3 rods in a row, acceptor and vent on the ends. 9 heaters under a 3x3x4 boiler gave heat 12 to 13, 9 engines at
  64 RPM, rods stayed under 600 heat. 3 heaters with no boiler: rods levelled off near 16,000, below the 26,000 limit.
  No vent: rods became corium after 1,800 to 2,000 ticks. A rod loads 12 fuel, 28,800 ticks each.

## Recipe clashes (0.3.9)
- All 35,637 loaded recipes were dumped from the server and compared per machine for overlapping inputs. Fixes are in
  `zx_recipe_clashes.js`. Scripts: project files, "factory line tests" (zz_dump.js, clash.py, all.py, sub.py).
- Precision mechanism: gold sheets always worked. Brass sheets on the same line became incomplete steam engines (Create Stuff
  and Additions), because that recipe also began with a cogwheel and a large cogwheel. It now begins with the propeller.
- Left alone on purpose: crafting grid clashes (Polymorph offers the choice), recipes told apart by mould, will, chalk, biome, or
  aspects, and basin alloys whose metals can melt early (a basin filter solves it, tested with brass).
- When adding a sequenced assembly, compare its start item and first step with every other recipe on that machine.

## Portable Drill enchantments (0.3.10, compat mod 0.1.2)
- `create_sa:portable_drill` is now in the `minecraft:enchantable/mining` and `mining_loot` item tags: Efficiency, Silk Touch and
  Fortune, from the table or an anvil. A few modded mining enchantments also fit through an anvil (Thaumic Tinkerer's tunnel,
  shatter, disintegrate and flaming touch among them). Those were not tested on the drill.
- `PortableDrillMixin`: the extra blocks of Digging and Chunk Eater drop as mined with the drill, so Silk Touch and Fortune apply.
- New enchantment `circles_cogs_compat:slow_burn` (I to III): water and lava per block go from 10 mB to 5, 3 and 2.
- The tags, enchantment and its name are inside the compat jar. Create Stuff and Additions only switches Chunk Eater on when a
  player logs in, so server tests without a player must set that flag themselves.

## Guide books and JEI (0.3.11, compat mod 0.1.3)
- The pack replaces 289 crafting recipes that the guide books of Botania, Extra Botany, Neo Vitae, Witchery and Icy's Better
  Horses show, which left those pages blank. The books now show the item and the machine that makes it. The list is
  `circles_cogs_book_recipes.json` in the compat jar, made by `book_recipes.py` (project files, "factory line tests") from a game
  log and a recipe dump. Run it again after replacing more recipes, or when an item moves to another machine.
- Patchouli books: JEI's recipe and uses keys work on items again.
- Polymorph and JEI 19.76: the + button picks the recipe that was clicked again. Polymorph still logs that its own JEI module is off.
- Estrogen: its recipes show in JEI again (wrong recipe class, and a crash on a mod's cauldron without interactions).
- Tested in a full client without Sodium, Iris, Colorwheel and Entity Culling.

## Composters take dropped items (0.3.12, compat mod 0.1.4)
- `ComposterDropMixin`: compostable items lying in a composter go in, one every four ticks. While it is full the rest wait on top.
  Same fill chances as by hand. Anything that can't be composted just lies there.
- Items rest 5 pixels up in the bin instead of 2. Any lower and a chute under the composter swallowed them uncomposted.
- Works: thrown items, a chute above (touching or with a gap), a belt ending in a chute. Bone meal comes out through a hopper,
  chute or extracting andesite funnel underneath, not through the sides. An open belt end throws items over the composter.
- Tested on the full-pack server: composter.py and composter_belt.py (project files, "factory line tests").

## Deep Void sky with shaders (0.3.14, compat mod 0.1.5)
- Complementary draws every dimension it doesn't know as the Overworld, so the Deep Void had a night sky with clouds and stars.
- `DeepVoidShaderSkyMixin` (Iris `ShaderPack.getProgramSet`): the Deep Void and the Pit use the shader pack's End, because falling
  out of the End leads to the Deep Void. That covers sky, fog and light, and works for any shader pack that has an End.
  A shader pack that lists the Deep Void in its own `dimension.properties` is left alone.
- Without shaders nothing changes: the sky stays the mod's own plain black.
- Tested in a client with Sodium, Iris, Colorwheel and Create on Complementary r5.10.1, Reimagined and Unbound styles.

## Deep Void colours by biome (0.3.15, compat mod 0.1.6)
- Replaces the plain purple End look of 0.3.14. The Deep Void still uses the shader pack's End programs, in its own copy where
  `VoidSky` swaps the End's colours for two uniforms, `ccVoidSky` (sky, fog, stars, aurora) and `ccVoidLight` (light on the ground).
- Colours per biome are in `config/circles_cogs_void_sky.json`. White is the default. They fade over a few seconds at a border and
  are read again when the shaders reload.
- The Pit (biome `the_gaol`) is black without stars or aurora, like the void under bedrock.
- The colours are matched by name in Complementary's code (`endSkyColor`, `endLightColor`, `endOrangeCol`, `DrawEnderBeams`). A shader
  pack without those names shows its ordinary End in the Deep Void.

## Bundles and Sophisticated Storage (0.3.20, compat mod 0.1.7)
- Bundle API is only a library and adds no items, so the compat mod adds three bundles on top of it: Stitched (2 stacks),
  Copper-Clasped (4) and Brass-Clasped (8). `bundle_upgrade` is a shaped recipe that keeps the contents and works out the new size.
- Sneak and right-click any block of the Sophisticated mods with a filled bundle (vanilla ones too) to empty it in. It goes through the
  block's item handler, so controllers sort across the network and filters apply. The click always ends there, because a bundle's
  own use throws everything on the floor.
- In a menu: with the bundle on the cursor, right-click a backpack or Sophisticated shulker box item to pour it in.
- Bundles do not go into bundles, since a vanilla bundle weighs the same full or empty in a Bundle API one.
- `BundleContentEqualityMixin`: two copies of the same filled bundle now count as equal, for filters, memory slots and client sync.
- Not tested: storage on moving Create contraptions. Its menu shares the code of the normal one; the sneak-click does not cover it.

## Crafter recipes without gaps (0.3.22)
- Mechanical crafters only pass items to a crafter they touch. Diamond boots ("X X", "X X") therefore fell into two halves when built as
  drawn; they only worked with two extra crafters under slot covers in the empty column, which the recipe viewer doesn't show.
- Every mechanical crafting recipe must have its ingredients touching side to side in one piece, diagonals don't count.
- 18 recipes were redrawn with the same ingredients: diamond, gold, brass and dark matter boots (now 2x2), dark and red matter shears,
  the TFMG steel, aluminum and lead swords, shovels and hoes, steel and aluminum pipes, and the pumpjack head.

## Separate quest progress (0.3.34, compat mod 0.1.12)
- Quest progress belongs to each player, also inside one FTB party (questsplit, QuestSplit*Mixin). FTB Quests keys progress by team id and a
  personal team has the player's own id, so lookups by player go there. Joining or leaving a party changes nobody's quests.
- At their first login a player who is in a party copies what the party had finished (flag `circlescogs_own_quests` in player data).
- Rewards were already per player. Hordes still come once per world.
- Replaces `/split_quests` (0.3.23), which made a player leave the party.
- `config/xaero/lib/common.cfg` has everyone_tracks_everyone on, so players see each other on the map outside a party too.
- Tested on a server with fake players (joining, leaving, rejoining, items, rewards, restart) and with a real client in a party.
  Not tested: two real clients at once, task screens shared by a party, repeatable quests (the pack has none).

## Quest search (0.3.25, compat mod 0.1.8)
- Magnifying glass on the right of the quest page, or Ctrl+F. It replaces FTB Quests' own Ctrl+F list, which is a separate screen and only knows titles.
- `QuestSearchIndex` looks through titles, required items, rewards, subtitles and descriptions. Every typed word has to match. Whole words come before
  word starts, titles before items before rewards before running text. Hidden quests stay hidden.
- First Enter or click moves the map to the quest and rings it, the second opens it. Up and Down step through the results. Results on screen get a white ring.
- The panel is an ordinary panel, because the library darkens everything behind a modal one.

## Quest page speed (0.3.27, compat mod 0.1.9)
- FTB Quests sent every dependency line (about 1,700, on screen or not), halo, shape and item to the graphics card on its own, and worked
  out each quest's visibility many times a frame by walking back through its prerequisites. One page for the whole pack made that slow.
- `questperf` collects them into a few batches and keeps each quest's visibility for one frame. Lines outside the panel are skipped.
  The picture is the same: quests that overlap go to separate layers, so what covers what does not change.
- Items with their own renderer (heads, some machines) are still drawn one at a time. Edit mode draws images as before.
- `QuestPerf.enabled = false` switches back to the original drawing, for comparing.
- Software rendering, one screen: normal zoom 23 ms to 7 ms and 1,450 draw calls to about 60; fully zoomed out 129 ms to 44 ms and 5,800 to 264.

## Quest graph (0.3.29, compat mod 0.1.10)
- The quest key opens our own live graph (`questgraph`) over FTB Quests' data: same quests, rewards and progress. The book button on the right
  switches to FTB's page and back, and the choice is remembered. Editing always happens on FTB's page.
- Search words: free text, `area:`, `mod:`, `kind:`, `is:`, `step:`, and `-` in front to leave something out. Color groups take the same words. Right click a quest for its local graph.
- Areas, their colors and mod families come from `kubejs/assets/circles_cogs/quest_graph.json`. Regenerate it when quests are added or change area.
  Its `fights` lists quests that ask for one of our kill advancements, so they keep their Fight and mod tags (0.3.31). Its `defaults` can hold settings copied from the graph, which then become everyone's starting look.
- Each player's changes go to `config/circles_cogs_quest_graph.json`, which is not part of the pack. The search text is not kept.
- `GraphSim` is the physics: links pull, quests push, areas hold together. A quest that needs any one of several counts its steps from the nearest.
  Pushes act on every quest, pulls only along links (Sophie, 0.3.66): "Big quests pull harder" strengthens a big quest's own links, and links
  between areas get as much of that as "Links between areas" lets through. "Big quests push harder" pushes
  every quest on the map. "Link length force scale" is how the pull of a stretched link grows with its length: 1 in proportion, 0 the same at any length, below 0 weaker when long.
- Area names are for the overview. They fade out as you zoom in, on the graph and on FTB's page (0.3.70, `QuestNameFadeMixin`), except for whoever edits the page.
- A quest's lists of dependencies and dependents (FTB's own, on both pages) stay on the screen and scroll by themselves (0.3.65, `QuestSideListMixin`, `QuestSideScrollMixin`).

## Bundle controls, tiers and stack upgrades (0.3.37, compat mod 0.1.13)
- Controls follow the vanilla bundle of 1.21.2 and later: left-click in, right-click out, scroll over a bundle to pick the entry, tap use to
  drop one stack, hold for the rest. `PackBundleItem` does this itself instead of using Bundle API's click code. The scroll pick is sent to the server
  (`SelectEntryPayload`) and is cleared when the mouse leaves the slot. The scroll is taken before Mouse Tweaks and Sophisticated see it.
- Stitched costs one string and one leather, as in vanilla. New tiers: Gold 12 stacks, Diamond 18, Netherite 27. Brass stands where iron is in
  Sophisticated's own line.
- One stack upgrade (storage or backpack) per bundle multiplies its size, up to 4096 stacks. Right-click the bundle with it. Swapping hands
  the old one back, and a bundle that is too full refuses a smaller one. Alone in a crafting grid the bundle gives the upgrade back.
- A bundle keeps one entry per kind of item, so `BundleBigStacksMixin` lifts the limit of 99 per saved stack. At most 256 kinds.
- A slot with two or more equal bundles (stack-upgraded storage) ignores clicks into the bundle. Before this, items put in were copied.
- 0.3.38 (compat mod 0.1.14): the tooltip explains nothing about controls, by Sophie's taste. It names the entry that comes out next.

## Bio-forge automation (0.3.39, compat mod 0.1.15)
- The bio-forge keeps the recipe selected when its screen closes. It takes that recipe's ingredients (enough for two crafts) and nutrient fuel from any side, crafts every 2 seconds, and only gives out results. A recipe change pushes the old ingredients to the output.
- The screen opens on that forge's own recipe. Before, it opened on the last one picked at any bio-forge, so looking into a second forge would have changed it.
- Tested on the full pack server: hoppers, Create funnels, one ingredient flooding the forge, a recipe change, breaking the block, a restart. Screen checked in the real client.

## Dyed bundles (0.3.41, compat mod 0.1.16)

- Any of the six bundles plus one dye, in any grid, gives that color. Dyeing again changes it. Contents, stack upgrade and name stay, and the color stays when the bundle goes up a tier.
- The color is the vanilla `base_color` component. The game recolors the vanilla bundle pictures from palettes in the compat mod; the clasp keeps its tier look.
- Bundles inside bundles stay blocked (Sophie, 2026-12-23).

## Thaumostatic Spire and curio slots (0.3.43, compat mod 0.1.17)
- The spire only refueled a harness in the armor and hand slots, so one worn in a curio slot ran dry next to it. An empty harness still shows
  its gauge but won't switch on. `SpireCurioHarnessMixin` gives the spire the harness the player flies with, wherever it is worn.

## Textures (0.3.44, compat mod 0.1.18)
- All of the pack's own item icons, the Sunheart (now animated), the research tab icon and the bundle clasps were redrawn to match Create, Thaumaturge and
  Botania: fixed color ramps, light from the top left, colored outlines, tilted plates. Bundle clasps are overlays, so they work on every dye.

## Harness log (0.3.45, compat mod 0.1.19)
- For the harness that fails for guests in an open-to-LAN world: each press of its key logs the state that decides flight, on the player's side
  (at once and a second later) and on the host's (before and after). Search latest.log for "Harness". Remove `HarnessLogMixin`,
  `HarnessClientLogMixin` and `HarnessState` once the bug is found.

## Blood altars and mechanical arms (0.3.46, compat mod 0.1.20)
- The altar is an arm target. Arms lay in one item, only if the altar has a recipe for it at its tier (or it is a bound orb).
- An arm takes out only what the last recipe made, junk no recipe uses, or an orb that is done. The altar saves which item it made.
- A result may itself be the next recipe's input (tabulae). The arm takes it at any grade its targets accept, so a filter on the target picks the grade.
- An arm swapping items resets the altar's work. The altar rechecks its item only every five seconds, so the new item would inherit the old recipe.
- Hoppers and funnels still pull unfinished items.

## Performance, first batch (0.3.48, compat mod 0.1.21)
Measured on a cloud machine with the full pack: world update 13 to 16% less processor time and 29% less garbage, new terrain 4 to 9% faster,
client update (20 times a second) roughly 10 to 25% shorter. Classes: package `perf`, mixins `Perf*`.
- Biome lookup (`BiomeZoom`): only works out corners that can still win. Same result as the game in 20 million random positions, 3 times faster.
- Subtle Effects: rolls the odds of spores, pollen and fireflies before the biome and light checks. Same odds. Looks for chests only in blocks
  that have a block entity.
- Fzzy Config: reads its conditions without a lock.
- Atmosphere: goes straight to the world's weather while there is no local weather.
- Blazing Hot: keeps its list of lava-like fluids. Witchery: skips the mirror check while nobody is stuck in one.
- Create Radars: keeps its cleaned debug names. TFMG: looks for used-up oil deposits once a second instead of every tick.
- Infinity: its cap on the aquifer index is done inline (`PerfTransforms`, bytecode edit after all mixins are applied).
- Streams Reflowing is about 15% of terrain generation, but its author forbids decompiling it, so leave its code alone.

## Performance, second batch (0.3.49, compat mod 0.1.22)
Same cloud machine: client update (20 times a second) 5 to 13% shorter, and the parts below fell from about 10% to 5% of the render thread.
The server gains about 1%, too little to see in tick times.
- Subtle Effects: runs several effects for each mob, and all of them now share one check of whether it is alive and near (`EntityReach`).
  Finished effects are cleared in one pass. The first roll for fireflies and spores uses a lighter random source (`Dice`), same odds.
- Curios: searches by item or plain filter look at the slots directly (`CurioSearch`). The old cache built its key from the item's components
  as text (90 microseconds a search on five vanilla items, now 0.2), and gave outdated answers for the rest of a tick in which a slot changed.
- "Is it on fire": asks whether it burns before asking whether it is immune, because Create reads saved data for the second question.
- Alconautics: skips four of its five size attributes for mobs of normal size.

## Art for the biggest quests (0.3.50, compat mod 0.1.23)
- The 26 quests of size 2.8 and up have their own 48x48 pictures in `textures/quests/art/`, set as quest icons (`ftbquests:custom_icon`), so they show on
  the graph, on FTB Quests' page, in search and in notices. Drawn by script in the style of the item icons; rebuilding the quest page needs them applied again.
- The graph keeps all pictures in one texture (`GraphArt.makePictures`), so they cost one draw call. They fill the quest's shape, and are darker while it is locked.

## Progression check (0.3.51, compat mod 0.1.24)
Every quest item was traced from raw materials through the loaded recipes, drops and research; quest text was compared with recipes and mod code.
- The elven portal makes the first trade it can pay for, in no useful order. A mana pearl alone makes pixie dust, so elven circuits could never be made.
  `ElvenTradeOrderMixin` puts trades with more ingredients first. A pearl that waits four ticks without a circuit still becomes pixie dust.
- `dead_ends.js`: sin shards from vice crystals (the sin foci need a real shard and only wrath shards drop) and an infusion for the bound djinni
  (its only recipe was an Occultism ritual).
- Fundamentum relics exist only through data files, so `data/circles_cogs/fundamentum/relics/` adds the Crimson King and the Avatar of Corruption.
- Molten brass and neon tubes asked for more fluid than a basin holds (1,000 mB for each fluid).
- Two quests asked for items without a recipe: the potato crate (now Farmer's Delight's) and the propulsion wing (now the copycat wing).
- Run on a test server: elven trade, track, hexwrought mixing, thaumic mechanism with warded spouts, biodiesel piped into a Task Screen.

## Performance, third batch (0.3.52, compat mod 0.1.25)
- Entity Culling's own thread used about 13% of a core all the time, more than the whole client update, and 95% of it went to tracing rays
  to things that were hidden and still are. `HiddenMemo` skips a check while neither the thing nor the camera moved enough to matter, for
  5 ticks at most; everything is checked again when a block changes within 12 blocks. Now about a third (6.3 to 2.2 ms per tick, standing,
  walking and sprinting). About 1 in 5,000 skipped checks would have shown something, a quarter of a second earlier at most.
  A faster ray walk gave the same answers but only 20% more, so it was left out.
- Ambient particles: looks up biomes only if one within reach has drifting particles (`QuietBiomes`). Half of that pass was biome lookups.
- Particles in open air skip the search for blocks to bump into (`OpenAir`).
- Sophisticated Backpacks asked each mob twice a tick for backpack data and made an empty tag for the answer. Sable made a chunk table for
  every move of every entity. Both gone: about 11% less garbage from the world update, tick times unchanged.

## Crafting methods (0.3.53)
Every recipe the pack adds or changes was checked against the code of the machine that runs it, then run through that
machine's own recipe choice on a full pack server. Tools and tests: project files, "recipe checks".

Fixed because the machine could not do it:
- Botanical brewery: the witches' distillery has two input slots, the recipe had three inputs.
- Hunter helmet, leggings, boots: a rite is started by the recipe with the longest item list whose items are each present
  at least once, so the chestplate answered for every piece. Leather is now one entry with a count, plus the matching leather piece.
- Super packing tape: a basin holds only one of an unstackable item. Now mechanical crafting.
- Nitropowder, testosterone powder (mods' own): a millstone never finishes a recipe with no processing time.
- Amber, cinnabar and zinc mining rites (mod's own): same starting items, so only amber ever ran.
- Flux amalgam (mod's own): an unheated basin turned the quicksilver into the other quicksilver first. That conversion is now heated.

Fixed because it cost or gave the wrong amount:
- Track observer, penalty anchor: applying an item by hand places one block whatever the count. Two results of one each give both.
- Mixed, fruit and nether salad: the cooking pot asks for the serving bowl itself, so the bowl was paid twice.
- Athanor: the infusion catalyst is used up even if it is reusable, so it ate the blood orb. The orb now sits on a pedestal.
- Rune of the Orb: the hellfire forge fills the first ingredient that fits, so the strong orb could take the weak orb's place.
- Alkahest vat (compat mod 0.1.26): products over one stack were lost.

Rules that catch recipes out:
- Millstone: processing_time is required. Basin: 9 item slots, one slot per item kind, two fluids of 1000 mB in and out, four items out.
- Item choice: most machines take the first recipe that matches. Order overlapping ingredients strictest first.
- Mechanical crafters: ingredients must touch side to side. Normal crafting recipes are tried first.
- Witch's cauldron: one of each item, thrown in order. Rites: 16 stacks, and the longest matching list wins.
- Distillery 2 inputs, spinning wheel 4 stacks, hellfire forge 4, alchemy table 6, cooking pot 6, bio-forge 5 kinds, runic altar and apothecary 16.
- Tested in the game's code, not by hand: research gates, altar power and essentia supply were not part of this check.

## Machines that pick the wrong recipe (0.3.54, compat mod 0.1.27)
- A filter needs the item (or a bucket of the fluid) first, so it doesn't count as the way to get the first one.
- Saw: checked every item on the live machine. One recipe per input still holds, copper ingots match none.
- Basins (`BasinBiggerRecipeMixin`): 79 mixer and press recipes contain a smaller one, which used to start while the
  rest was being loaded. Without a filter, the small one now waits until nothing useful has arrived for 4 seconds. It
  runs without pauses after that, and waits again after a minute without use. It never runs while the bigger recipe is
  complete and only its output is full.
- Loading slower than one item per 4 seconds still starts the small recipe.
- Two recipes that turn a fluid into each other (blood, slime, quicksilver, experience) only use the input tanks, so
  the result isn't turned back.
- Elven portal (`ElvenTradeOrderMixin`): the same 4 second wait.
- Seven nuggets make a truss, nine an ingot. For the first truss put in exactly seven.

## Performance: starting sounds without waiting (0.3.55, compat mod 0.1.28)
- The game waited, on its drawing thread, for the sound thread to hand out a slot for each new sound. Sound Physics traces echoes on that
  same thread, so every new sound waited for the echoes of the ones before it: 4.5 s of every minute in Sophie's base, the largest part of
  the longer frame in each game tick.
- `SoundHandover` gives out the handle at once and fills in the slot on the sound thread, ahead of anything the handle is told to do. Echoes
  are unchanged. The game still waits when fewer than 16 slots are free, when 64 sounds are waiting, and for streamed sounds (music).
- Sound Physics took the last sound the game started to be the one it traces. Handles now carry their own name and category.
- In one session with 60 test sounds a second: 2.2 and 1.1 ms per sound the old way, 0.16 and 0.06 the new way. All sounds started,
  on average no later than before. `SoundHandover.enabled = false` gives the old waiting back for comparing.

## Decomposer loop (0.3.56)
- Living flesh only comes from flesh blobs, blobs only from a primordial cradle. The cradle needs a primordial core and
  vital gel, and vital gel needs bile from a decomposer. So the decomposer and the core must never need living flesh.
  The only ways out were cradles in buried worm structures and a vault chest.
- Decomposer infusion: catalyst is a flesh block. Core array: flesh bits. Bio-forge recipes keep living flesh.
- The core's EMC went from 32768 to 258 (its ingredients), or cores would have been free EMC. Cradle and decomposer follow.

## Quest prerequisites (0.3.57)

Every quest was traced to what its items really need: recipes, the machine that runs them, Thaumonomicon research with its parents and required items, blood altar tier, witch's altar power, dimensions, mob drops and structure loot. A link was added only where the quest's items can't be made without the other quest's item. Links already implied by another prerequisite are left out, and links longer than 9.5 units are hidden until hovered.

- 261 prerequisites added and 9 removed. Quest ids and positions did not change.
- The first whiff of magic comes from a rowan sapling in the witch's oven. The distillery needs an attuned stone, which needs a whiff.
- Order in witchcraft: oven, clay jars, exhale, cauldron, mutandis, rowan, then the altar and the distillery. Tears need altar power, so they come after the altar.
- `the_deep_void:lavendite_shard` can't be obtained. The ore drops `the_deep_void:lavendite`.
- The Blood Altar needs only one of its prerequisites on purpose.
- Every Guardian of Gaia fight, the Ego included, needs four gaia pylons, so those quests wait for the mana infuser and natura pylons (0.3.74).
- Rune rituals do nothing until the player has drunk from the Well of Mimir (full gjallarhorn from an yggdrasil branch, which takes terrasteel). Mjöllnir's center tablet drops only from the hard mode guardian after that.
- Void Seeds waits for Closing a Rift (0.3.71). Rifts almost never collapse without a causality collapser, and the collapser's research only needs a rift to be scanned, not void seeds.

## Quests from the mods' guidebooks (0.3.59)

Every mod's in-game guidebook was compared with the quest book. Where a mod's features or late game had no quest, one was added. Where the guidebook and this pack's recipes disagree on the order, the recipes win.

- 132 new quests: 37 for Botania and its addons, 28 for Witchery, 17 for Neo Vitae, 39 for Thaumaturge and its addons, 11 for The Philosopher's Stone. Existing ids, tasks, rewards and positions did not change.
- Prerequisites come from the recipes, the machines that run them and the research they need, then a trace of every item from raw materials. The full trace needs about two minutes in parts.
- The Witch's Owl now follows Mutating Sprig, which is the only source of owls. A Familiar follows Demons Blood. Behind the Mirror follows Brew of Flowing Spirit, and Tarot follows Seer Stone.
- Death has its own kill advancement, `boss/death`. Guardian of Gaia II and Herrscher of the Void use their mods' advancements.
- Koboldite ingots have no recipe because hobgoblins trade for them (`hobgoblin_trades`). A recipe search alone reports them as unobtainable.
- Not given quests: rites from Forsaken Magic that don't exist in game (`sin_ward_*`), and items without any recipe (Herobrine's scythe, servoscrivener, astral monitor).

## Art for the next landmarks (0.3.60, compat mod 0.1.29)
- Every quest of size 2.4 and up now has its own picture, plus four bosses added in 0.3.59 (Herrscher of the Void, Death, Guardian of Gaia II, Horned Huntsman).
- Places are drawn as a view through a diamond, because their quests are diamonds. New quests of size 2.4 and up need a picture too (`art2.py`, then `apply_art.py`).

## Second guidebook pass (0.3.61)

A closer look at the mods that 0.3.59 only skimmed: Biomancy, the Deep Void, the Aether, the Create addons, farming, horses and Fundamentum.

- 40 new quests: 19 for the Deep Void, 8 for the Aether, 6 for Biomancy, 3 for horses, 2 for Create gear, 2 for farming. Existing ids, tasks, rewards and positions did not change. Fundamentum's only item already had its quest.
- The Decomposer now follows Flesh Plunderer. The decomposer needs fangs and glands, which only drop to a plunderer (item id `biomancy:despoil_sickle`), and the plunderer is made in the hellfire forge. No quest said so before.
- Bone crawler chitin has no recipe or loot table. A hatched crawler drops it when it has been fed enough bones, which only exists in the mod's code.
- Aether armor and treasure quests ask for random chest loot from the dungeons, so they can take more than one dungeon.

## Bigger research tree (0.3.62)
- The pack's own tab grew from 31 to 71 entries: 24 split from the long pages, 16 with a new recipe.
- New recipes (`research_recipes.js`, ids `circles_cogs:research/<entry>`) are second routes only. Nothing that could be made before waits for them, and most
  of their entries ask for the item made the original way once.
- Moved recipes keep their ids. Only the research id on them changed. A moved recipe never waits for a later branch: Wards and
  Poppets asks for a hay bale, because a poppet would put the scarecrow behind the Wither.
- Progress is stored by entry id, so `research_catch_up.js` finishes the split entries, once per player at login, for
  whoever had finished the old page.
- Every quest was traced again with the new tree. Only Soul Elytra changed: it needs Terrasteel and Superheat, and no longer
  Void Seeds, Elven Circuitry, Deep Down and Up High, or Your First Wand.
- Tested on a full pack server: recipe choice, results, locks, the login catch-up. Entries, texts and gates are generated by
  `apply_tree.py` in the project's "research tree" folder.

## Ponder scenes (0.3.63, reworked in 0.3.72, 0.3.73, 0.3.76 and 0.3.78, compat mod 0.1.40)
- Mods with scenes of their own keep them: Create and its addons, Botania, Create Thaumaturgy, TFMG.
- 755 scenes are made from the live recipes when a world is joined: Witchery rites, Neo Vitae rituals and alchemy arrays, Thaumaturge
  dust structures and infusions, Masterful Botany rune rituals. A changed recipe changes its scene, nothing else to do.
- About 75 more are written by hand (`WitcheryScenes`, `VitaeScenes`, `BiomancyScenes`, `LetsDoScenes`, `MagicScenes`, `SkyScenes`,
  `LineScenes`, `EssentiaScenes`). They state fixed facts, so check them when a machine's behaviour changes. Most show the machine fed by belts, funnels, arms or deployers.
- Blocks are placed by code (`Stage.java`), so there are no structure files. Captions are plain text in the Java source, short and in the quest style.
- A scene that fails is cut off and logged as "A scene for X broke off". It never takes the game down.
- JEI pages of these recipes have a button with Ponder's magnifying glass (`PonderJei`). Closing the scene goes back to the page.
- Thaumaturge draws aura nodes after the world, which never happens in a scene, so `AuraNode` draws them itself.
- A machine in a scene must work when copied block for block. Build it in a real world before it ships (harness: `Rig.java` in the
  project's `ponder tests` folder). `Stage` has helpers that place belts, shafts, belt funnels, hoppers and deployers the right way.
  - Belt speed: west and south are positive, north and east negative. At 32 rpm an item moves one block in 15 ticks.
  - A belt's end hands over to a chute, depot, saw, basin or belt right in front at the same height. With nothing there it throws the item 1.5 to 2 blocks.
  - A belt funnel stands on top of the last belt block, against a machine one block above the belt. A machine at belt height gets nothing from a funnel.
  - A machine standing on a belt drops nothing onto it. It needs a chute or hopper in between.
  - A basin pours into a basin or depot one step lower and right beside it.
  - An encased fan facing west or north blows at negative speed. It washes only the first depot at its own height.
  - The essentia smelter takes fuel at its left and right sides and items at the front, back and top.
  - Machines that once worked with vanilla hoppers only take funnels, chutes and arms since 0.3.75, see "Create links".
  - The hellfire forge fills one ingredient slot from each side, gems from above, results below. Four ingredients need four hoppers.
  - The crafting bowl and the cheese form need solid ground, so they can't stand on a hopper. A funnel at the side takes their results.
  - A mana pool built by code takes no mana before its first tick. Write `mana` and `manaCap` into its data instead.
  - A chute must touch the Witchery cauldron to hold back wrong ingredients. From a block higher they fall in anyway.
  - The runic altar takes nothing more once its items fit any recipe. Two manasteel are shears, so the pearl of a mana rune goes in first.
  - Harvesters cut only while moving blade first. An arm of harvesters misses the cells beside the bearing unless one sits there.
  - A block on farmland turns it to dirt, so the ground under a parked arm is dirt.
- One topic per scene, a few captions of about ten words, basic scenes first, shared between related items, as Create does it.
  `PackTags` groups the items by theme in Ponder's index.
- `PonderGlassMixin` draws liquids before the glass around them. Without it jars in scenes look empty.
- Checked in a test client: all 755 played from start to end, every rite, ritual, array, structure and written scene looked at, infusions sampled.

## Art for every dimension quest (0.3.64)
- Every quest about reaching a dimension has its own picture, whatever its size: The Nightmare, The End, Behind the Mirror, Mirror Depth, The Pit, The Bedrock Dimension, Highway to Hell, The Spirit World and The Multiverse joined the earlier ones.
- These quests are small, so each picture is one bold shape. New dimension quests need one too (`art2.py`, then `apply_art.py`).

## ProjectE as the pinnacle (0.3.67)
- Sophie: every ProjectE recipe should fit its place as the pinnacle mod, not only the Philosopher's Stone. The stone's recipe is unchanged and still comes first.
- Rule: each item absorbs the best thing another mod makes for the same job. The dark matter pickaxe is built around an ichorium pickaxe, the
  archangel's smite around Failnaught, the black hole band around the Black Hole Talisman, the transmutation table around a cosmic altar.
  A new ProjectE recipe should follow it.
- The chain: nuclear fuel makes alchemical coal, a block of it makes two Mobius fuel, a block of that makes two Aeternalis fuel. Dark matter is
  a void-laced core with four Aeternalis, void matter, ichorium and a block of diamond. Red matter adds orichalcos, a demon heart and a hellforged block.
- The low, medium and high covalence dusts come from void metal, terrasteel and soul-fused ingots, sixteen at a time.
- Item ids and most recipe ids are the same as before, so things players own keep working. The first collector and the first condenser moved
  from `consumers_t5.js` to `projecte.js`: runic altar and mechanical crafters.
- EMC: ingredients plus essentia, at the usual rates, with no charge for mana, vis or power. The old fuel prices let the stone turn one
  Aeternalis into four Mobius for a profit. The nine-block steps close that loop.
- `base_aspects.json`: 16 ProjectE entries follow the new recipes. Some aspects belong to Forsaken Magic (`forsakenmagic:infernus`), and one wrong
  namespace makes the game drop the whole file, so look for "Could not read data map" in the log after editing it.
- Research: Covalence and Fuel now asks for nuclear fuel instead of coal. 25 ProjectE quests gained 52 prerequisites.
- Tested on a full pack server: recipe choice in every machine, all crafter recipes run to the end, every item traced from raw materials, live EMC and aspects.

## Grand Orders (0.3.68)
- Sophie: a bunch of true endgame orders that need six or more mods each. There is no ending in this pack, so these are eight separate orders with no last one.
- Every order runs through machines of six or seven different mods. Each step works on a part made by the step before, so no mod can be left out.
- The parts and products are free in ProjectE (`zzz_circles_cogs_endgame.json`), so they have no EMC and can't be copied. In that file a value of 0 doesn't load; it has to be `"free"`.
- The products are worth keeping: Captive Star, Six-Course Banquet, Bottled Sky, Living Solder, Return Ticket, Pocket Spring, Lost Luggage, Dawnglass.
  What they do is in `endgame_products.js`, the recipes are in `endgame_orders.js`.
- Machine rules found on the way: the Meadow cheese form looks only at the milk, so two cheeses can't share one. The botanical insolator keeps its input
  unless the recipe says `consume_input`. The bio-lab wants a stack as one ingredient with a count. Hoppers merge equal stacks in the alchemy table,
  so its ingredients must all differ. The Dreams & Desires press drinks 1000 mB of water a stroke. The polarizer waits for an empty output.
- Tested on a full pack server. Run in the real machines: energiser, aether altar, freezer, stove, silo, witch's oven, cheese form, wine barrel, distillery,
  spinning wheel, digester, bio-lab, casting, insolator, polarizer, blaze mixer, alloy mixing, fermenting basin, hydraulic press. Checked by recipe choice only: crucible,
  Terrestrial Plate, alchemy table, bio-forge, deploying, spouting, fans, saw, crafter, elven trade, cooking pot. Products were used by a stand-in player.
- 0.3.69: The Big Orders, one checkmark quest that all eight orders need. The quest map only pulls along links, and without a shared quest each order drifted
  to the area its machines come from. A new area always needs a quest that ties it together (`hub.py`).
- Also run for real since: both infusions (530 and 495 ticks in ordinary jars), all three mana pool steps, the blood altar at tier 3 (one item at a time, tier 2 refuses).
  Dawnglass placed: light 15, survives a TNT-sized blast beside it. Icons, Dawnglass and the quest map were looked at in the full pack client.

## Create links (0.3.75, compat mod 0.1.36)
- Packages `createlink` and `createmixin`, mixin config `circles_cogs_create.mixins.json`. Everything Create moves items with (funnels, chutes, arms, packagers) reaches
  the machines and storage of Let's Do, Witchery, the Aether, ExtraBotany and four furniture mods. Loot chests and cannons stay closed on purpose.
- `Machines.java` says what each slot is for. Any side takes ingredients that still lead to a recipe with what is inside, and only results and empty buckets come out.
  Our handler is asked last: a machine's own handler always wins.
- Arms use the block tag `circles_cogs_compat:arm_targets`. They take only results. Plain storage is no arm target, as in Create.
- A package goes in only if all of it fits together. Create's own rule tests each item alone and loses what doesn't fit in the end.
- A shaft that ends at the mincer, crafting bowl, cheese form or fondue pot turns it; 64 rpm is a player's pace. It also speeds up the apple press and spinning wheel.
  The bowl and cheese form wait 4 seconds after the last ingredient if more could follow.
- The mincer hands its result to a belt, depot or container at its mouth, or keeps it for a funnel or an arm.
- Pipes fill the tea kettle and Meadow's cooking pot. That pot also takes bowls for soup.
- Witchery cauldron: takes only what the brew needs next, so an arm with every ingredient in reach finds the order by itself, unless two brews start alike.
  Glass bottles go in, brews come out. Results wait inside if something collects them.
- Not possible: beer from the brewing station, since it is lit and filled by hand for every batch.
- Tested on the full pack server with real chutes, funnels, arms, pipes and packagers on 19 machines (`create link tests` in the project files).

## Create links at altars, magic fans and displays (0.3.77, compat mod 0.1.39)
- `AltarHandler` with `BotaniaAltars`: funnels, chutes, arms and packages at mana pools, the runic altar, petal apothecaries, the terra plate, the mana infuser,
  the brewery and the elven portal. They hand over only what the recipe still needs, and only when the altar is ready: mana for a pool, water for an apothecary,
  full mana before the livingrock. Results come back out, and nothing else.
- A result under a chute stays on the altar, and it doesn't jump aside while an arm or funnel waits for it. Without automation everything behaves as Botania made it.
- The runic altar still wants the Wand of the Forest (a deployer can hold it). Tablets go into a pool and come out full, or empty if the pool is set to take mana.
- A package with a whole recipe, seeds or livingrock included, goes in at once. If it doesn't fit exactly, it isn't opened.
- The elven portal gets only what a trade takes, at most 64 of a kind waiting. Bread is refused.
- The Thaumaturge crucible stays manual, since it only works for the player who threw the item. The pressure crucible is its automatic version.
- Fans: a stream through a mana pool infuses items at the usual price, with the catalyst under the pool, and waits when the pool is dry.
  Players in the stream get mana in their tablets. A stream past a pure daisy converts blocks. Nitor counts as a smoking flame.
- Heat: Let's Do's pots, the roaster, fondue pot and tea kettle cook on blaze burners and on anything that heats a boiler. Pot and roaster run twice as fast on a fed blaze
  and four times on a seething one. A fed blaze replaces the blaze powder in a kettle.
- 287 cabinets, drawers, barrels, racks and urns work as storage on contraptions (`create:simple_mounted_storage`). Safes, lootr and bound chests stay out.
- Arms also reach the Neo Vitae forge, athanor, alchemy table and sanguine crafter, the soul forge, decomposer, digester, smelters, thaumatorium and auto trader.
- Display Links: mana, blood, infusion progress, altar power, and progress of furnaces, pots, ovens, distillery, spinning wheel and more (`Meters.java`).
- Tested on the full pack server with real arms, chutes, packages, fans and links, and looked at in the full game. Pots used to break on a burner; that only showed in the game.

## Craft requests in the stock ticker (0.3.81)
Sophie asked for AE2-style craft requests in Create's stock link system. Create: Factory Controller already does this, and Sophie chose to add it as it is, without a JEI button of ours on its board.
- A gauge on the controller's board set to "Follow Demand and Order" shows its item in the stock ticker, even with none in stock. An order runs every step the board knows and ships the result to the address. Open orders have their own page.
- `checkIngredientsOnSend` is on in both configs (off in the mod), so hovering Send lists what is missing.
- Recipes: the controller is built on mechanical crafters around a stock ticker, and so is its remote terminal, around a linked controller (`overhaul_create.js`).
- Quest: Factory Controller, after Factory Gauges, Stock Ticker and Crushing Wheels (sturdy sheets need crushed obsidian).
- Tested: the full pack on a server and in a client; two players ordering at once on a small server, one of them with shaders. Packages were carried by test code, not frogports.

## JEI groups (0.3.82)
- `mods/circles_cogs_jei_groups-*.jar` holds about 1,070 groups for Collapsible Groups and no code. JEI shows about 5,100 entries instead of 19,900.
- One jar instead of 1,026 loose files, because packwiz downloads every file separately.
- Grouped: variants of one item, wood, block and gear sets, colors, and series such as runes or upgrades. Machines, ingots, ores and common materials stay in the open.
- Each group is a list of item ids, made by a script from a dump of the running game. New items show ungrouped until it runs again (`jei groups` in the project files).

## Research discoveries (0.3.83)
- 42 of the 71 entries also ask for a discovery: 33 thaumometer scans and 9 deeds. They sit in `required_research` of the first stage, so
  finished entries stay finished and recipe gates are unchanged.
- Scans: `data/circles_cogs/thaumaturge/scan/f_*.json`. Deeds: hidden advancements in `advancement/discovery/`, whose reward function calls
  `cc_discovery` from `research_discoveries.js` (KubeJS isn't told about advancements without a display). Each key is
  also a page in Field Notes, so the Thaumonomicon shows that page's icon and title as the requirement.
- At login, scans the player had already made count. So do earlier trades, eaten rotten flesh and Return to Sender.
- Rule for a target: it must be reachable with what the entry already asks for. Never scan something its own research unlocks.
- A thaumometer reaches about 3 blocks, so no target is something that only flies high.
- Generator: `discoveries.py` in the project's "research discoveries" folder.

## New mods from Sophie's list (0.3.84)
- Added: Cool Rain Reforged with its Sable add-on, Leaves Be Gone, Unusual Furniture, Furniture Mods x Create/Sable, Joy of Painting, Notely,
  and Tiny Flowers for Biomes O' Plenty, Meadow and HerbalBrews.
- Unusual Furniture's ledge used the same recipe as Valhelsia's stool in 10 woods. The ledge now has its sticks on top (`zx_recipe_clashes.js`).
- N already opens the Thaumonomicon, so Notely opens with Ctrl+N (see "Keys").
- Two tiny flowers belong to a newer Biomes O' Plenty and had no texture. They are switched off in `kubejs/data/biomesoplenty`.
- Paintings with Dragons is left out on purpose: its author allows modpacks only within CurseForge.
- Tested on the full server and in the full game: sitting on a turning contraption, the easel, notes, leaf decay. Furniture also looked at with shaders on.

## Mod updates of 2026-12-30 (0.3.85, compat mod 0.1.41)
55 mods moved to their newest finished 1.21.1 versions, and Better Horses brought a new library, Icy's Lib.
- Held back on purpose: Botania Revived stays at 3.0.10, because 3.0.11 removed a block Masterful Botany 1.0.3 needs. Mods whose newer versions are only betas also wait.
- Alconautics rebuilt its still. The Coil Condenser and Copper Distillation Controller replace the Condenser Base and Distillation Head: hand recipes, The Still and Moonshine changed to match.
- Farm & Charm now opens its machines to pipes and Create itself, but puts fuel into food slots and never hands over a mincer's flour. For the machines we know, our handler is asked first (`CreateLinkEvents.machines`). Everything else in that mod uses its own.
- Farm & Charm recipes can set their own cooking time, so the blaze burner speed-up reads it instead of 900 ticks. A campfire under a pot has to burn.
- Undead Nights can keep hordes off built blocks and 24 blocks away from other players. Both are off, or base raids would lose raiders.
- Thaumaturgic Bases and Thaumaturgic Wonders now ship the item models we had patched in, so ours are gone.
- Ichorium has a block: it's packed and cut like the other metals.
- Tested on the full pack server: hordes and raids, the Create link machines, recipe clashes, EMC, every item the pack names. Then the full game: a world, the quest page, the cooking pot, JEI, and shaders on.

## Field Notes (0.3.86)
- A second tab. Every discovery key (`f_` scan, `m_` deed) is also a hidden research entry with the same id, so the scan or deed itself writes
  the page: an ink drawing and a note. 71 finds, 29 of which no research asks for; nothing announces those.
- Finds must have no `parents`, or the scan can't unlock them. Keys that players already had fill in their pages by themselves.
- Ten pages (`on_*`) compare three finds and appear once all three are known. Each teaches a recipe for something that had none:
  overgrowth seed, bell, frogspawn, sculk catalyst, budding amethyst, heavy core, creeper head, heart of the sea, ominous bottle and end
  portal frame. Their inputs are worth at least as much EMC as the result.
- On Doors can't skip the stronghold: one of its three finds is a shulker.
- The drawings are the game's own models, captured in the client and inked by a script. Text and picture are joined without `<PAGE>`: the
  picture fills the first page, and `<PAGE>` there would leave an empty one.
- Cut from 0.3.83: reaching level 30 for Memory You Can Hold. It was only waiting. A grindstone replaces it.
- `field_notes.js` (recipes), the entries and the pictures are generated: "research discoveries/field notes" in the project files.

## Sable across the pack (from 0.3.88)
Every block in the pack was placed with items in it and turned into a moving structure on a test server (4,287 with a block entity, 20,000 without).
- 89 of them dropped their contents and kept them too, so starting or stopping a ship duplicated items: ProjectE chests and condensers, Biomancy
  machines, millstones, item drains, Neo Vitae altars and more. They are in `kubejs/data/sable/tags/block/silent_assembly_removal.json`, which makes
  Sable take the old block away without its drops. New container mods need the same check.

`mods/circles_cogs_sable-1.0.0.jar` (0.3.92, own small mod, source in the project files) does what tags can't:
- Links: blocks that remember other blocks (storage controllers, flowers and pools, luminizers, witch altars, routing nodes, ritual stones, mirrors, relays) save
  positions. When a structure starts or stops moving, positions inside it are moved along before the block loads, and partners outside are told. Which blocks: the block tag
  `circles_cogs:carries_links` in the jar (368 ids). Create and its addons heal their own links, Thaumaturge moves its own mirrors; leave those out.
- Pushing and pulling: tinkerer's magnets, interdiction torches, daffomills, relocators, spring launchers, jump pads, maw hoppers, stoves and chambers work in the structure's own directions.
- Sending: spectranthemum, stardust lotus, luminizer rides, dislocator, mobilizer and witch mirror arrive at the block on the structure, not at its storage place 20 million blocks away.
- Range checks: custom machines, telescopes, cash registers, cages, statues, watchers, urns and others measure through the structure.
- Sparks, photo frames and sprinkler heads come along with their block: entity tag `circles_cogs:attached_to_block`.
Weights (`kubejs/data/sable/tags/block/`): Sable weighs an unknown block as 1. 8,655 decorative blocks got a weight: chiseled variants weigh what their
  base block weighs, wooden furniture 0.5, small decorations and wool 0.25. Ships built before 0.3.92 can be lighter or heavier than they were.
Every push and teleport was compared with the same machine standing on the ground, on a structure turned by 90 degrees. All 155 kinds of block menu that open on the ground stay open on a structure.
Void dimensions needed nothing: only the End and the Aether have open void, and both have Aeronautics' own sea.
Known gaps: a flower in the world loses its pool when only the pool flies off. Not tested: two real players, long flights, taking apart a very large ship.

## Ice and Fire (0.3.89)

- Ice and Fire Community Edition 2.2.4 with its libraries Uranus and Jupiter. The original has no 1.21.1 version. The Community Edition has everything except the myrmex.
- `config/iceandfire/iaf-common.json`: dragons (wild and tamed), cyclopes and sea serpents break no blocks. `iaf-client.json`: its own title screen is off, ours stays.
- Nests are further apart (`kubejs/data/iceandfire/worldgen/structure_set/`): roosts from a 15 to a 40 chunk grid, dragon caves from 18 to 48. The nearest roost was 1,231 and 2,478 blocks from spawn in two test worlds. Nothing dangerous generates within 1,000 blocks of spawn (the mod's own rule). Nests only appear in new chunks.
- Its copper tools and armor had the same recipes as Create Stuff & Additions', so they are removed and hidden from JEI.
- Dragonsteel has no EMC. The mod's own price list doesn't load in 2.2.4 (duplicate entry); if they fix it, dragonsteel would be worth 32 times its ingredients.
- `mods/circles_cogs_serpents-1.1.0.jar`: a sea serpent on a Sable ship leaps toward the water instead of searching for a path (ryanhcode/sable#1588, a server hang). The hang never happened in our tests, but the biggest serpents got stuck on deck without the patch and leave within seconds with it. Source: project files, `new mods/sea serpent patch/`.
- Forsaken Magic, Thaumaturgic Wonders and Create already had recipes waiting for this mod: dragon bone and dreadwood wand rods, dragonsteel wand caps, dragon heart smelters, silver from washing and crushing.
- Pixie jars and hovels let their pixie out and kept it too when a Sable structure started moving, so they are in `silent_assembly_removal.json`.
- Tested on the full pack: three grown dragons fought iron golems around a wooden and cobblestone building and changed none of 29,768 blocks (with the default settings all three broke blocks); no recipe clashes; dragons, armor and a roost looked at in the game client. Not tested: fighting or taming as a player. Dragons look right with Complementary shaders on in a smaller set of mods.

### Quests and hippogryph flight (0.3.94)

- 15 quests in their own area, Dragons and Beasts, on the right edge of the page. The bestiary opens the fights. The dragon waits for Netherite or Better, the other fights for Diamond or Better, the wand caps for Thaumium Caps and The Crimson Rites.
- Quests that accept any color or element use advancements in `kubejs/data/circles_cogs/advancement/quests/`.
- Hippogryphs can be tamed as early as horses, so the mod's own flight stamina is on, set to 60 seconds in the air, a little less when climbing, then 10 seconds on the ground (Sophie's numbers, 0.3.98). `circles_cogs_serpents` 1.1.0 keeps the stamina bar when the server briefly stops sending the hippogryph, which happens over land that is still generating; without it the bar refilled in mid-air. Amphitheres and dragons have no limit.
- Tested on the full pack server: the dragonforge makes dragonsteel from a tame dragon's breath and from a Wyrmheart Brazier, and the brazier uses up its hearts' fuel. A big dragon standing right against the aperture doesn't breathe on it; one 12 or 16 blocks away does.

## Title screen (0.3.90, relit in 0.3.103, day and night in 0.3.113, rebuilt in the game's own style in 0.3.148, compat mod 0.1.51)
- Package `title`, mixin in `titlemixin`, config `circles_cogs_title.mixins.json`. The pictures are rendered in Blender ahead of time and lie in one file, `kubejs/assets/circles_cogs/title/island.bin`:
  a JSON header, then JPEGs. Layers (premultiplied, alpha stacked below the picture): `sky`, `land`, `s0` to `s4` the island at the five stops, `t` the turns between them (30 steps each), `signs`, `e` the express on the viaduct (480 frames, with whatever stands before it already cut out).
  Opaque: `w` the rippling water,  `i` is a running machine at a stop, one box each, 12 frames a second. `k` and `m3` are what covers the clock hands (trees, roofs, passing sails), drawn over them.
- Drawn live between the layers: stars, clouds, clock hands on every face in sight (the player's own time), smoke, fireflies, words, logo and splash. Layers slide a little with the pointer.
- The entries are item frames (0.3.148): `signs` holds all five at rest, `c0` to `c4` one chosen (a layer, at `rows`), `g0_00` to `g4_47` its item moving (at `cells`, 16 frames a second). Items are fitted to their frame over the whole movement.
- Style: 16 pixels a block everywhere, 64 to a unit on the entries so their pixels match the letters. Hard edges, no bevels; round things have eight sides and gears are boxes turned in steps, like Create's. Metal is drawn plates with a dark outline and a lit edge. Buildings are made of full, half and quarter blocks (`arch.py`).
- The signs hang on a spring: they come down with the title screen and go up when another menu opens. They always fit the height of the window; the scene behind them fills it.
- Day and night (0.3.113, compat mod 0.1.47): the scene follows the player's clock. `island.bin` is dusk; `island_day.bin`, `island_dawn.bin` and `island_night.bin` hold the same frames under the same names in another light. `Hours` picks the two lights and how far one is into the other (48 steps); `Film` mixes them while decoding, so usually only one file is in memory, two around sunrise and sunset. A missing file falls back to dusk.
  Sunrise and sunset follow the season at 41 degrees north (or south, by time zone); there is no position to go by. The moon is drawn live with its real phase, and crosses from right to left between sunset and sunrise.
  For tests: `-Dcirclescogs.hour=16.5 -Dcirclescogs.speed=60` as Java arguments start at that hour and run that much faster.
- In the dusk light one low sun behind the left hills lights everything, with the sky and the scene's own lamps. No light near the camera.
- Machines never jump: gears have the same texels in all four quarters, so their loop has no seam (60 frames, the matrix 48). Before the island turns they run on quickly to the picture the turn starts with.
- The express runs right to left only, every 110 seconds.
- Frames are decoded on side threads, at most 48 MB of them are kept, and everything is let go five seconds after a world is entered.
- The signs are invisible buttons that carry out the game's own ones, so keyboard and narrator work. Square icon buttons from any mod go in one row under the signs.
  Left out on purpose: Realms, the Aether's menu picker, the version lines.
- Outside a world one menu fades into the next in a quarter of a second (`Crossfade`, 0.3.148): the old menu's last picture lies over the new one and thins out. Clicks are never held back. The options menu keeps the old picture up until its own are read.
- Without `island.bin` the game shows its own title screen. The scene stands behind the world list, options and loading screens too. The accessibility setting for the panorama's speed slows or stops the idle motion.
- The place must not look like a skyblock: the island turns in a lake, with land all round.
- Splash lines: `kubejs/assets/minecraft/texts/splashes.txt`. Other mods still add their own.
- `kubejs/assets/minecraft/font/default.json` adds the narrow space that newer Java versions put before AM and PM; the game drew a box for it.

## Pause menu (0.3.90, matrix in 0.3.103, compat mod 0.1.44)
- Same package: `DialPauseScreen` and `Dial`. Its parts are in `kubejs/assets/circles_cogs/title/dial.bin`, packed like the title scene, seen from the front without perspective: rim, runes, star, small cog, seven plates and their light, 240 frames of the matrix, one full turn, so it never starts over.
- The dial hangs over the paused world. The star points at the chosen plate, the rim turns one tooth per plate, motes run from the matrix to it.
- Plates carry out the game's own buttons, plus Quests. The square icon buttons of other mods sit under the dial. Feedback and bug report links are left out.
- Without `dial.bin` the game shows its own pause menu.

## Options menu (0.3.106, compat mod 0.1.45)
- Same package: `OptionsDesk` (the screen), `Desk` (drawing), `Lines` (where the settings come from), `Setting`, `Knob`, `SodiumPages`. Parts are in `kubejs/assets/circles_cogs/title/desk.bin`; without that file the game shows its own options.
- One screen instead of a dozen: ten pages on the left, their settings on the right, one search through all of them (Ctrl+F, or just type).
- `Lines` opens the game's own option screens unseen and works through their buttons, so options that mods add to those screens turn up by themselves. With Sodium, the Video page shows Sodium's settings and those other mods register with it, and Iris's shader list opens from the top.
- Changes apply at once. Language, resource packs and anything that reloads textures or the screen mode wait until the options are closed.
- Two keys clash when key, modifier and context are the same; the contexts come from the key layout (see "Keys"). The game also counts Ctrl + click against a plain click; we don't.
- Fullscreen Mode (0.3.139, compat mod 0.1.49) comes from Cubes Without Borders: Off, Exclusive, Borderless, Windowed. F11 goes to the last one used, borderless at first. It takes effect once the arrows have rested for 0.9 s, so the screen doesn't switch for every mode on the way. The search also finds a choice by its values.
- On Windows the mod's Borderless covers the screen exactly, and on Sophie's NVIDIA card that behaved like exclusive fullscreen. Its Windowed is a pixel or two larger and works. `ScreenMode` (0.3.140, compat mod 0.1.50) gives Borderless that placement on Windows and shows the two as one choice. `-Dcircles_cogs.borderless=true` does the same on Linux, for tests.
- Each player's mode is in `config/cwb.json`, which the pack doesn't ship. The mod's author asks not to have it modified with AI, so our side only talks to its Sodium setting.
- No explaining texts, also none of Sodium's on hover. Only a clashing key names the others that use it.
- The size follows the window, not the GUI scale.

## Loading screens and the game's own menus (0.3.109, compat mod 0.1.46)
- `Dial.load` is the dial for waiting: starting, reloading, opening and saving a world, terrain, connecting. The ring fills with the progress, or runs round when the game doesn't know it. Mixins: `StartMixin` (NeoForge's start), `ReloadMixin`, `WorldLoadingMixin`, `TerrainLoadingMixin`, `MessageMixin`, `ConnectingMixin`. Without `dial.bin` the game's own screens stay.
- `Film` reads straight from the `kubejs/assets` folder while the game starts, because KubeJS isn't loaded yet then.
- The window before the mods load can only be red or black. `TitleEvents.dusk` picks black once (`darkMojangStudiosBackground`) and leaves `config/circles_cogs_start.txt` as a marker, so a player's later choice stays.
- Buttons, fields, sliders, tabs and lists: sprites in `kubejs/assets/minecraft/textures/gui`, drawn by `skin.py`. They also reach other mods' screens that use the game's buttons. KubeJS assets don't override a mod's own files, so Iris gets its look by `ShaderPlateMixin` and `ShaderButtonMixin`.
- `MessageBoxMixin` and `ListChoiceMixin` replace the last black boxes.

## Order Window (0.3.93, circles_cogs_orders 1.0.0)
Replaces FTB's Task Screens. Before: every order ended in a grey cube, nobody had asked for the goods, and a finished line had no more purpose.
- Own jar, `circles_cogs_orders`. 3 wide, 3 high, 2 deep. One block (bottom middle, front) holds the block entity, any side takes items, fluid and energy.
- 16 customers. What they want, pay, say and stand in front of is in the jar: `circles_cogs_orders/customers.json`, made by `spec.py` and `stories.py`. Bosses of other mods are not customers.
- They only ask for things whose quest somebody in the world has finished, or that anybody can make. So the window grows with the pack, and nothing new is needed when quests are added later, only to have it asked for.
- Kinds: plain, boxes (packages that hold exactly the set), line (items in a fixed order), tasting (kinds this customer has not had before), quest (one of the 34 orders in the book with goods to deliver, counted straight into the owner's quest).
- Orders grow 35 % a visit for six visits, then 5 %. Pay is the order's EMC plus 15 to 60 %, in the customer's own goods. Present on the 3rd visit and every 5th, a wind-up figure of the customer on every 10th.
- Customers never leave on their own. No window means no orders, so it asks for nothing.
- Each customer has eight story lines, told in order over the visits. Threads cross between customers.
- Clicking with a tuned stock link: the window requests what the ticket asks from that network, never more than is missing.
- Per world, not per player: visits, tastes and story. Per window: the people who use it (whoever put it up, and everybody who has opened its ticket or handed something over). All their quest orders wait on the rail, and since 0.3.125 a delivery counts for each of them who has that quest open. Quest progress is separate per player, so before that only the owner could get theirs done.
- Jade shows nothing on it (`config/jade/hide-blocks.json`): its box covered the customer.
- Task Screens: recipes gone, screens already standing keep working.
- Commands for tests: `/orders next POS CUSTOMER KIND`, `/orders visits CUSTOMER N`.
- Source, generators and tests: project files, `order window/`.
- Sable: moving the window as part of a structure keeps its order and drops nothing (its own `silent_assembly_removal` tag).

## Performance: particles off the drawing thread (0.3.96)
- AsyncParticles moves the particles' own update to other processor cores. Measured on 0.3.85 in a factory scene: the game's 20 updates a
  second take 12 to 24% less time on the drawing thread. Frames between updates are unchanged.
- Three of its parts are off in `config/asyncparticles/asyncparticles.json`, keep them off:
  `gpuAcceleration` (campfire smoke disappeared with Unbound on, seen on a software renderer only), `animationTickMode` (Subtle Effects
  looks for entities in the same place, which it refuses) and `tickWeatherAsync` (Better Horses does the same in rain).
- `failBehavior` is `MARK_AS_SYNC`: a particle that fails on another core goes back to the drawing thread instead of closing the game.
- Tried and left out: BadOptimizations and MoreCulling (no gain here), Create Better FPS 1.1.6 (gain within noise), ScalableLux (Sable
  doesn't allow it).

## Crates and curios (0.3.97, circles_cogs_crates 1.0.0)
`mods/circles_cogs_crates-1.0.0.jar`, own small mod, source in the project files under `loot crates/`.
- FTB's crate item (`ftbquests:lootcrate`) is still what quests, mobs, raid camps and bosses give, so older crates work the same. Using it sets down a crate block; using it in the air does nothing.
- Six kinds, one model and one way of opening each. A click opens the crate, a click on one of the three things takes it, and the crate is gone.
- What lies in it (`Packer`): sometimes a curio (12%, Relic Coffer 35%, mostly one the player has never held), up to two piles of goods out of item quests somebody in this world finished,
  sized by EMC (the worth grows with the number of finished quests, up to six times, four for the Relic Coffer; at most 32, and 3 of anything with a block entity), and the crate's own reward table for the rest. Nothing a player has not made yet, except from the tables.
- The three are rolled when the crate is first opened and stay with it: breaking an opened crate gives it back with the same three (component `circles_cogs_crates:offers`).
- Ten curios, one block with the component `circles_cogs_crates:curio`. What each one shows is also what a comparator reads.
- The crate item has no EMC: one price for all six kinds was wrong either way. JEI still lists the odds of the reward tables, which is only part of what a crate can hold.
- Torches, bread, beef, walls and iron bars are out of the tables.
- `/crates pack KIND` lists what a crate would hold now, `/crates click POS SLOT` clicks one.
- JEI (0.3.108): our own page instead of FTB's, which only knew a crate's table. The server packs 4,000 of each crate away from its main thread, with the same code a real crate uses (`Packer.Pool.draw`), and sends the player what lay in them and how often. So the list grows with the quests that are done, and the odds are never written by hand.

## The runic altar and the brewery stay open (0.3.99, compat mod 0.1.43)
Sophie couldn't make the manasteel hammer: the runic altar closed at the first recipe that matched, so 2 ingots were shears for good. 23 altar recipes and 3 brews could get stuck that way, 10 of them in every order.
- `RunicAltarMixin`: an item still goes in when it leads to a bigger recipe. Thrown items go in together when, with what the altar holds, they make exactly one recipe; a surplus stays lying there as before. Mana is kept in between.
- `RunicAltarBlockMixin`: an empty hand takes the last item back out at any time, unless the other hand holds the wand.
- `BreweryMixin`: the same for the botanical brewery (vigor, overload, all in one).
- Funnels and arms still stop at the first complete recipe, so a line for shears keeps making shears. Send bigger recipes as packages.
- The altar never takes livingrock as an ingredient, it only finishes with it. Mana tablet, mana motor, mana pump and livingrock barrel now ask for polished livingrock. Never use plain livingrock in a runic altar recipe.
- Factory Controller (0.3.81) answers for packages at every block, which switched off our own unpacking at altars and kitchen machines. Ours is registered for the exact blocks again (`CreateLinkEvents.opens`).
- Tested on the full pack server: all 153 altar recipes and 29 brews by hand in 8 and 6 orders, thrown items, and the hammer by hand and by package.

## Machines for the pack's parts (0.3.144, circles_cogs_fittings 1.2.1)

The ten parts of "Custom components" used to exist only in recipes. From 0.3.100 they could be mounted on walls, all driven by one cog. That looked wrong: ingots, plates and circuits are ingredients, turning went around corners with nothing to carry it, and mixing kinds for range put clashing things side by side. Now eight parts go into a machine of their own, and only the cog and the gear are placed as themselves. Item ids, recipes and tiers of the parts are unchanged. Recipes of the machines and of biomass: `stands.js`.

What drives a machine has to be seen arriving. Everything reaches 10 blocks. No mixing bonus.

- **Shaft.** Arcane cog: on a shaft's end, spins vis into the air, up to the place's base (0.4 per second at 256 RPM). Glyphonograph (glyphed plate): every 2560 / RPM ticks a note, light and a redstone pulse; the side tunes it, the block below picks the instrument. Updraft Gyre (skyforged frame): jump boost and slow falling.
- **Mana.** Elven Collector (elven circuitry): stands on an inventory, 20 mana per stack, holds 10,000. Mana-tempered gear: two gears touched one after the other pass turning 1:1 over a stream, 10 mana per second each, up to 10 blocks. The stream is a row of Botania's own spreader bursts (`client/Stream.java`), flying the way the turning goes, faster and closer together at higher speed. Unlike Botania's mana motor it makes no turning of its own.
- **Pumped.** Sanguine Altar (sanguine ingot): 25 mB of blood per half heart. Growing Vat (vital gel): 2 mB of liquid biomass per plant, up to three plants every half second.
- **Vis, drawn from the air in threads**, never the last tenth of what the place should have. Vis Flywheel (vis capacitor): fills while its shaft line turns, then drives the line at half speed for up to a minute. It follows at half speed so the real drive can always take over again. Hex Totem (hexwrought plate): 3 magic damage a second to monsters, 0.05 vis each. Void Cage (void-laced core): no natural monster spawns within 60 blocks, 0.02 vis a second; hordes, raids and spawners go on.
- **Parts already on walls** (`Fitting`) keep working as before, always with the full reach. Breaking one gives the part back. New ones can't be mounted.
- **Automation.** Parts, fluids and mana go in from any side by funnel, pipe and spreader. A comparator reads how full a stand is.
- **Quests.** Off the Shelf, Off the Record (four notes together), Good Company (two gears over a stream), The Whole Works (all ten jobs), and one line in each part's own quest.
- **Models.** `gen/kit.py`, `stands.py`, `stands2.py`: straight boxes, 16 pixels per block, bases from the textures of the mod a part belongs to, the part itself in the colors of its flat picture. Moving pieces are separate models drawn by the renderers.
- **Ponder.** One scene per part, shown for the part and for its machine.

## Performance: work nobody sees in a frame (0.3.102)
Own mod `circles_cogs_frame` (package `com.circlescogs.frame`), kept apart from the compat mod. Found by counting every OpenGL call of a
frame and with a profile from ALEX (Unbound on, big Create base).
- `IdleOutlineMixin`, `IdleKubeHighlightMixin`, `IdleEstrogenLayerMixin`: the glowing outline, KubeJS's highlight and Estrogen's dream
  layer cleared, copied and blended the whole screen every frame, also with nothing to show. Now only while in use.
- `Switch*Mixin` with `SurfaceSwitch`: Iris returned to the main surface after every small draw and back again for the next. Within one
  batch of entities or particles that return now waits until something needs it. Any other bind, clear, copy, read or foreign shader
  settles it first.
- `BackpackInfoMixin`, `BackpackLayerInfoMixin`: a worn backpack decoded its saved looks at every draw, shadows included. Now once per
  change.
- `CastingMemoMixin`, `CastingSearchMixin`: every casting depot with an item under a filled spout searched and sorted all casting recipes
  each tick, on both sides. Now remembered per item until recipes reload.
- Compared with and without, Unbound on and off: day, night, glowing cow, dream block, backpack changing its shown item, 20 kinds of mobs.

## Performance: MC FSR (0.3.104)
- Draws the world at two thirds of the window's width and height and scales it up with FSR 1; menus and the HUD stay sharp. On ALEX (2560x1440, Unbound)
  about 60 fps became 90 to 103, and Sophie found the picture practically unchanged.
- `config/mcfsr.json` is only a starting point (`preserve` in the index), so each player's own choice stays.
- FSR 2 and 3 in this version refuse our Iris and Unbound and quietly use FSR 1. They work without shaders only.
- MC FSR shrinks full-screen effects into the corner, which hid glowing outlines. `EffectSizeMixin` in `circles_cogs_frame` 1.3.0 lays them
  out for the size they are given.
- Checked: glowing, dream blocks, backpacks, menus, five window sizes, shaders off and on, Nether, End, 12 resizes with level memory.

## Performance: shadows every second frame (0.3.105; the default since 0.3.135)
- `/shadowpace half` (back with `/shadowpace full`, kept in `config/circles_cogs_frame.txt`, not part of the pack). `ShadowPace` in
  `circles_cogs_frame` 1.4.0, mixins `PacePipelineMixin` and `PaceShadowMixin`.
- Every second frame keeps the shadow map and the colored light's voxels of the frame before and moves the map's matrix along with the
  camera. The light still spreads every frame. A new map is drawn at once when the camera enters another block, or on a reload.
- Only for Complementary packs, because only those were checked. In the cloud the average frame took about 30% less processor time, but
  frames alternate between long and short, so whether it feels smoother has to be judged on a real PC.

## The Great Cog (0.3.107, mods/circles_cogs_wheel)

- What it is for: a new world used to look like any other until the first horde. Now a new player wakes up facing something that belongs to this pack, and its first wish can be met in ten minutes. It hands out no conveniences (levels, and one crate per full circle), and it never ends.
- Placement: at the very first start of a normal overworld (game time 0, not flat, structures on). `Site.find` compares terrain heights within 72 blocks of the spawn and takes the flattest dry spot, `Site.prepare` levels it and fells the trees, then the spawn moves to its south side, looking north. **A world that has been played is never touched.** There a player crafts the Great Cog and uses it on flat ground; it refuses and names the block that is in the way.
- Parts: `hub` (the axle, holds all progress, drawn as the whole wheel), `rim` (invisible, solid), `stone` (three blocks each, `stone` 0 to 7). Stones and rim cannot be broken. Breaking the hub with a pickaxe takes everything along; the item keeps the progress. No contraption or physics assembler takes any of it along (`create:non_movable`, `simulated:non_movable`).
- Offerings: by hand, or any item transport into a stone. A comparator reads a stone from 0 to 15. Lists are in `Asks.java`, one per stone and one entry per circle: building, machines, thaumaturgy, botany, kitchen, blood, guns, journeys. When a list is used up its entries come back in random order and in larger numbers, up to seven times.
- What shows: an eighth of the wheel per stone, plated in the next metal of rust, copper, brass, blue, blood, gold, void; a ray on the ground per lit stone; rings on the ground after the first and second circle and a star after the third. From the first circle on the wheel turns, faster with each one.
- The axle (0.3.110): the hub is a Create generator. A shaft fits on either end until the front opens, then only on the back (north), 512 SU per full circle (one large water wheel each), 16 RPM, then 32 from the third circle and 64 from the sixth.
- The door (0.3.110): **"fully repaired" means void metal, after six full circles** (`Door.OPEN`). The sixth round asks for a void core, which is also what the transfinite altar costs, so the Infinity dimensions stay at tier 5. Before that a skin of light grows in from the rim, a sixth per circle.
- Where it leads: first to a land taken from the wheel's seed. A thing thrown in by a player turns the wheel to the land of that item (a book: by its text, a transfinite key: its own) and lies there on arrival. Things from machines never turn it, they only pass. Known lands are remembered in the hub (`Fars`), also when it is broken and set up elsewhere.
- What one sees in it is the real land: `Door.ready` has 9 by 11 chunks made around the arrival point, `View` reads the outline and the map colors of 13 rows of blocks from them, once to the north and once to the south, and `DoorView` projects those rows onto the door from where the player stands. The picture is taken when a land is opened, not live; only daylight follows.
- The way back: a half-size wheel (`far`, unbreakable) with the same kind of door. It knows the great wheel by its seed (`Seen.wheels`), so it finds it after a move. Without any wheel it leads to the world spawn.
- `Infinite.java` is the only class that touches the Infinite Dimensions mod. Without that mod the door stays shut.
- Models are generated (`wheel.py`, OBJ). The Ponder scene is built in code, and its texts are taken from there into the language file.
- Streams Reflowing's notice in the chat is off (`config/streamsreflowing.properties`, `welcomeMessage`), because it covered the first sight of the world.

## The Great Cog as a gateway (circles_cogs_wheel 1.2.0)

- After the sixth circle the front (south) opens once, in nine seconds (`Door.STOP` to `Door.END`, sounds in `Door.cue`): the wheel stops, its jewels slide out to the rim, the heart leaves the axle, the spokes fold back, a shutter closes behind them, then the arch, the doorstep and the light. It waits until a player is within 40 blocks. The time is not kept in the item, so a wheel opens again wherever it is set up, and wheels from before 1.2.0 open the first time somebody comes near.
- One goes in from the front only (`Door.watch`), and always comes out of the front of the other wheel. The small wheel's front is its north side, so nobody has to be turned round. The back is solid (`plate`) and carries the shaft (`HubBlock.OPEN`).
- The ground: nothing needs it. The doorstep (`step`) belongs to the wheel, and the lower rim turns solid wherever the ground below was dug away (`Door.bare`). Breaking a floating wheel leaves no dirt in the air.
- The stones mend in the same steps as their eighth of the wheel: broken, strapped with copper, whole with brass, then framed in blue, blood, gold and void.
- Models: `wheel.py` has `fights`, which lists faces lying in one plane. Run `python3 wheel.py` after every change; the casings round the gems flickered because two of them shared their sides. What it still lists for the gate and the rusted wheel is hidden inside.

## Finishing a quest (0.3.111, mods/circles_cogs_spark)

- FTB's grey "Task completed!" and "Quest completed!" boxes are taken off the screen (`ToastAddEvent`). Its other boxes (rewards, errors, chapters) stay. The recipe book's "New Recipes Unlocked!" boxes are gone too (0.3.125): JEI does that job, and they came with nearly every new item.
- It waits while a new dimension is arriving, and stays off the death screen.
- One quest: it sits in a cog in the top right corner. Every task turns the cog a notch and fills its ring. When the last one is done the cog takes the color of the quest's area, and light runs to the quests that can be started now: up to four with names, the rest as dots. A small gold diamond means a reward is waiting.
- Four or more at once: one small map with every finished quest at about its place in the book, lit one after the other, with the name of the biggest.
- It says nothing in words except quest names. Areas and colors come from `quest_graph.json`.
- The game's own advancement boxes keep the corner, the scene hangs below them. It also shows over open screens, because quests often finish while crafting.
- Client only. `/ftbquests change_progress` does not trigger it, only real progress does.

## A new player's first seconds (0.3.132)

- Nothing in the hand and nothing in chat when a new world opens on the Great Cog: the Deep Void's wiki book is off (`Deep Void Config.toml`, GiveWikiBook), and the Ice and Fire and Nether Exotics tabs don't announce themselves (`kubejs/data/*/advancement`). Check this after adding or updating mods.

## Dying (0.3.112, mods/circles_cogs_lives)

- The red screen is gone. The camera lets go of the body and circles the grave; beside it stands a slice through a trunk with one ring for every life, the newest under the bark.
- A ring is as thick as the life was long (by square root). Clockwise from the split it shows where the player was (each dimension has its own tint) and, as lights in the area's color, every quest finished in that life. The split is where each life ended.
- The camera starts on the side with the most room and looks from higher up where something is in the way. Coming back into a world while dead shows the rings as well.
- Pointing at a ring names the life, its length and its end; pointing at a light names the quest.
- Kept on the server with the player (`circles_cogs_lives` in the part that survives a death): the last 48 lives, up to 400 quests each. The life a player was in when this arrived counts from its real start, without its earlier quests.
- If the server sends nothing, the game's own death screen comes up, only without the red.

## Arriving in a dimension (0.3.114, mods/circles_cogs_worlds)

- The land around the player (132 blocks square, every third block) is rebuilt in miniature out of its own blocks, with their real textures, and swings to the front of a brass ring, among the worlds already seen. The cut sides show what lies below: dirt, then rock. A land with a bottom becomes a ball; one with nothing below it (the End, the Aether) becomes a single floating island, the one the player stands on or nearest to, and a cloud only where there is no island (since 0.3.149). The first visit takes seven seconds and the blocks drop into place from where the player stands. Later visits are shorter, and nothing shows within five minutes of leaving a world. Worlds seen before 0.3.149 keep plain colors until the next visit.
- Jade's box is off while the worlds or the things a blood altar offers are up (a small Jade plugin, `Looking`, in both jars).
- One thing at a time (0.3.125): the world comes first, then the advancement boxes that came with it, with the finished quest below them. Before, all three played at once, part of it over the loading screen.
- Under a roof (0.3.147) each cell takes the floor nearest in height to the cell before it, from the middle outwards, so the ground stays in one piece. Falling lava and water are looked through, solid rock is a low wall, and no liquid stands above its shore.
- It waits for the land to load and for older boxes to go. Being hurt ends it early. Under boss bars it moves down.
- The ring holds the last nine worlds or so, always with the one the player came from.
- Names: `dimension.<mod>.<id>` in the language files; the mod adds the missing ones. Infinite dimensions only have numbers, so each gets a name made from its number, the same for every player.
- The cloakroom's rooms are not a world and show nothing.
- Client only. Planets are kept per world or server in `circles_cogs_worlds/` in the game folder. No setting and no gameplay effect.

## The night sky (0.3.115, mods/circles_cogs_sky; quiet since 0.3.136)

- Every quest a player has finished is a star in the Overworld's night sky. Each area of the quest map is one constellation with the shape it has on the map, in its area's color.
- The constellations sit where they keep the sky even at every hour of the night and every stage of progress, also for a player who only does magic or only machines. The places are worked out from the quests when a world is joined, so they can shift when quests are added.
- To the naked eye the stars are small points without lines or glow.
- Through a spyglass the view opens to 62 degrees, closes in to 38 on a constellation, shows its lines, rays and name, and darkens the other stars. The star in the middle shows its quest's name. A block in the way leaves the spyglass as it always was.
- A star has one thin line, to the nearest finished quest of its own area that it came from.
- Quests finished by day fall into place one after another once it is dark and the player can see the sky. After logging in, everything is already in its place.
- Stars are behind the moon. The sky leans with the moon's path when a shader pack tilts it (Complementary Unbound does, by 40 degrees).
- Drawn after the world and only where nothing else was drawn, so it works the same with shader packs. Rain, blindness and water hide it. Client only.

## Where a new world starts (0.3.115, mods/circles_cogs_wheel 1.1.1)

- A new world never starts within 160 blocks of Thaumaturge's tainted land: a tainted sheep killed a new player there within a minute. If the game picks such a place, the start moves to the nearest clean land (up to 4,096 blocks). Worlds that were already played don't change.

## Keys (circles_cogs_keys 1.0.0, client only)
- `config/circles_cogs_keys.json` is the pack's key layout: `moves` (key, where it was, where it goes) and `when` (what each key needs to do anything).
  Both come from `layout.py` in the project's "keybinds" folder.
- The new place becomes the key's default, so "reset" in the options leads there too. `options.txt` names every key, also untouched ones, so a key
  still on its old default is moved once, noted in `local/circles_cogs/keys_moved.txt`. A key the player chose stays, and so does one whose new
  place the player already uses for something else.
- Rules of the layout: a key that always does something has its letter to itself. Keys that need different things (in hand, ridden, looked at) may
  share one. Second actions go on Alt, not Ctrl or Shift: those are held while sprinting and sneaking, and would swallow the letter's first action.
- Never put anything on Ctrl or Shift + H: the wand reads both itself. Never give a modifier to Supplementaries' quiver, Easy Villagers' or Trade
  Cycling's keys: they ignore it.
- `when` only decides what the key page marks. "game" always acts, two things under "wear:" can meet, other different words can't.
- Alt alone opens Create's wheel near a toolbox. An Alt key of the layout closes it again and still works.
- TFMG registers four keys and uses none of them, so they have no key.
- Quest texts name a key with a `keybind` component, never with a letter.

## Towns at the end of the line (0.3.117, mods/circles_cogs_halts)

- Trains had about 20 quests and nothing that needed them. A Freight Board (mechanical crafting, needs a railway casing) founds a town: at least 500 blocks from the world spawn and the founder's own respawn point, 400 from other towns, never where there is a ceiling. Nothing is generated by itself, so played worlds don't change.
- The board shows the next building and what it takes: two building materials plus one or two goods whose quest somebody in this world has finished (`goods.json`, made by `gen/goods.py`). Amounts grow by 12% of the first order per building, up to four times.
- Goods only come off a train standing at a station within 48 blocks of the board, 256 items a second per carriage, also when nobody is near and the town isn't loaded. By hand or funnel it takes nothing.
- A full order puts up a building on the next free plot along the street behind the board: 14 kinds, first the freight shed, every third a cottage, after one of each more of the common ones. Wood, stone and roofs come from the biome. It builds only while loaded, about 15 seconds each.
- A plot is only used if everything on it is natural land. Whatever a player built is never cleared, paved or built over. A plot that is too steep, wet or built on is skipped for good.
- In return: 1.3 times the EMC of the order in up to three goods that the town's buildings make, loaded onto the train as room allows, plus a loot crate every fourth building. Nothing a town sends is ever something a town wants.
- Quest credit goes to the founder, to the owners of trains that call there, and since 0.3.121 to everyone who has been within 64 blocks of the board.
- One named villager per building, 14 at most, and one iron golem with the fourth building.
- Taking the board down returns it with the town's name. It can only go back up within 40 blocks of where the town was founded. Meanwhile the town takes nothing.
- The sails turn faster in rain and storms, and the clock shows the game's time.
- For testing: `/halts found north|east|south|west` and `/halts deliver`.

## Beasts in the pack's machines (0.3.118, crossmod_beasts.js and circles_cogs_serpents 1.2.0)

- The dragonforge aperture takes a skyforged frame in its empty middle, so the Dragonforge quest now also follows Skyforged Frame. That is the only gate; everything else is a second road or a use for a drop.
- Create: dragonforge bricks in a heated press (three scale blocks for four bricks, five by hand), dragon meal in a mixer (two for the price of one). Neither has EMC, or they would make some from nothing.
- An item drain turns a bottle of dragon blood into 1,000 mB of essentia vitae and gives the bottle back. Scales and bottles make blood in the forge, so a tame dragon can feed a blood altar.
- Fire dragon blood superheats a blaze burner for 4,800 ticks. A fan through dragon ice freezes in bulk.
- The elves trade Ice and Fire's pixie dust for Botania's. A distillery makes spectral dust from ectoplasm and foul fume (before, only spectres dropped it). The decomposer takes dragon flesh.
- Joy of Painting, Unusual Furniture and Tiny Flowers got nothing: they are decoration, and their own recipes are fine.
- Ponder: 13 scenes in `BeastScenes`, using the compat mod's `Stage`. They carry the compat mod's namespace, so its captions need no language file.
- Two traps the scenes point out: a dragonforge with iron but no blood burns the iron to ash, and a bottle used on the exact middle click of a dead dragon costs the heart and the egg.

## The ride: going through your own factory (0.3.120, mods/circles_cogs_ride)

- Sneak and right-click something on a belt or depot with empty hands, and the camera rides along as that item: under presses, over saws, through millstones, basins, funnels and chutes, off the end of a belt. It turns into whatever the item turns into. Sneak again to get off. Getting hurt or being moved ends it too.
- It only watches. The factory runs exactly as it would, nothing gets faster or cheaper, and the player's body stays where it stood.
- A ticket shows everything the item has been and how its time went: gold moving, blue in a machine, red waiting, purple falling. After the ride the route stays in the air for a minute, with a light wherever the item stood still, bigger the longer it stood. Lights at one spot stack up.
- The server follows the stack by its own object on the belt. When a machine replaces it, the nearest stack that wasn't there a tick ago is taken for it. Only a machine turns it into something else; if somebody takes the item away, the ride ends (0.3.121). Basins, saws, millstones, crushing wheels and chutes hand their work back, so it waits up to a minute at them. Anything else that takes the item ends the ride there.
- Rides end 110 blocks from the player.

## The reel: rites you dance (0.3.123, mods/circles_cogs_reel)

- A Witchery rite was up to 68 chalk marks and one click. Now, once the offerings are taken, the rite waits for its circle to be danced. Stepping on a mark lights it and plays the next note of a jig. The dancer holds a ribbon that winds around a pole of light over the golden glyph, as high as the circle is lit. Rings are danced from the inside out.
- A lit mark goes out after 2 seconds plus 0.3 per mark in its ring, so walking is enough and stopping isn't.
- A danced rite costs half its altar power (the cost at the start of its output, not the cost per second). The full amount must still be there to start it.
- White chalk: just the dance. Otherwhere chalk: every step also lights the mark across the circle, and the dancer's echo runs there with a second ribbon. Infernal chalk: the dancer's shadow comes the other way and puts out marks. Jump over it and it is gone for 1.5 seconds. Run into it and the last six marks go out.
- Anybody within 14 blocks can join. Everyone who stepped on a mark gets the quests.
- Nobody has to dance. After ten seconds without a new mark, on a second click on the golden glyph, or with nobody near, the rite goes on at full price, as Witchery made it. A rite started by a deployer never waits.
- A rite that won't start used to only hiss. Now rings of light mark the missing chalk, red ones the wrong chalk, and the missing offerings float as ghosts. If those are right, one line says what else is: altar power, moon, weather, sacrifice, cat. It guesses the rite from the offerings, so without any it says nothing.
- The dance is kept in memory only. After a restart the rite goes on without it.

## Loose threads: infusions you have a hand in (0.3.119, mods/circles_cogs_threads)

- Infusion was one click and then waiting for luck. Now, while somebody is within 9 blocks of a running infusion, threads of its essentia slip out of the matrix every two to four seconds, at most three at a time. A click on the loose end catches it: 1.5 stability back and one essentia less to pay. Missing one costs nothing.
- An accident (Thaumaturge's own instability event, at its own odds) comes as a red thread first and only happens if nobody catches it within 75 ticks. Catching it gives 5 stability. There is one red thread at a time, so what would go wrong meanwhile doesn't.
- With nobody near, an infusion runs exactly as Thaumaturge made it, so automated altars gain and lose nothing.
- Every caught thread winds around the matrix in its aspect's color and plays the next note of a tune. A missed thread starts the tune over. At the end the cocoon closes on the pedestal and runs out over the floor.
- A matrix that does nothing on a click now answers. Pale threads lead to the offerings that are missing, shown as ghosts, and red ones to what doesn't belong. It only knows recipes the player has the research for, and says nothing when several fit equally badly.
- An infusion that runs out of essentia hangs the aspects it still needs from the matrix.
- Look (0.3.147): the matrix rises, bobs and turns while it works, so everything of ours follows it (`Weave.follow` repeats its renderer's math). Threads are straight, square lengths of yarn, the aspect's own icon hangs on the end, and caught ones are square windings that turn with the cubes. Nothing round.
- Threads are kept in memory only. After a restart an infusion goes on with none.

## Thaumaturge's effects with shaders (0.3.122, mods/circles_cogs_aura, client only)
- Nodes, wisps, obelisks and other effects were missing with shaders on Sophie's PC. The cloud never reproduced it: there they show even
  without this mod. All missing effects shared one step that visible ones (nitor) don't use: Thaumaturge drew them over the finished
  picture (`LateWorldRenderQueue`, `AFTER_LEVEL`). `LateQueueMixin` and `ManagersMixin` move them into the pack's own frame.
- `IrisCompatMixin`: one failed call used to switch Thaumaturge's Iris support off until a restart. In a test that hid wisps. Failures are
  now logged once ("Thaumaturge's Iris link failed") and support stays on.
- `Starfield`: a pack can't run the mod's star shader, so obelisks, eldritch portals, holes and flux rifts use textures looked up by the
  direction from the eye. Without shaders the mod's own shader still runs.
- `GlowMixin`, `ShardMixin`, `PackShaderMixin`: on blocks, Iris gave added light the program for solid blocks, where it got lost. This one
  did reproduce, and hid the glow of the infusion matrix, stabilizers and our loose threads. They now use the program for glowing eyes and
  keep their own blending.
- Recheck after updates of Thaumaturge or Iris.

## What the altar takes: pawned things (0.3.124, mods/circles_cogs_pawn)
A blood altar (Neo Vitae's Ara Vitae) also takes other things than blood. This is a choice about how to live for a while, on purpose not another thing to catch in time (infusions and rites are that).
- Sneak and use the altar with an empty hand: six things of yours stand around it. Look at one and use: it goes to the altar, which lends 2,000 life essence (as much as five hearts on a bare altar), never more with runes. Use it again to pay 2,000 back from the altar and have it again. No timers.
- Each thing lies with one altar at most. If the altar goes, everything returns to its owners, free of charge. Death changes nothing.
- What the owner lives with, and what the altar does with it:
  - Colors: everything is gray except red. / Flowers (at most 30) and crops grow within 6 blocks.
  - Warmth: freezes slowly, by day a little, at night more, in snow or water until it hurts. Block light 11, fire, sun in a hot biome, the Nether, leather armor and fire resistance help. / Crafts twice as fast.
  - Appetite: food fills half. / Eats food that lands on it, 15 essence for each point of hunger. Belts and droppers work.
  - Luck: 1 ore or kill in 4 drops nothing. / 1 craft in 8 comes out twice (never unstackable results).
  - Shadow: no shadow, and monsters see you from twice as far. / Strikes the nearest monster within 6 blocks for 2 damage every 1.5 s, for its essence. No drops for the player.
  - Heartbeat: three hearts less. / 10 essence every 2 s.
- Two people can leave things with the same altar, and the effects of luck, shadow and heartbeat add up.
- Saved in the overworld's `circles_cogs_pawn` data. Machines (fake players) can't deal. Quests: What You Can Spare, Paid in Full, Joint Account (optional), Nothing Left to Give (optional). Ponder scene on the altar.

## Raising bio-forges (0.3.126, mods/circles_cogs_brood; new look and colors since 0.3.137)
A bio-forge is an animal with a body of its own, which it passes on. The body is the only readout: no numbers anywhere, on purpose.
- Every bio-forge, also those built earlier, has its own colors. Built ones have three arms, a middling belly, one eye and no teeth, and work exactly as before: 40 ticks for a craft, the recipe's nutrients.
- Arms (2 to 8): 120 ticks divided by arms for a craft. Belly (0 to 6): nutrients x (1.2 - 0.1 x belly). Teeth (0 to 4): 5% each that an ingredient isn't used up. These three count when it works by itself; the belly also counts in its screen. Eyes (0 to 6): picks up what its recipe needs from that many blocks away. Never items it doesn't need, and food only below half.
- Young: right-click two grown ones, at most 4 blocks apart, with hormone secretion. After a hug a young one stands on free ground between them, and the parents rest for 10 minutes. Each part comes from one parent and is one better in 30% of cases, up to 70% if the parents did 128 crafts since their last young, and one worse in 12%. Colors mix, and now and then a new one turns up.
- A young one can't work. It eats a nutrient every two seconds and is grown after ten fed minutes. Fed by hand or by hopper.
- An empty hand takes what it made. Sneak clicks stay free for Carry On. A name tag names it.
- As an item it keeps its body and looks like it (`self` component).
- Automation stays the compat mod's (0.3.39); `WorkMixin` changes only its time, food and waste. The model is drawn in code (`Body`), arms are springs with a wish. Quests: It Has Your Eyes, They Grow Up So Fast, All Hands and Line of Descent (optional). Two Ponder scenes.
- Look: Biomancy's own kind of creepy, but somebody to grow fond of. Slumped flesh with ribs around the gut, bone teeth, wet lidless eyes whose pupils widen near a player, thin arms with bony hands on the ground, and one hand that reaches for whoever stands close. The heart beats faster with company.
- Eyes (Sophie's pick, 0.3.141): no lids and no mouth. A forge that sees badly has one to three big eyes, a good one is covered in them (`MANY`), some adrift in its gut. Alone, each wanders by itself; near a player all of them stare. The body has eight sides, so the eyes sit at different depths. The teeth ring the open gut.
- Ten strains of flesh (`Strain`): Biomancy's own plus jaundiced, bilious, gangrenous, drowned, cyanotic, bruised and livid, and the rare pallid and necrotic. Any dye turns a forge into the nearest one, white and black into the rare two. Young inherit the color.
- Colored flesh blocks (`Flesh`): 25 of Biomancy's building blocks in the nine other strains. A forge makes them in its own color, by hand and by itself. Textures, models and recipes come from `gen/blocks.py`, the JEI groups (one per color, in the same jar) from `gen/groups.py`. Quest: Off-Color. JEI lists them as bio-forge recipes with the forge of that color drawn beside the arrow (`client/Pages`); no such recipes exist in the game, a forge colors what the plain recipe makes.

## Moons of your own (0.3.127, mods/circles_cogs_moons)
What a factory is for once everything is made. There is no last moon and no reward at the end, on purpose.
- The Moonwright (`moonwright`, made from Captive Star, Bottled Sky, Living Solder and Dawnglass) makes one moon each. It keeps its moon when it is moved. Losing it leaves the moon in the sky.
- One full block put in is one block of the moon, never more, so nothing can be copied. By hand, or by anything that inserts items. No block entities, nothing unbreakable. Saplings, flowers and other bushes get planted on top where they can stand; up to 64 wait for soil.
- `Order`: places go from the middle outward in layers, with hills that grow along. Up to 160 blocks a tick, radius up to about 60 (roughly a million blocks). Full after that: then it's time for another one. Blocks land only in free places, so buildings stay.
- All moons lie in the dimension `circles_cogs_moons:moons`, 1024 blocks apart at height 128. Void, always day under a black sky, sheep, chickens, rabbits and foxes on grass, no monsters. Players weigh 38% there and take no fall damage.
- An empty hand on the Moonwright goes up, from 64 blocks.
- Every moon from 64 blocks pulls toward its middle (jar 1.1.0, wished by Sophie), with Create Riftborne's own gravity (`Pull`). That only knows six directions, so a moon has six sides, and the pull turns where one side meets the next. It reaches 24 blocks above the ground. Players, animals and items are all pulled. Without Riftborne everything falls down as before.
- Jetpacks push along the pull as well (jar 1.1.1, `Turn` and two mixins, into Create Jetpack's FlightLib and into Stuff & Additions, whose height limit then counts from the ground below the wearer). The thaumostatic harness and other creative-style flight need nothing, Riftborne turns those itself.
- A growing moon buries nobody: whoever stands where a new block lands is lifted along their own side (`Moon.lift`).
- The way home (`Trips`): look at the world in the sky and jump, with nothing in between. Items thrown at the world go home too. Whatever gets out of the pull and falls still comes down at the Moonwright, unhurt.
- Belts (with a funnel), chutes, hoppers and mechanical arms feed it (tag `circles_cogs_compat:arm_targets`). While a moon has something to do, its chunks stay in memory and the blocks wait for them; without that, slow feeding of a large moon cost 58 ms a tick, now about 1 (0.3.128).
- `View`: the outermost block in 1536 directions, read from the real moon every two to ten seconds while it grows, less often the larger it is, and every 30 while somebody is there. The stand and the sky draw that out of straight blocks with their real textures (small moons block for block), so what is built up there shows from down here. Everyone sees every moon in the Overworld's night, larger the more blocks it has; on a moon you see the others and the world below.
- The sky is drawn after the level, only where nothing else is, as the quest stars are. Shader packs put their own clouds into the moons' sky.
- Quests: One Small Step, Ground Control, What Goes Up, A Giant Leap (10,000 blocks), A Bit of Everything (64 kinds, optional). Credit goes to everybody who used that Moonwright. No EMC.
- For tests: `/moons`, `/moons feed ID ITEM COUNT`.

## The Cloakroom (0.3.129, mods/circles_cogs_cloakroom)
What the late relics are for: 133 late quests ended in a tool or ring that was made once and put in a chest. None were cut, because one good relic is a quest of its own. Now each finished one is also a card in a deck. It has no last room, on purpose.
- An empty hand on the `cloakroom` hands in everything: items, armor, curios, levels, effects, food. The worn armor hangs on the rack meanwhile. The rooms lie in the dimension `circles_cogs_cloakroom:rooms`, one row for each rack in use. Whoever uses the same rack meanwhile joins, and gets as many picks as the others had.
- Everybody gets a stone sword, a stone pickaxe and 6 bread, and before each room takes one of three relics off the hooks. A relic is in the deck if anyone in there has finished a quest that asks for it (`Relics`, about 50, plus 10 plain things that are always in). They come with what they need: mana, fuel, ammunition.
- Nine kinds of room (`Rooms`), each possible with only the first three things: a long jump never goes up. Every tenth room has a boss. The walls can't be broken. With depth, monsters get 5% more health and 2% more damage a room, and rooms get longer up to about 24.
- Falling costs three hearts and puts you back at the door. There is no lava and nothing else that kills without a warning. In a locked room the last monsters glow after a minute. Between rooms you get four hearts and some food.
- Every third room earns a crate. Out of hearts: home with half of them. The rack between the rooms takes you home with all.
- `Locker` writes what was handed in to disk before taking it, and gives it back on leaving, on death, and at the next login after a crash or logging out. What is lent (component `lent`) disappears outside.
- In there, items don't count for quests or advancements, and quest rewards can't be claimed (they would be lost with the rest).
- New relics: add a line to `Relics` with everything the thing needs to work. Nothing that stores items, brings you home or holds EMC to keep.
- Quests: Check Your Coat, Right Where You Left It, A Good Hand, Top of the Bill, Held Over (optional).
- After changing a room, walk it: `Bot.java` in the project's `cloakroom` folder jumps, swims, digs and fights through one with real key presses.
- For tests: `/cloakroom room KIND DEPTH`, `take 0-2`, `see Z`, `next`, `home`, `state`, `relics`.

## Joining a dedicated server (0.3.129, compat mod 0.1.48)
Sawmill fills the creative tabs whenever somebody joins, to sort its recipes. Together with Tiny Flowers that failed on a dedicated server and everybody was turned away with "Invalid player data"; worlds hosted from the game were fine. `SawmillServerOrderMixin` leaves Sawmill's recipes in their own order there.

## Performance: measured on ALEX (0.3.135)
- One minute each in Sophie's base, Unbound and FSR on. Share of the drawing thread's active work spent on shadows: 25% at `full`, 15% at
  `half`, about 14% more frames by calculation. Sophie could hardly tell them apart, so `half` is the default from `circles_cogs_frame` 1.5.0.
- Casting depots went from 1.0% to 0.04%, Estrogen's and KubeJS's idle layers from 1.6% to 0.06%.
- The backpack fix of 1.2.0 missed the main caller, the model's override list. `BackpackModelInfoMixin` covers it.

## Create Riftborne (0.3.146)
- Sits in the void tier. Noctite, the coils, the drives and the field blocks open after the End. The Rift Heart is an infusion around a Void-Laced Core, so the Rift Engine, the Skitter and the Nexus come after it.
- `riftborne.js`: every machine takes one part of another mod that already does the same job (levitite hovers, gravitite falls sideways, amber holds still, a daffomill pushes, a mirror sends items, a waystone marks a place).
  Resonance coils leave the press as `kubejs:quiet_coil` and are charged in the energiser.
- The other way round: the Moonwright needs gravity fields, the transfinite altar and Mirror Gates need spatial lenses, the Watch of Flowing Time needs stasis fields, the Void Ring needs a Rift Heart, and void paper is pressed in stabilized phase fluid.
  Nothing on the way to the Void-Laced Core may ever need a Riftborne part, or the order closes into a circle.
- Nexus: the mod's own seven conversions overlap ProjectE and are gone. Ours make second copies of boss drops.
- `config/create_riftborne-server.toml` holds only the block each dimension asks for; the game fills in the rest. `minecraft:barrier` closes a dimension to ships (Cloakroom, blood dungeon, dreams, mirrors, bedrock).
  An anchor has to be placed by hand first, so no dimension opens early.
- Item Slipgates duplicated their item when a ship started moving (`silent_assembly_removal.json`). New Age wires broke when their ship started moving; `kubejs/data/circles_cogs/tags/block/carries_links.json` adds the connector to the
  blocks whose saved positions move along, and the wires then also survive jumps.
- No EMC on purpose: noctite and everything after it has to be mined and made. Aspects are fixed for raw materials only.
- Quests: area Phase Space, 18 quests, made by `riftborne/quests.py` in the project files.
- Keys: calling the Skitter is Alt+X, unloading it Z, leaving the tether winch Z. Its own Left Alt would have let go of the winch on every Alt key.

## Clear sky in the Aether (0.3.152, mods/circles_cogs_sky 1.2.0, client only)

- The Aether shares the Overworld's weather, but nothing can fall there. Complementary draws rain in a place without rainfall as a sandstorm, so Overworld rain filled the Aether with thick tan fog.
- `ClearAether` sets the client's rain and thunder to 0 before every frame in the Aether. The server's weather is not touched, and deserts keep their sandstorms.
- Sophie likes the idea of fog in the Aether during rain, only not the yellow tint. An own fog there is for later; this class is the place to start.

## Aether lines (0.3.155)

- Sophie wants Aether materials made on a factory line, for levitite above all. `aether_lines.js`.
- Bulk enchanting (Create: Dragons Plus, fan through golden aercloud): cobblestone to holystone, sand to quicksoil, dirt to Aether dirt. Bulk washing holystone gives an ambrosium shard one time in four.
- Gate: golden aercloud comes only from the Aether.
- A fan keeps processing what it made while a recipe takes it. So healing stone now starts from mossy holystone, and quicksoil glass is smelted from quicksoil. Never add an enchanting recipe whose input is the output of one of these lines.
- Ambrosium shard EMC went from 64 to 4, so washed cobblestone is no EMC pump.

## Trades and drops in JEI for everyone (0.3.157, mods/circles_cogs_ledger)

- Just Enough Resources reads loot tables and trades from the running world, which only the host has. A guest saw 545 mobs without a single drop, empty chests, and only the trades of plain Minecraft.
- When a player joins, and after every `/reload`, the server reads both once, packs them (about 18 KB) and sends them before JEI starts. Small mixins hand them to JER and to the Trading Floor's own trade page.
- The host gets the trades this way too: JER stops reading a villager's level at the first trade that gives nothing, such as a map, and lost 144 of 975 trades.
- While trades are read, looking for structures and biomes finds nothing on that thread, so that trades for maps don't search the world or use up map numbers. Maps are therefore not listed.
- A trade that picks a random item shows one example, the same for both players.
