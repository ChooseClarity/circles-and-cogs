// Circles & Cogs: seventeen milestone quests (the seven finales and ten of the biggest others) each wake their own horde,
// themed after what the quest is about.
// The horde arrives at the next sundown (or soon, if it is already dark). Milestones can be finished in any order:
// each horde comes once per world, with two quiet nights between hordes (one if three or more are waiting).
//
// Two things about the players shape it:
//   Defence: guns bring crowds of weak mobs, sentries bring a middle number, hand fighting brings few.
//   Gear:    the quest sets the expected level (1 to 5), and the players' gear moves it one down or up to two up.
// The level is an Undead Nights difficulty level (config/undeadnights_difficulty_config.json): health, damage, armour, block breaking.
// Undead Nights' own horde nights and its horde list are not used.
// Trophies: the leader (the first kind in the last wave, bombers aside) carries the horde's trophy. When it dies, everyone who fought or who has
// finished the quest gets their own, at once or whenever they next can. A horde whose leader got away, or whose quest was finished before hordes
// existed, can be called with the horde bell. What trophies do is in trophies.js.
// Once all seventeen have come, raids keep coming for good: raids.js.
// Hand-written, not generated. Test with: /cc_horde <horde 1-17> <hand|sentries|guns> <level 1-5>

let $CCSpawn = Java.loadClass('net.petemc.undeadnights.util.SpawnProcess')
let $CCFinder = Java.loadClass('net.petemc.undeadnights.util.SpawnLocationFinder')
let $CCRandom = Java.loadClass('net.petemc.undeadnights.util.RandomExtention')
let $CCMob = Java.loadClass('net.petemc.undeadnights.config.HordeConfig$MobSpawnData')
let $CCUndead = Java.loadClass('net.petemc.undeadnights.UndeadNights')
let $CCHeight = Java.loadClass('net.minecraft.world.level.levelgen.Heightmap$Types')
let $CCAttributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
let $CCModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
let $CCBlockPos = Java.loadClass('net.minecraft.core.BlockPos')

// workshop hands: goggles on, wrench in hand, neither ever drops
let CC_ENGINEER = '{ArmorItems:[{},{},{},{id:"create:goggles",count:1}],HandItems:[{id:"create:wrench",count:1},{}],ArmorDropChances:[0f,0f,0f,0f],HandDropChances:[0f,0f]}'

// mobs: [id, by hand, with sentries, with guns, options], counts are per wave for one player.
// options: last = only in the last wave, nbt = extra data, exact = no random spread, grow = each wave brings more.
// dry on a horde = the sky clears when it starts, because rain kills endermen. The first mob in each list is the fodder.
// Every mob here was tried on a server: it walks to a player 45 blocks away and fights. Left out because they do not, or
// because they burn or break bases: cultist clerics, crimson alchemists and rangers, blazes, brass drones, aether sentries,
// spectres, banshees, witch hunters, vengeful golems, the brass colossus (150 damage a shot),
// the Crimson Praetor (a blast that does 50 through warden armour), nightmares, shulkers, eldritch wardens,
// Lilith (survives /kill), corruption avatars (eat blocks).
// a head block and nothing that drops
let ccHead = block => '{ArmorItems:[{},{},{},{id:"' + block + '",count:1}],ArmorDropChances:[0f,0f,0f,0f]}'
let ccBigger = (scale, health) => '{attributes:[{id:"minecraft:generic.scale",base:' + scale + 'd},{id:"minecraft:generic.max_health",base:' + health + 'd}]}'

