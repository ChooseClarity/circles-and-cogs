// Circles & Cogs: every finale quest wakes its own horde, themed after what the finale is about.
// The horde arrives at the next sundown (or soon, if it is already dark). Finales can be finished in any order:
// each horde comes once per world, and if several are waiting, one comes per night.
//
// Two things about the players shape it:
//   Defence: guns bring crowds of weak mobs, sentries bring a middle number, hand fighting brings few.
//   Gear:    the finale sets the expected level (1 to 5), and the players' gear moves it one down or up to two up.
// The level is an Undead Nights difficulty level (config/undeadnights_difficulty_config.json): health, damage, armour, block breaking.
// Undead Nights' own horde nights and its horde list are not used.
// Hand-written, not generated. Test with: /cc_horde <finale 1-7> <hand|sentries|guns> <level 1-5>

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
// options: last = only in the last wave, nbt = extra data. The first mob in each list is the fodder.
// Every mob here was tried on a server: it walks to a player 45 blocks away and fights. Left out because they do not, or
// because they burn or break bases: cultist clerics, crimson alchemists and rangers, blazes, brass drones, aether sentries,
// spectres, banshees, witch hunters, vengeful golems, the brass colossus (150 damage a shot),
// the Crimson Praetor (a blast that does 50 through warden armour).
let CC_HORDES = {
  '7B13204011EF26DF': { n: 1, level: 1, name: 'The Ashen March', line: 'You carried their fire out of the Nether. They are coming for it', waves: [3, 3, 3], mobs: [ // Blaze Rods
    ['undeadnights:horde_zombie', 6, 7, 12],
    ['regions_unexplored:ashen', 2, 3, 8],
    ['minecraft:zombified_piglin', 1, 2, 3],
    ['minecraft:wither_skeleton', 1, 1, 2, { last: true }]
  ] },
  '503A71163D7B23D3': { n: 2, level: 2, name: 'The Night Shift', line: 'Dead engineers and dead thaumaturges, working together at last', waves: [2, 3, 3], mobs: [ // The Arcane Cog
    ['undeadnights:horde_zombie', 6, 8, 18, { nbt: CC_ENGINEER }],
    ['thaumaturge:brainy_zombie', 2, 3, 6],
    ['undeadnights:elite_zombie', 1, 1, 2],
    ['thaumaturgicconcilium:mad_thaumaturge', 1, 1, 2, { last: true }],
    ['undeadnights:demolition_zombie', 1, 1, 1, { last: true }]
  ] },
  '16C21FAD171ABEB1': { n: 3, level: 2, name: 'What Fell Through', line: 'The door opens both ways', waves: [2, 3, 3], mobs: [ // The Sky Door
    ['undeadnights:horde_zombie', 3, 5, 12],
    ['thaumaturge:brainy_zombie', 3, 4, 8],
    ['aether:blue_swet', 2, 3, 6],
    ['aether:cockatrice', 2, 2, 3],
    ['minecraft:phantom', 1, 2, 3],
    ['aether:valkyrie', 1, 1, 2, { last: true }]
  ] },
  '5771878C469DC9A3': { n: 4, level: 3, name: 'The Crimson Procession', line: 'The cult has seen the frame, and wants it', waves: [2, 3, 3], mobs: [ // Skyforged Frame
    ['thaumaturgicconcilium:crimson_shade', 4, 6, 15],
    ['undeadnights:horde_zombie', 3, 4, 10],
    ['thaumaturge:cultist_knight', 3, 4, 7],
    ['thaumaturge:cultist_ranger', 1, 2, 3],
    ['minecraft:phantom', 1, 2, 3],
    ['thaumaturgicconcilium:crimson_paladin', 1, 1, 2, { last: true }]
  ] },
  '5A440961B9CBA561': { n: 5, level: 4, name: 'The Wild Hunt', line: 'The elves gave you something. The Huntsman has noticed', waves: [2, 3, 3], mobs: [ // Elven Circuitry
    ['thaumaturgicconcilium:crimson_hound', 5, 8, 20],
    ['thaumaturge:pech', 2, 3, 6],
    ['witchery:ent', 1, 2, 3],
    ['deeperdarker:shattered', 2, 3, 6],
    ['undeadnights:elite_zombie', 1, 2, 3],
    ['witchery:horned_huntsman', 1, 1, 1, { last: true }]
  ] },
  '2B979F2C1FDBF24C': { n: 6, level: 5, name: 'The Pit Opens', line: 'You took something out of the void. It left a hole', waves: [2, 3, 3], mobs: [ // Void-Laced Core
    ['the_deep_void:rotten_corpse', 5, 8, 22],
    ['the_deep_void:rotten_cult_member', 4, 5, 8],
    ['the_deep_void:bone_crawler', 2, 3, 6],
    ['the_deep_void:gravekeeper', 2, 2, 3],
    ['the_deep_void:hollowed', 2, 2, 3],
    ['the_deep_void:executioner', 1, 1, 1, { last: true }]
  ] },
  '090E1A110B1C5AD5': { n: 7, level: 5, name: 'The Failed Exchanges', line: 'Everyone who tried this before you, and what it made of them', waves: [3, 3, 4], mobs: [ // The Philosopher's Stone
    ['thaumaturge:taint_crawler', 5, 8, 18],
    ['thaumaturgicconcilium:overanimated', 4, 5, 10],
    ['thaumaturgicconcilium:quicksilver_elemental', 2, 2, 4],
    ['thaumaturgicconcilium:dissolved', 2, 3, 4],
    ['thaumaturgicconcilium:paranoid_warrior', 0, 0, 2], // two hits kill, but shells ignore his armour
    ['thaumaturge:eldritch_golem', 1, 1, 1, { last: true }]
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
let CC_WAVE_GAP = 1800   // ticks between waves (90 s)
let CC_CROWD_LIMIT = 60  // a new wave waits while more than this many horde mobs are still up
let CC_GROUP_RANGE = 96  // players this close share one horde, 60% bigger for each extra player
let CC_GUN_FODDER_HEALTH = -0.4 // health change for the crowd when the players have guns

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
function ccGround(level, player, angle) {
  for (let i = 0; i < 40; i++) {
    let a = angle + (Math.random() - 0.5) * (0.4 + i * 0.15)
    let d = 72 - i
    let x = Math.floor(player.x + Math.cos(a) * d), z = Math.floor(player.z + Math.sin(a) * d)
    let y = level.getHeight($CCHeight.MOTION_BLOCKING_NO_LEAVES, x, z)
    if (y <= level.minBuildHeight + 1) continue
    if ($CCFinder.checkSpawnLocation(level, x, y - 1, z)) return new $CCBlockPos(x, y, z)
  }
  return null
}

// one wave for one group of players; false if there was nowhere to put it
function ccSpawnWave(server, info, style, hordeLevel, last, group) {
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
  server.runCommandSilent('execute as ' + group[0].username + ' run undeadnights difficulty set ' + hordeLevel)
  let random = new $CCRandom()
  let turn = 0
  let fodder = info.mobs[0][0]
  info.mobs.forEach(m => {
    let opt = m[4] || {}
    if (opt.last && !last) return
    let count = m[1 + style]
    if (count > 0 && !opt.last) count = Math.max(1, Math.round(count * size * (0.85 + Math.random() * 0.3)))
    for (let i = 0; i < count; i++) {
      $CCSpawn.spawnHordeMob(level, random, spots[turn % spots.length], group[turn % group.length],
        new $CCMob(m[0], 100, 1, 1, 128.0, m[0] == 'undeadnights:demolition_zombie' ? 'tnt:3' : 'none', opt.nbt || ''))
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
    let hit = mob.getAttribute($CCAttributes.ATTACK_DAMAGE)
    if (hit && hit.getValue() > CC_HIT_CAP[hordeLevel]) hit.addPermanentModifier(new $CCModifier('kubejs:cc_horde_hit_cap', CC_HIT_CAP[hordeLevel] / hit.getValue() - 1, 'add_multiplied_total'))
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

// worlds from before 0.3.15 kept one number for the furthest horde; those hordes stay done
function ccMigrate(data) {
  if (data.getBoolean('cc_horde_v2')) return
  data.putBoolean('cc_horde_v2', true)
  let step = data.getInt('cc_horde_step'), pending = data.getInt('cc_horde_pending')
  for (let i = 1; i <= step; i++) data.putBoolean('cc_horde_done_' + i, true)
  if (pending > 0) data.putString('cc_horde_queue', String(pending))
  data.putInt('cc_horde_pending', 0)
}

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
  let when = queue.length > 1 || data.getInt('cc_horde_now') > 0 ? ' will come on a later night.' : ' will come at sundown.'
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
  // move on before spawning, so an error can never repeat the same wave for ever
  data.putInt('cc_horde_now', more ? info.n : 0)
  data.putInt('cc_horde_wave', wave + 1)
  data.putInt('cc_horde_wait', more ? CC_WAVE_GAP : 0)
  let spawned = false
  plans.forEach(p => {
    let waves = info.waves[p.style]
    if (wave > waves || !ccSpawnWave(server, info, p.style, p.level, wave == waves, p.group)) return
    spawned = true
    console.info('Horde ' + info.name + ': wave ' + wave + ' of ' + waves + ', ' + CC_STYLES[p.style] + ', level ' + p.level + ', ' + p.group.length + ' player(s)')
  })
  if (!spawned) { // nowhere to put it yet: try again in five seconds
    data.putInt('cc_horde_now', info.n)
    data.putInt('cc_horde_wave', wave)
    data.putInt('cc_horde_wait', 0)
    return
  }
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
  if (data.getInt('cc_horde_now') > 0) { ccRunWave(server, data); return }
  let queue = ccQueue(data)
  if (queue.length == 0) return
  let wait = data.getInt('cc_horde_wait')
  if (wait > 0) { data.putInt('cc_horde_wait', wait - 100); return } // a short warning before they come
  let time = server.overworld().dayTime()
  let day = Math.floor(time / 24000), t = time % 24000
  if (t < 12000 || t > 21000) return
  if (data.getInt('cc_horde_night') == day + 1) return // one horde a night
  if (ccFighters(server).length == 0) return // nobody in the overworld yet: keep waiting
  data.putInt('cc_horde_night', day + 1)
  ccStart(data, queue.shift(), 0, 0)
  data.putString('cc_horde_queue', queue.join(','))
  ccRunWave(server, data)
})

// no sleeping through a horde that is on its way
BlockEvents.rightClicked(event => {
  let data = event.server.persistentData
  if (ccQueue(data).length == 0 && data.getInt('cc_horde_now') <= 0) return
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