let CC_HORDES = {
  '7B13204011EF26DF': { n: 1, trophy: 'banked_coal', level: 1, name: 'The Ashen March', line: 'You carried their fire out of the Nether. They are coming for it', waves: [3, 3, 3], mobs: [ // Blaze Rods
    ['undeadnights:horde_zombie', 6, 7, 12],
    ['regions_unexplored:ashen', 2, 3, 8],
    ['minecraft:zombified_piglin', 1, 2, 3],
    ['minecraft:wither_skeleton', 1, 1, 2, { last: true }]
  ] },
  '503A71163D7B23D3': { n: 2, trophy: 'punch_card', level: 2, name: 'The Night Shift', line: 'Dead engineers and dead thaumaturges, working together at last', waves: [2, 3, 3], mobs: [ // The Arcane Cog
    ['undeadnights:horde_zombie', 6, 8, 18, { nbt: CC_ENGINEER }],
    ['thaumaturge:brainy_zombie', 2, 3, 6],
    ['undeadnights:elite_zombie', 1, 1, 2],
    ['thaumaturgicconcilium:mad_thaumaturge', 1, 1, 2, { last: true }],
    ['undeadnights:demolition_zombie', 1, 1, 1, { last: true }]
  ] },
  '16C21FAD171ABEB1': { n: 3, trophy: 'valkyries_tether', level: 2, name: 'What Fell Through', line: 'The door opens both ways', waves: [2, 3, 3], mobs: [ // The Sky Door
    ['undeadnights:horde_zombie', 3, 5, 12],
    ['thaumaturge:brainy_zombie', 3, 4, 8],
    ['aether:blue_swet', 2, 3, 6],
    ['aether:cockatrice', 2, 2, 3],
    ['minecraft:phantom', 1, 2, 3],
    ['aether:valkyrie', 1, 1, 2, { last: true }]
  ] },
  '5771878C469DC9A3': { n: 4, trophy: 'crimson_votive', level: 3, name: 'The Crimson Procession', line: 'The cult has seen the frame, and wants it', waves: [2, 3, 3], mobs: [ // Skyforged Frame
    ['thaumaturgicconcilium:crimson_shade', 4, 6, 15],
    ['undeadnights:horde_zombie', 3, 4, 10],
    ['thaumaturge:cultist_knight', 3, 4, 7],
    ['thaumaturge:cultist_ranger', 1, 2, 3],
    ['minecraft:phantom', 1, 2, 3],
    ['thaumaturgicconcilium:crimson_paladin', 1, 1, 2, { last: true }]
  ] },
  '5A440961B9CBA561': { n: 5, trophy: 'huntsmans_horn', level: 4, name: 'The Wild Hunt', line: 'The elves gave you something. The Huntsman has noticed', waves: [2, 3, 3], mobs: [ // Elven Circuitry
    ['thaumaturgicconcilium:crimson_hound', 5, 8, 20],
    ['thaumaturge:pech', 2, 3, 6],
    ['witchery:ent', 1, 2, 3],
    ['deeperdarker:shattered', 2, 3, 6],
    ['undeadnights:elite_zombie', 1, 2, 3],
    ['witchery:horned_huntsman', 1, 1, 1, { last: true }]
  ] },
  '2B979F2C1FDBF24C': { n: 6, trophy: 'gravekeepers_key', level: 5, name: 'The Pit Opens', line: 'You took something out of the void. It left a hole', waves: [2, 3, 3], mobs: [ // Void-Laced Core
    ['the_deep_void:rotten_corpse', 5, 8, 22],
    ['the_deep_void:rotten_cult_member', 4, 5, 8],
    ['the_deep_void:bone_crawler', 2, 3, 6],
    ['the_deep_void:gravekeeper', 2, 2, 3],
    ['the_deep_void:hollowed', 2, 2, 3],
    ['the_deep_void:executioner', 1, 1, 1, { last: true }]
  ] },
  '090E1A110B1C5AD5': { n: 7, trophy: 'refused_exchange', level: 5, name: 'The Failed Exchanges', line: 'Everyone who tried this before you, and what it made of them', waves: [3, 3, 4], mobs: [ // The Philosopher's Stone
    ['thaumaturge:taint_crawler', 5, 8, 18],
    ['thaumaturgicconcilium:overanimated', 4, 5, 10],
    ['thaumaturgicconcilium:quicksilver_elemental', 2, 2, 4],
    ['thaumaturgicconcilium:dissolved', 2, 3, 4],
    ['thaumaturgicconcilium:paranoid_warrior', 0, 0, 2], // two hits kill, but shells ignore his armour
    ['thaumaturge:eldritch_golem', 1, 1, 1, { last: true }]
  ] },
  '11488E27C1FAAC27': { n: 8, trophy: 'skimming_ladle', level: 1, name: 'What Boiled Over', line: 'Something in the crucible did not dissolve', waves: [2, 3, 3], mobs: [ // The Crucible
    ['minecraft:zombie_villager', 4, 6, 13],
    ['thaumaturge:brainy_zombie', 2, 3, 6],
    ['minecraft:slime', 2, 3, 6, { nbt: '{Size:1}' }],
    ['thaumaturge:thaumic_slime', 2, 3, 5, { nbt: '{Size:2}' }],
    ['minecraft:witch', 1, 1, 2],
    ['thaumaturge:giant_brainy_zombie', 1, 1, 2, { last: true }]
  ] },
  '6EA312692806736D': { n: 9, trophy: 'fixed_point', level: 2, name: 'Instability', line: 'The matrix is stable. The world around it is not', waves: [2, 3, 3], mobs: [ // The Infusion Matrix
    ['thaumaturge:mind_spider', 5, 8, 20],
    ['thaumaturge:inhabited_zombie', 4, 5, 10],
    ['thaumaturge:wisp', 1, 2, 4],
    ['thaumaturgicconcilium:thaum_gib', 2, 3, 6],
    ['thaumaturge:eldritch_guardian', 1, 1, 2, { last: true }]
  ] },
  '52BF09D7F88224C3': { n: 10, trophy: 'ninth_part', level: 2, name: 'Nine by Nine', line: 'You laid out the grid. Something is filling it in', waves: [2, 3, 3], mobs: [ // Mechanical Crafters
    ['minecraft:husk', 9, 18, 36, { exact: true, nbt: ccHead('create:mechanical_crafter') }],
    ['undeadnights:elite_zombie', 2, 3, 5, { last: true, nbt: ccHead('create:mechanical_crafter') }]
  ] },
  '57108B4CD2F2E490': { n: 11, trophy: 'interchangeable_part', level: 2, name: 'Mass Production', line: 'Your line is not the only one running', waves: [3, 4, 5], mobs: [ // The Assembly Line
    ['undeadnights:horde_zombie', 7, 10, 22, { grow: true, nbt: ccHead('create:andesite_casing') }],
    ['thaumaturge:brainy_zombie', 1, 2, 5, { grow: true, nbt: ccHead('create:brass_casing') }],
    ['friendsandfoes:illusioner', 1, 1, 2, { last: true }]
  ] },
  '0D5C673247AC09D0': { n: 12, trophy: 'thralls_cup', level: 3, name: 'The Price', line: 'The altar has been fed. Now others are hungry', waves: [2, 3, 3], mobs: [ // The Blood Altar
    ['witchery:imp', 5, 7, 18],
    ['witchery:vampire', 5, 6, 11],
    ['neovitae:daemonium_cruoris', 2, 3, 5],
    ['neovitae:daemonium_voraxis', 2, 2, 4],
    ['undeadnights:elite_zombie', 1, 2, 3], // thralls
    ['neovitae:daemonium_corrodis', 1, 1, 2, { last: true }]
  ] },
  '4E4436F0EC50DC12': { n: 13, trophy: 'spare_heart', level: 3, name: 'Rejected Drafts', line: 'The forge remembers what you threw away', waves: [2, 3, 3], mobs: [ // Bio-Forge
    ['the_deep_void:small_flesh_cube', 6, 9, 22],
    ['the_deep_void:flesh_cube', 4, 5, 9],
    ['biomancy:primordial_hungry_flesh_blob', 2, 3, 5],
    ['the_deep_void:flesh_lamprey', 3, 4, 7],
    ['the_deep_void:gore_expectorator', 2, 3, 5],
    ['the_deep_void:amalgam', 1, 1, 1, { last: true }]
  ] },
  '7311EADC8C89B553': { n: 14, trophy: 'stolen_payroll', level: 2, name: 'The Great Train Robbery', line: 'Word of your train has spread', waves: [2, 3, 3], mobs: [ // Building a Train
    ['minecraft:pillager', 5, 7, 18, { nbt: '{HandItems:[{id:"minecraft:crossbow",count:1},{}]}' }],
    ['supplementaries:plunderer', 2, 3, 6],
    ['minecraft:vindicator', 1, 2, 4],
    ['minecraft:ravager', 1, 1, 2, { last: true }]
  ] },
  '19D40E27EB440236': { n: 15, trophy: 'way_back', level: 2, name: 'What You Dreamt', line: 'You woke up. They did not stay behind', waves: [2, 3, 3], mobs: [ // The Dream World
    ['witchery:insanity', 5, 7, 16], // harmless, gone in one hit
    ['witchery:poltergeist', 3, 4, 8],
    ['the_deep_void:scarecrow', 2, 3, 6],
    ['minecraft:vex', 1, 2, 4],
    ['the_deep_void:masked_hunter', 1, 1, 1, { last: true }]
  ] },
  '297A31F65F7B151C': { n: 16, trophy: 'heirless_pearl', level: 4, dry: true, name: 'The Empty Throne', line: 'The End has no ruler. Its subjects are on your side now', waves: [2, 3, 3], mobs: [ // The Ender Dragon
    ['minecraft:endermite', 6, 9, 24],
    ['minecraft:enderman', 6, 7, 10],
    ['minecraft:phantom', 2, 3, 6],
    ['minecraft:enderman', 1, 1, 2, { last: true, nbt: ccBigger(1.6, 120) }]
  ] },
  '375547BF5858C6A7': { n: 17, trophy: 'door_ajar', level: 4, name: 'The Door Left Open', line: 'You looked into the Outer Lands. They looked back', waves: [2, 3, 3], mobs: [ // The Outer Lands
    ['thaumaturge:eldritch_crab', 5, 8, 20],
    ['thaumaturge:inhabited_zombie', 4, 6, 11],
    ['thaumaturge:mind_spider', 3, 4, 8],
    ['thaumaturge:eldritch_guardian', 2, 3, 4],
    ['thaumaturge:eldritch_guardian', 1, 1, 1, { last: true, nbt: ccBigger(1.5, 160) }]
  ] }
}

let CC_STYLES = ['hand', 'sentries', 'guns']
// guns: any one of these sets of finished quests
let CC_GUN_QUESTS = [
  ['6A4A069F80D57410', '21FA380EAC531200'], // Casting a Cannon and Ammunition
  ['05B2FF3400F2833D'],                     // Autocannon
  ['6784329553E9F324'],                     // Machine Gun Rounds
  ['55A9CB3E320AC043']                      // Drop Mortars
]
// sentries: things that fight for you
let CC_SENTRY_QUESTS = [
  ['3B7814AEAABA13A5'], // chemical turret
  ['23C977A29A603478'], // The Sentry
  ['1AB59D34905CD0DD'], // spud sentry
  ['326E06D472083759'], // Guard seal
  ['2423F6494CE40AC1']  // Up, Up and Away (small cannon)
]
let CC_GEAR_QUESTS = [
  [5, ['0930DFEDFDD34DB6', '3467CEA7C9F08180', '63F482883F37BF0B']], // void, warden, dark matter
  [4, ['0CD9D2C0F23F6A58', '63DF4F5873C565C6', '15CE08CB8F75DDAA']], // terrasteel, gravitite, echo
  [3, ['0A55CBDD0CB7FF23']],                                         // zanite
  [2, ['380C4E16FD8FE46C', '757F4BB805F363AA']]                      // thaumium, manasteel
]
// Hardest melee hit a horde mob may land, by level. In that level's armour (iron, thaumium, diamond, terrasteel, void) it takes
// two or three of them to kill a full-health player. Needed because Thaumaturge's champion mobs can roll triple damage.
let CC_HIT_CAP = [0, 10, 13, 18, 20, 25]
let CC_QUIET_NIGHTS = 2  // nights off after a horde, before the next one that is waiting (one night off if three or more are waiting)
let CC_WAVE_GAP = 1800   // ticks between waves (90 s)
let CC_CROWD_LIMIT = 60  // a new wave waits while more than this many horde mobs are still up
let CC_GROUP_RANGE = 96  // players this close share one horde, 60% bigger for each extra player
let CC_GUN_FODDER_HEALTH = -0.4 // health change for the crowd when the players have guns

// the mob that carries the trophy
function ccLeaderKind(info) {
  let kind = null
  info.mobs.forEach(m => { if (!kind && m[4] && m[4].last && m[0] != 'undeadnights:demolition_zombie') kind = m })
  return kind
}

function ccLeaderNbt(info, nbt) {
  let mark = '{Tags:["cc_leader_' + info.n + '"],PersistenceRequired:1b'
  return !nbt || nbt == '{}' ? mark + '}' : mark + ',' + nbt.substring(1)
}

function ccHordeByNumber(n) {
  for (let k in CC_HORDES) if (CC_HORDES[k].n == n) return CC_HORDES[k]
  return null
}

function ccFighters(server) {
  let out = []
  server.players.forEach(p => {
    if (String(p.level.dimension) == 'minecraft:overworld' && !p.isSpectator() && !p.isCreative() && p.isAlive()) out.push(p)
  })
  return out
}

function ccGroups(players) {
  let groups = []
  players.forEach(p => {
    let home = null
    groups.forEach(g => { if (!home && g.some(q => Math.hypot(q.x - p.x, q.z - p.z) <= CC_GROUP_RANGE)) home = g })
    if (home) home.push(p); else groups.push([p])
  })
  return groups
}

function ccDone(player, sets) {
  let data = FTBQuests.getServerDataFromPlayer(player)
  return sets.some(set => set.every(id => data.isCompleted(id)))
}

function ccStyle(players) {
  if (players.some(p => ccDone(p, CC_GUN_QUESTS))) return 2
  if (players.some(p => ccDone(p, CC_SENTRY_QUESTS))) return 1
  return 0
}

// 1 iron, 2 thaumium or manasteel, 3 diamond or zanite, 4 terrasteel, 5 void or better.
// The better of what they are wearing and what they have made, so jetpack and goggle wearers still count.
function ccGear(player) {
  let made = 1
  CC_GEAR_QUESTS.forEach(row => { if (row[0] > made && row[1].some(id => ccDone(player, [[id]]))) made = row[0] })
  let worn = player.getAttributeValue($CCAttributes.ARMOR) + player.getAttributeValue($CCAttributes.ARMOR_TOUGHNESS)
  let wears = worn >= 36 ? 5 : worn >= 30 ? 4 : worn >= 24 ? 3 : worn >= 17 ? 2 : 1
  return Math.max(made, wears)
}

function ccLevel(info, players) {
  let gear = 0
  players.forEach(p => { gear += ccGear(p) })
  gear = Math.round(gear / players.length)
  return Math.max(1, Math.min(5, Math.max(info.level - 1, Math.min(info.level + 2, gear))))
}

// solid, dry ground on the surface about 70 blocks out, closer if there is none (islands)
// or if the game only moves what is nearer than that (short view or simulation distance)
function ccGround(level, player, angle) {
  let list = level.server.playerList
  let far = Math.max(24, Math.min(72, Math.min(list.viewDistance, list.simulationDistance) * 16 - 12))
  for (let i = 0; i < 40; i++) {
    let a = angle + (Math.random() - 0.5) * (0.4 + i * 0.15)
    let d = Math.max(12, far - i)
    let x = Math.floor(player.x + Math.cos(a) * d), z = Math.floor(player.z + Math.sin(a) * d)
    let y = level.getHeight($CCHeight.MOTION_BLOCKING_NO_LEAVES, x, z)
    if (y <= level.minBuildHeight + 1) continue
    if ($CCFinder.checkSpawnLocation(level, x, y - 1, z)) return new $CCBlockPos(x, y, z)
  }
  return null
}

// The command answers in the chat of whoever runs it, so a marker that is never placed in the world runs it.
function ccDifficulty(server, hordeLevel) {
  let source = server.createCommandSourceStack().withEntity(server.overworld().createEntity('minecraft:marker')).withSuppressedOutput()
  server.getCommands().performPrefixedCommand(source, 'undeadnights difficulty set ' + hordeLevel)
}

function ccCapHit(mob, hordeLevel) {
  let hit = mob.getAttribute($CCAttributes.ATTACK_DAMAGE)
  if (hit && hit.getValue() > CC_HIT_CAP[hordeLevel]) hit.addPermanentModifier(new $CCModifier('kubejs:cc_horde_hit_cap', CC_HIT_CAP[hordeLevel] / hit.getValue() - 1, 'add_multiplied_total'))
}

// one wave for one group of players; false if there was nowhere to put it
function ccSpawnWave(server, info, style, hordeLevel, wave, last, group) {
  let level = server.overworld()
  let size = 1 + 0.6 * (group.length - 1)
  // crowds come from several sides, so one shell cannot end the wave
  let sides = style == 2 ? 3 : style == 1 ? 2 : 1
  let angle = Math.random() * Math.PI * 2
  let spots = []
  for (let i = 0; i < sides; i++) {
    let spot = ccGround(level, group[i % group.length], angle + i * Math.PI * 2 / sides)
    if (spot) spots.push(spot)
  }
  if (spots.length == 0) return false
  ccDifficulty(server, hordeLevel)
  let random = new $CCRandom()
  let turn = 0
  let fodder = info.mobs[0][0]
  let leader = ccLeaderKind(info)
  info.mobs.forEach(m => {
    let opt = m[4] || {}
    if (opt.last && !last) return
    let count = m[1 + style]
    let spread = opt.exact ? 1 : 0.85 + Math.random() * 0.3
    if (opt.grow) spread *= 0.6 + 0.3 * wave
    if (count > 0 && !opt.last) count = Math.max(1, Math.round(count * size * spread))
    for (let i = 0; i < count; i++) {
      $CCSpawn.spawnHordeMob(level, random, spots[turn % spots.length], group[turn % group.length],
        new $CCMob(m[0], 100, 1, 1, 128.0, m[0] == 'undeadnights:demolition_zombie' ? 'tnt:3' : 'none', m == leader ? ccLeaderNbt(info, opt.nbt) : opt.nbt || ''))
      turn++
    }
  })
  // Undead Nights raises maximum health but leaves modded mobs at the old one, so top them up
  let mine = $CCUndead.serverState.spawnedHordeMobs
  level.getEntities().forEach(mob => {
    if (!mob.isLiving() || mob.tags.contains('cc_horde') || !mine.contains(mob.uuid)) return
    mob.addTag('cc_horde')
    if (style == 2 && String(mob.type) == fodder) mob.getAttribute($CCAttributes.MAX_HEALTH).setBaseValue(mob.getAttributeBaseValue($CCAttributes.MAX_HEALTH) * (1 + CC_GUN_FODDER_HEALTH))
    mob.health = mob.maxHealth
    ccCapHit(mob, hordeLevel)
  })
  group.forEach(p => server.runCommandSilent('execute at ' + p.username + ' run playsound undeadnights:horde_scream hostile ' + p.username + ' ~ ~ ~ 2 1'))
  return true
}

function ccStanding(server) {
  let n = 0
  server.overworld().getEntities().forEach(mob => { if (mob.isLiving() && mob.isAlive() && mob.tags.contains('cc_horde')) n++ })
  return n
}

function ccQueue(data) {
  return String(data.getString('cc_horde_queue')).split(',').filter(x => x.length > 0).map(x => parseInt(x))
}

// is the next horde allowed tonight, or is this one of the quiet nights?
function ccDue(server, data) {
  let last = data.getInt('cc_horde_night'), today = Math.floor(server.overworld().dayTime() / 24000) + 1
  return last == 0 || today < last || today - last > (ccQueue(data).length > 2 ? 1 : CC_QUIET_NIGHTS)
}

// worlds from before this script kept one number for the furthest horde; those hordes stay done
function ccMigrate(data) {
  if (!data.getBoolean('cc_horde_v2')) ccMigrateSteps(data)
  if (data.getBoolean('cc_horde_v3')) return
  // hordes that came before there were trophies count as beaten
  data.putBoolean('cc_horde_v3', true)
  let waiting = ccQueue(data)
  for (let i = 1; i <= 17; i++) if (data.getBoolean('cc_horde_done_' + i) && waiting.indexOf(i) < 0 && data.getInt('cc_horde_now') != i) data.putBoolean('cc_horde_beaten_' + i, true)
}

function ccMigrateSteps(data) {
  data.putBoolean('cc_horde_v2', true)
  let step = data.getInt('cc_horde_step'), pending = data.getInt('cc_horde_pending')
  for (let i = 1; i <= step; i++) data.putBoolean('cc_horde_done_' + i, true)
  if (pending > 0) data.putString('cc_horde_queue', String(pending))
  data.putInt('cc_horde_pending', 0)
}

// Hands out every trophy that is owed: to each player who fought that horde or has finished its quest, once each.
// Next to the fallen leader it lies on the ground, where only its owner can pick it up. Everyone else gets it straight away.
function ccTrophies(server, leader) {
  let data = server.persistentData
  for (let quest in CC_HORDES) {
    let info = CC_HORDES[quest]
    if (!data.getBoolean('cc_horde_beaten_' + info.n)) continue
    let fought = String(data.getString('cc_horde_fought_' + info.n))
    server.players.forEach(p => {
      let given = 'cc_trophy_' + info.n + '_' + p.uuid
      if (data.getBoolean(given) || (fought.indexOf(String(p.uuid)) < 0 && !ccDone(p, [[quest]]))) return
      data.putBoolean(given, true)
      let stack = Item.of('kubejs:trophy_' + info.trophy)
      if (leader && leader.tags.contains('cc_leader_' + info.n) && p.isAlive() && p.level == leader.level && Math.hypot(p.x - leader.x, p.z - leader.z) < 128) {
        let drop = leader.level.createEntity('minecraft:item')
        drop.setItem(stack)
        drop.setPos(leader.x, leader.y + 0.5, leader.z)
        drop.setTarget(p.uuid)
        drop.setUnlimitedLifetime()
        drop.setInvulnerable(true)
        drop.setGlowing(true)
        drop.spawn()
      } else {
        p.give(stack)
      }
    })
  }
}

EntityEvents.death(event => {
  let mob = event.entity
  if (mob.isPlayer() || !mob.tags.contains('cc_horde')) return
  let server = mob.server, data = server.persistentData
  for (let i = 1; i <= 17; i++) {
    if (!mob.tags.contains('cc_leader_' + i) || data.getBoolean('cc_horde_beaten_' + i)) continue
    data.putBoolean('cc_horde_beaten_' + i, true)
    server.runCommandSilent('tellraw @a {"text":"' + ccHordeByNumber(i).name + ' is broken.","color":"gold"}')
    ccTrophies(server, mob)
  }
})

// the horde bell: calls the easiest horde whose quest is finished, whose trophy nobody has, and which is not already waiting
function ccUnbeaten(server, data) {
  let queue = ccQueue(data), found = null
  for (let quest in CC_HORDES) {
    let info = CC_HORDES[quest]
    if (data.getBoolean('cc_horde_beaten_' + info.n) || queue.indexOf(info.n) >= 0) continue
    if (found && (found.level < info.level || (found.level == info.level && found.n < info.n))) continue
    if (server.players.some(p => ccDone(p, [[quest]]))) found = info
  }
  return found
}

ItemEvents.rightClicked('kubejs:horde_bell', event => {
  let player = event.player, server = event.server, data = server.persistentData
  if (player.getCooldowns().isOnCooldown(event.item.item)) return
  player.getCooldowns().addCooldown(event.item.item, 60)
  server.runCommandSilent('execute at ' + player.username + ' run playsound minecraft:block.bell.use player @a ~ ~ ~ 2 0.6')
  player.swing(event.hand, true)
  ccMigrate(data)
  let t = server.overworld().dayTime() % 24000
  if (data.getInt('cc_horde_now') > 0 || ccRaidActive(data)) { player.setStatusMessage(Text.red('A horde is already on its way.')); return }
  if (String(player.level.dimension) != 'minecraft:overworld' || t < 12000 || t > 21000) { player.setStatusMessage(Text.red('Nothing answers.')); return }
  let info = ccUnbeaten(server, data)
  if (!info) { // every horde they could call is beaten: call a raid, once all seventeen have come
    if (!ccRaidCall(server, data)) player.setStatusMessage(Text.red('There is no one left to call.'))
    return
  }
  data.putBoolean('cc_horde_done_' + info.n, true)
  data.putInt('cc_horde_night', Math.floor(server.overworld().dayTime() / 24000) + 1)
  ccStart(data, info.n, 0, 0)
  data.putInt('cc_horde_wait', 200)
  server.runCommandSilent('tellraw @a [{"text":"' + info.line + '. ","color":"dark_red","bold":true},{"text":"' + info.name + ' has heard the bell.","color":"red"}]')
})

FTBQuestsEvents.completed(event => {
  let info = CC_HORDES[String(event.object.codeString)]
  if (!info) return
  let server = event.server
  let data = server.persistentData
  ccMigrate(data)
  if (data.getBoolean('cc_horde_done_' + info.n)) return
  data.putBoolean('cc_horde_done_' + info.n, true)
  let queue = ccQueue(data)
  queue.push(info.n)
  data.putString('cc_horde_queue', queue.join(','))
  data.putInt('cc_horde_wait', 400)
  let when = queue.length > 1 || !ccDue(server, data) || data.getInt('cc_horde_now') > 0 ? ' will come on a later night.' : ' will come at sundown.'
  server.runCommandSilent('tellraw @a [{"text":"' + info.line + '. ","color":"dark_red","bold":true},{"text":"' + info.name + when + ' You cannot sleep it away.","color":"red"}]')
  server.runCommandSilent('playsound minecraft:ambient.cave master @a ~ ~ ~ 1 0.6')
})

// starts the wave that is due; the state lives in the world, so a restart in the middle of a horde picks it up again
function ccRunWave(server, data) {
  let info = ccHordeByNumber(data.getInt('cc_horde_now'))
  if (!info) { data.putInt('cc_horde_now', 0); return }
  let wait = data.getInt('cc_horde_wait')
  if (wait > 0) { data.putInt('cc_horde_wait', wait - 100); return }
  let fighters = ccFighters(server)
  if (fighters.length == 0 || ccStanding(server) > CC_CROWD_LIMIT) return
  let wave = data.getInt('cc_horde_wave')
  let plans = ccGroups(fighters).map(group => {
    let style = data.getInt('cc_horde_style') - 1, level = data.getInt('cc_horde_level')
    return { group: group, style: style < 0 ? ccStyle(group) : style, level: level < 1 ? ccLevel(info, group) : level }
  })
  let more = plans.some(p => wave < info.waves[p.style])
  let fought = String(data.getString('cc_horde_fought_' + info.n))
  fighters.forEach(p => { if (fought.indexOf(String(p.uuid)) < 0) fought += p.uuid + ',' })
  data.putString('cc_horde_fought_' + info.n, fought)
  // move on before spawning, so an error can never repeat the same wave for ever
  data.putInt('cc_horde_now', more ? info.n : 0)
  data.putInt('cc_horde_wave', wave + 1)
  data.putInt('cc_horde_wait', more ? CC_WAVE_GAP : 0)
  let spawned = false
  plans.forEach(p => {
    let waves = info.waves[p.style]
    if (wave > waves || !ccSpawnWave(server, info, p.style, p.level, wave, wave == waves, p.group)) return
    spawned = true
    console.info('Horde ' + info.name + ': wave ' + wave + ' of ' + waves + ', ' + CC_STYLES[p.style] + ', level ' + p.level + ', ' + p.group.length + ' player(s)')
  })
  if (!spawned) { // nowhere to put it yet: try again in five seconds
    data.putInt('cc_horde_now', info.n)
    data.putInt('cc_horde_wave', wave)
    data.putInt('cc_horde_wait', 0)
    return
  }
  if (info.dry) server.runCommandSilent('weather clear')
  if (wave == 1) {
    server.runCommandSilent('title @a title {"text":"' + info.name + '","color":"dark_red"}')
  } else {
    server.runCommandSilent('tellraw @a {"text":"' + (more ? 'Another wave is coming.' : 'The last wave is coming.') + '","color":"red"}')
  }
}

function ccStart(data, n, style, level) {
  data.putInt('cc_horde_now', n)
  data.putInt('cc_horde_wave', 1)
  data.putInt('cc_horde_wait', 0)
  data.putInt('cc_horde_style', style) // 0 = look at the players
  data.putInt('cc_horde_level', level) // 0 = look at the players
}

ServerEvents.tick(event => {
  let server = event.server
  if (server.tickCount % 100 != 0) return
  let data = server.persistentData
  ccMigrate(data)
  ccTrophies(server, null)
  if (data.getInt('cc_horde_now') > 0) { ccRunWave(server, data); return }
  if (ccRaidActive(data)) return
  let queue = ccQueue(data)
  if (queue.length == 0) return
  let wait = data.getInt('cc_horde_wait')
  if (wait > 0) { data.putInt('cc_horde_wait', wait - 100); return } // a short warning before they come
  let time = server.overworld().dayTime()
  let day = Math.floor(time / 24000), t = time % 24000
  if (t < 12000 || t > 21000) return
  if (!ccDue(server, data)) return
  if (ccFighters(server).length == 0) return // nobody in the overworld yet: keep waiting
  data.putInt('cc_horde_night', day + 1)
  ccStart(data, queue.shift(), 0, 0)
  data.putString('cc_horde_queue', queue.join(','))
  ccRunWave(server, data)
})

// no sleeping through a horde that is on its way
BlockEvents.rightClicked(event => {
  let data = event.server.persistentData
  if (!ccRaidTonight(event.server, data) && data.getInt('cc_horde_now') <= 0 && (ccQueue(data).length == 0 || !ccDue(event.server, data))) return
  if (!event.block.hasTag('minecraft:beds')) return
  event.player.setStatusMessage(Text.red('A horde is coming. You cannot sleep.'))
  event.cancel()
})

ServerEvents.commandRegistry(event => {
  const { commands: Commands, arguments: Arguments } = event
  let run = (c, style, level) => {
    let n = Arguments.INTEGER.getResult(c, 'finale')
    if (!ccHordeByNumber(n)) return 0
    ccStart(c.source.server.persistentData, n, style, level)
    return 1
  }
  let finale = Commands.argument('finale', Arguments.INTEGER.create(event)).executes(c => run(c, 0, 0))
  CC_STYLES.forEach((name, i) => finale.then(Commands.literal(name).then(Commands.argument('level', Arguments.INTEGER.create(event)).executes(c =>
    run(c, i + 1, Math.max(1, Math.min(5, Arguments.INTEGER.getResult(c, 'level'))))))))
  event.register(Commands.literal('cc_horde').requires(s => s.hasPermission(2)).then(finale))
})
