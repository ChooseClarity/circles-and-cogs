// Circles & Cogs: raids. Once all seventeen milestone hordes have come (hordes_by_finale.js), raids on the base keep coming, for ever.
//
// Every raid is put together at random:
//   armies  one or two of the milestone hordes, mixed
//   leader  a named one, with a trait of their own
//   plan    how they attack: storm, ring, siege, rite, duel or drop
//   twists  one to three rules that change the fight
//   banner  drawn from all of that; some raiders carry it, and the winners keep one
//
// The rank starts at 1. Beating the leader raises it by one, letting them get away lowers it by one. There is no highest rank.
// A leader who gets away holds a grudge: they come back to lead a later raid, with one more trait.
//
// Raids are not milestone hordes: they never give trophies, and they wait while a milestone horde is due.
// State: persistentData cc_raid (the raid that is planned or under way), cc_raid_rank, cc_raid_next (day), cc_raid_grudges, cc_raid_won.
// The camp that can be visited the day before is in raid_camp.js.
// Hand-written, not generated. Test with: /cc_raid start <plan|any> <rank> [twist,twist], /cc_raid end, /cc_raid show

let $CCExplode = Java.loadClass('net.minecraft.world.level.Level$ExplosionInteraction')
let $CCFx = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
let $CCSlot = Java.loadClass('net.minecraft.world.entity.EquipmentSlot')

let CC_RAID_REST = [3, 6]        // days between raids, shortest and longest
let CC_RAID_LIMIT = 14400        // ticks until the raiders give up (12 minutes)
let CC_RAID_WAVE_CAP = 45        // most raiders in one wave
let CC_RAID_STANDING_CAP = 80    // no wave goes past this many standing raiders
let CC_RAID_GRUDGE_CHANCE = 0.4  // chance that somebody with a grudge leads
let CC_RAID_BASE_RANGE = 96      // a bed this close to the players is the base under attack; otherwise it is where they stand

// by horde number: banner colour, titles for its leaders, supplies [item, amount], and lead: the leader's kind when it is not the milestone horde's.
// (The executioner can only be hurt after a sprinting hit stuns it, so no gun or turret would ever stop it.)
// Raids only start after every milestone horde has
// come, so the supplies are things the players can already make. Supplies only: nothing that saves travel, carrying or building.
let CC_ARMIES = {
  1: { dye: 'orange', titles: ['Cinder-Eater', 'the Unquenched', 'of the Ninth Furnace'], haul: [['minecraft:blaze_rod', 6], ['minecraft:magma_cream', 8], ['minecraft:gold_ingot', 8], ['minecraft:coal', 24], ['thaumaturge:alumentum', 8]] },
  2: { dye: 'brown', titles: ['the Overtime', 'Third Shift', 'Who Never Clocked Out'], haul: [['create:andesite_alloy', 16], ['create:brass_ingot', 6], ['minecraft:redstone', 16], ['thaumaturge:quicksilver', 6], ['thaumaturge:salis_mundus', 4]] },
  3: { dye: 'light_blue', titles: ['the Long Fall', 'Cloudbreaker', 'of the Wrong Side'], haul: [['aether:ambrosium_shard', 16], ['aether:golden_amber', 12], ['aether:swet_ball', 8], ['minecraft:feather', 16], ['minecraft:phantom_membrane', 4]] },
  4: { dye: 'red', titles: ['the Devout', 'Twice-Anointed', 'of the Red Hem'], haul: [['thaumaturgicconcilium:crimson_cloth', 4], ['thaumaturgicconcilium:crimson_plate', 3], ['thaumaturge:ingot_thaumium', 6], ['thaumaturge:amber', 8]] },
  5: { dye: 'green', titles: ['Houndmaster', 'the Antlered', 'Who Smelled You First'], haul: [['witchery:ent_twig', 3], ['witchery:tongue_of_dog', 4], ['botania:elementium_ingot', 4], ['minecraft:emerald', 8], ['deeperdarker:sculk_bone', 6]] },
  6: { dye: 'black', lead: 'the_deep_void:gravekeeper', titles: ['the Undug', 'Gravewarm', 'of No Bottom'], haul: [['the_deep_void:bone_marrow', 8], ['the_deep_void:bone_crawler_chitin', 4], ['thaumaturge:ingot_void', 3], ['minecraft:bone', 32]] },
  7: { dye: 'purple', titles: ['the Miscounted', 'Half-Transmuted', 'Formerly Gold'], haul: [['thaumaturge:tainted_goo', 6], ['thaumaturge:crystal_vitium', 6], ['thaumaturge:quicksilver', 12], ['minecraft:diamond', 4]] },
  8: { dye: 'lime', titles: ['the Undissolved', 'Potbottom', 'Skimmed Off'], haul: [['minecraft:slime_ball', 12], ['minecraft:glowstone_dust', 16], ['thaumaturge:alumentum', 8], ['thaumaturge:salis_mundus', 4]] },
  9: { dye: 'magenta', titles: ['the Off-Center', 'Pedestal Thirteen', 'of the Bad Symmetry'], haul: [['thaumaturge:crystal_aer', 6], ['thaumaturge:crystal_ignis', 6], ['thaumaturge:crystal_terra', 6], ['thaumaturge:crystal_aqua', 6], ['thaumaturge:crystal_ordo', 6], ['thaumaturge:crystal_perditio', 6]] },
  10: { dye: 'gray', titles: ['the Square', 'Row Three', 'Eighty-First'], haul: [['minecraft:iron_ingot', 27], ['minecraft:copper_ingot', 27], ['create:andesite_alloy', 18], ['create:cogwheel', 9]] },
  11: { dye: 'yellow', titles: ['Unit Forty', 'the Recalled', 'Second Quality'], haul: [['minecraft:iron_ingot', 24], ['create:brass_ingot', 8], ['create:electron_tube', 3], ['create:precision_mechanism', 1]] },
  12: { dye: 'red', titles: ['the Thirsty', 'of the Open Vein', 'Paid in Full'], haul: [['neovitae:raw_demonite', 6], ['neovitae:sulfur', 6], ['neovitae:weak_blood_shard', 1], ['witchery:bottle_of_blood', 4]] },
  13: { dye: 'pink', titles: ['Draft Nineteen', 'the Unfinished', 'All Elbows'], haul: [['biomancy:flesh_bits', 24], ['biomancy:elastic_fibers', 8], ['biomancy:tough_fibers', 8], ['biomancy:nutrients', 16], ['biomancy:living_flesh', 2]] },
  14: { dye: 'light_gray', titles: ['the Unpaid', 'Fare Dodger', 'of the Late Train'], haul: [['minecraft:emerald', 10], ['minecraft:gunpowder', 16], ['minecraft:arrow', 32], ['minecraft:rail', 32]] },
  15: { dye: 'cyan', titles: ['the Half-Remembered', 'Who Was Behind the Door', 'Before Waking'], haul: [['witchery:disturbed_cotton', 3], ['witchery:wispy_cotton', 6], ['witchery:spectral_dust', 4], ['witchery:mellifluous_hunger', 2]] },
  16: { dye: 'white', titles: ['the Pretender', 'Heir to Nothing', 'Do Not Look'], haul: [['minecraft:ender_pearl', 8], ['minecraft:chorus_fruit', 12], ['minecraft:end_stone', 32], ['minecraft:phantom_membrane', 4]] },
  17: { dye: 'blue', titles: ['the Doorman', 'From Next to Here', 'of Many Angles'], haul: [['thaumaturge:nugget_void', 9], ['thaumaturge:curio_eldritch', 1], ['thaumaturge:salis_mundus', 8], ['thaumaturge:crystal_perditio', 8]] }
}

let CC_RAID_NAMES = ['Vorrik', 'Ossa', 'Grett', 'Malkin', 'Thessaly', 'Bram', 'Ydra', 'Corvane', 'Pell', 'Hask', 'Ondine', 'Quill', 'Marrow', 'Ferrin', 'Isolde', 'Tock',
  'Wretch', 'Halloran', 'Sable', 'Nib', 'Orsolya', 'Dredge', 'Wick', 'Casimir', 'Lull', 'Hobnail', 'Esker', 'Rusk', 'Vesper', 'Jorund', 'Mildew', 'Aubrey', 'Skein', 'Old Tam',
  'Brine', 'Edda', 'Pock', 'Garnet', 'Sprocket', 'Umber', 'Yarrow', 'Klaxon', 'Dolores', 'Sixpence', 'Hemlock', 'Barnaby', 'Rivet', 'Ash Mary']
let CC_RAID_TITLES = ['the Patient', 'Twice-Buried', 'the Uninvited', 'Lamp-Breaker', 'the Polite', 'Who Knocks', 'Wallwise', 'the Lesser', 'the Second', 'Doorstop', 'the Punctual', 'Ladder-Bringer',
  'the Neighbor', 'No Longer Asking', 'the Loud', 'Bellringer', 'of the Long Road', 'the Almost King', 'Fence-Walker', 'the Reasonable']

// emblem: the banner pattern this plan is known by
let CC_PLANS = {
  storm: { emblem: 'triangle_bottom', line: 'They are coming over the fields' },
  ring: { emblem: 'circle', line: 'They are on every side' },
  siege: { emblem: 'creeper', line: 'Drums. More will come for as long as the drummer plays' },
  rite: { emblem: 'flower', line: 'Three voices are chanting. Something is growing between them' },
  duel: { emblem: 'skull', line: 'They have sent their champions, one at a time' },
  drop: { emblem: 'gradient_up', line: 'Look up' }
}

// count and health change the crowd. The rest is in ccRaidDress (as a raider arrives), ccRaidPulse (every second) and the hurt and death events below.
// pair = needs two armies, dry = not with armies that rain would hurt.
let CC_TWISTS = {
  giants: { name: 'Giants', count: 0.5, health: 1.9 },
  runts: { name: 'Knee-High', count: 1.7, health: 0.5 },
  swift: { name: 'In a Hurry', count: 0.9, health: 1 },
  thin_air: { name: 'Thin Air', count: 1, health: 1 },
  fuses: { name: 'Short Fuses', count: 1, health: 0.9 },
  twice_dead: { name: 'Twice Dead', count: 0.8, health: 1 },
  thirsty: { name: 'Thirsty', count: 0.9, health: 1 },
  storm_called: { name: 'Stormcalled', count: 0.9, health: 1, dry: true },
  unseen: { name: 'Unseen', count: 0.85, health: 0.9 },
  cold_hands: { name: 'Cold Hands', count: 1, health: 1 },
  standards: { name: 'Under the Banner', count: 1, health: 1 },
  bad_blood: { name: 'Bad Blood', count: 1.5, health: 1, pair: true },
  baggage: { name: 'Overloaded', count: 1.2, health: 1.1 },
  skipping: { name: 'Skipping', count: 0.9, health: 1 }
}
let CC_CLASH = { giants: 'runts', runts: 'giants', swift: 'baggage', baggage: 'swift' }
let CC_TRAITS = ['giants', 'swift', 'fuses', 'twice_dead', 'thirsty', 'cold_hands', 'skipping'] // twists that also work for one leader

let ccRaid = null        // the raid from persistentData, parsed
let ccRaidLoaded = false

function ccPick(list) { return list[Math.floor(Math.random() * list.length)] }

function ccDraw(list, n) {
  let left = list.slice(), out = []
  while (out.length < n && left.length > 0) out.push(left.splice(Math.floor(Math.random() * left.length), 1)[0])
  return out
}

function ccRaidGet(data) {
  if (!ccRaidLoaded) {
    let text = String(data.getString('cc_raid'))
    ccRaid = text.length > 2 ? JSON.parse(text) : null
    ccRaidLoaded = true
  }
  return ccRaid
}

function ccRaidPut(data, raid) {
  ccRaid = raid
  ccRaidLoaded = true
  data.putString('cc_raid', raid ? JSON.stringify(raid) : '')
}

function ccRaidRank(data) { return Math.max(1, data.getInt('cc_raid_rank')) }
function ccGrudges(data) { let text = String(data.getString('cc_raid_grudges')); return text.length > 2 ? JSON.parse(text) : [] }
function ccRaidActive(data) { let raid = ccRaidGet(data); return raid != null && raid.on }
function ccDay(server) { return Math.floor(server.overworld().dayTime() / 24000) }

function ccRaidTonight(server, data) {
  let raid = ccRaidGet(data)
  if (!raid) return false
  return raid.on || (data.getInt('cc_raid_next') == ccDay(server) && server.overworld().dayTime() % 24000 >= 12000)
}

function ccSay(server, parts) { server.runCommandSilent('tellraw @a ' + JSON.stringify(parts)) }

// Sophie: no raids until the party has seen the last milestone horde. Seen = its first wave came, or it was beaten; a leader who got away counts.
function ccAllSeen(data) {
  for (let i = 1; i <= 17; i++) if (!data.getBoolean('cc_horde_beaten_' + i) && String(data.getString('cc_horde_fought_' + i)).length == 0) return false
  return true
}

function ccAllArmies() { return Object.keys(CC_ARMIES).map(n => parseInt(n)) }

function ccArmyNames(raid) { return raid.armies.map(n => ccHordeByNumber(n).name).join(' and ') }
function ccHas(raid, twist) { return raid.twists.indexOf(twist) >= 0 }
function ccTwistNames(raid) { return raid.twists.map(t => CC_TWISTS[t].name).join(', ') }

// which mobs march: [army, index in its list]. The first is the crowd. Half the kinds come from each army.
function ccRoster(armies) {
  let kinds = n => ccHordeByNumber(n).mobs.map((m, i) => i).filter(i => i > 0 && !(ccHordeByNumber(n).mobs[i][4] || {}).last)
  let roster = [[armies[0], 0]]
  ccDraw(kinds(armies[0]), armies.length > 1 ? 2 : 4).forEach(i => roster.push([armies[0], i]))
  if (armies.length > 1) {
    let theirs = kinds(armies[1])
    ccDraw(theirs.length > 0 ? theirs : [0], 2).forEach(i => roster.push([armies[1], i]))
  }
  return roster
}

function ccLeaderIndex(n) {
  let info = ccHordeByNumber(n), lead = CC_ARMIES[n].lead
  return lead ? info.mobs.findIndex(m => m[0] == lead) : info.mobs.indexOf(ccLeaderKind(info))
}

function ccBannerText(raid, name) {
  let dye = raid.dyes
  let layers = [['minecraft:' + CC_PLANS[raid.plan].emblem, dye[1]], ['minecraft:' + raid.field, dye[1]], ['minecraft:' + raid.mark, dye[2]]]
  if (raid.rank >= 5) layers.push(['minecraft:border', dye[2]])
  if (raid.rank >= 10) layers.push(['minecraft:curly_border', dye[1]])
  let text = 'minecraft:' + dye[0] + '_banner[minecraft:banner_patterns=[' + layers.map(l => '{pattern:"' + l[0] + '",color:"' + l[1] + '"}').join(',') + ']'
  if (name) {
    let lore = [ccArmyNames(raid), ccTwistNames(raid), 'Rank ' + raid.rank + ', night ' + name].filter(l => l.length > 0)
    text += ',minecraft:item_name=' + JSON.stringify(JSON.stringify(raid.leader.name)) + ',minecraft:lore=[' +
      lore.map(l => JSON.stringify(JSON.stringify({ text: l, color: 'gray', italic: false }))).join(',') + ']'
  }
  return text + ']'
}

// makes up a raid. want = { plan, twists } for tests
function ccRaidPlan(data, rank, want) {
  let grudges = ccGrudges(data)
  let grudge = grudges.length > 0 && Math.random() < CC_RAID_GRUDGE_CHANCE ? ccPick(grudges) : null
  let armies = ccDraw(ccAllArmies(), Math.random() < 0.8 ? 2 : 1)
  let home = grudge ? grudge.army : armies[0]
  if (armies.indexOf(home) < 0) armies[0] = home
  let leader = grudge || {
    name: ccPick(CC_RAID_NAMES) + ' ' + ccPick(Math.random() < 0.6 ? CC_ARMIES[home].titles : CC_RAID_TITLES),
    army: home, traits: [ccPick(CC_TRAITS)], killed: '', met: 0
  }
  let last = String(data.getString('cc_raid_last')).split(',') // the plan and the twists of the last raid: not again
  let plans = Object.keys(CC_PLANS).filter(p => p != last[0])
  let twists = []
  let dry = armies.some(n => ccHordeByNumber(n).dry)
  ccDraw(Object.keys(CC_TWISTS), 99).forEach(t => {
    let rule = CC_TWISTS[t]
    if (twists.length >= (rank >= 9 ? 3 : rank >= 4 ? 2 : 1) || last.indexOf(t) > 0) return
    if ((rule.pair && armies.length < 2) || (rule.dry && dry) || twists.indexOf(CC_CLASH[t]) >= 0) return
    twists.push(t)
  })
  let dyes = [CC_ARMIES[armies[0]].dye, armies.length > 1 ? CC_ARMIES[armies[1]].dye : 'black']
  if (dyes[0] == dyes[1]) dyes[1] = dyes[0] == 'black' ? 'white' : 'black'
  dyes.push(dyes.indexOf('white') < 0 ? 'white' : 'yellow')
  let raid = {
    id: Math.floor(Math.random() * 1000000), rank: rank, armies: armies, leader: leader, grudge: grudge != null,
    plan: want && CC_PLANS[want.plan] ? want.plan : ccPick(plans), twists: want && want.twists.length > 0 ? want.twists : twists,
    roster: ccRoster(armies), dyes: dyes,
    field: ccPick(['stripe_center', 'diagonal_left', 'diagonal_right', 'half_vertical', 'stripe_downright', 'straight_cross', 'rhombus', 'small_stripes']),
    mark: ccPick(['triangles_top', 'triangles_bottom', 'stripe_top', 'stripe_bottom', 'square_top_left', 'square_top_right', 'cross', 'gradient']),
    on: false, wait: 0, t: 0, wave: 0, dead: 0, sent: 0, fought: [], killed: ''
  }
  data.putString('cc_raid_last', [raid.plan].concat(raid.twists).join(','))
  return raid
}

function ccRaidAnnounce(server, raid, when) {
  let parts = [{ text: raid.leader.name, color: 'dark_red', bold: true }]
  if (raid.grudge) parts.push({ text: raid.leader.killed ? ', who killed ' + raid.leader.killed + ',' : ' has not forgotten you, and', color: 'red' })
  parts.push({ text: ' leads ' + ccArmyNames(raid) + ' here ' + when + '.', color: 'red' })
  ccSay(server, parts)
  server.runCommandSilent('execute as @a at @s run playsound minecraft:event.raid.horn hostile @s ~ ~ ~ 40 0.8')
}

// the horde bell, once there is no milestone horde left to call
function ccRaidCall(server, data) {
  if (ccRaidActive(data) || !ccAllSeen(data)) return false
  let raid = ccRaidGet(data) || ccRaidPlan(data, ccRaidRank(data), null)
  ccRaidBegin(server, data, raid)
  ccRaidAnnounce(server, raid, 'now')
  return true
}

function ccRaidBegin(server, data, raid) {
  ccCampStrike(server, data, raid)
  raid.on = true
  raid.t = 0
  raid.wait = 200
  ccRaidPut(data, raid)
}

function ccRaidRest(server, data) {
  data.putInt('cc_raid_next', ccDay(server) + CC_RAID_REST[0] + Math.floor(Math.random() * (CC_RAID_REST[1] - CC_RAID_REST[0] + 1)))
}

// where the raid is aimed: the bed of somebody who is near it, or the players themselves
function ccRaidTarget(raid, fighters) {
  let groups = ccGroups(fighters).sort((a, b) => b.length - a.length)
  let group = groups[0]
  if (raid.base) {
    let near = groups.filter(g => g.some(p => Math.hypot(p.x - raid.base[0], p.z - raid.base[1]) < CC_RAID_BASE_RANGE + 32))
    if (near.length > 0) return { x: raid.base[0], z: raid.base[1], group: near[0] }
  }
  let at = [Math.floor(group[0].x), Math.floor(group[0].z)]
  group.forEach(p => {
    let bed = p.getRespawnPosition()
    if (bed && String(p.getRespawnDimension().location()) == 'minecraft:overworld' && Math.hypot(bed.getX() - p.x, bed.getZ() - p.z) < CC_RAID_BASE_RANGE) at = [bed.getX(), bed.getZ()]
  })
  raid.base = at
  return { x: at[0], z: at[1], group: group }
}

// solid, dry ground about this far from the target, closer if the game only moves what is nearer (short view or simulation distance)
function ccRaidGround(level, target, angle, distance) {
  let list = level.server.playerList
  distance = Math.min(distance, Math.max(24, Math.min(list.viewDistance, list.simulationDistance) * 16 - 12))
  for (let i = 0; i < 40; i++) {
    let a = angle + (Math.random() - 0.5) * (0.3 + i * 0.15), d = Math.max(20, distance - i)
    let x = Math.floor(target.x + Math.cos(a) * d), z = Math.floor(target.z + Math.sin(a) * d)
    let y = level.getHeight($CCHeight.MOTION_BLOCKING_NO_LEAVES, x, z)
    if (y > level.minBuildHeight + 1 && $CCFinder.checkSpawnLocation(level, x, y - 1, z)) return new $CCBlockPos(x, y, z)
  }
  return null
}

function ccTimes(mob, attribute, factor) {
  let a = mob.getAttribute(attribute)
  if (a) a.setBaseValue(a.getBaseValue() * factor)
}

// puts out one raider. kind: [army, index] or [mob id]. extra: tags (list), nbt, health (factor), at (exact place), crowd, banner, traits (bosses), least (health it has at least) and most (how many times that it may have)
function ccRaider(server, raid, target, kind, spot, turn, extra) {
  let level = server.overworld()
  let m = typeof kind[0] == 'string' ? kind : ccHordeByNumber(kind[0]).mobs[kind[1]]
  let opt = m[4] || {}
  let tags = ['cc_raid', 'cc_horde', 'cc_raid_new', 'cc_raid_' + raid.id, 'cc_kind_' + String(kind[0]).replace(':', '_') + '_' + kind[1]].concat(extra.tags || [])
  let nbt = '{Tags:[' + tags.map(t => '"' + t + '"').join(',') + ']' + (extra.nbt || '') + (opt.nbt ? ',' + opt.nbt.substring(1) : '}')
  $CCSpawn.spawnHordeMob(level, new $CCRandom(), spot, target.group[turn % target.group.length], new $CCMob(m[0], 100, 1, 1, 128.0, m[0] == 'undeadnights:demolition_zombie' ? 'tnt:3' : 'none', nbt))
  let mob = null
  level.getEntitiesWithin(AABB.of(spot.x - 24, spot.y - 40, spot.z - 24, spot.x + 24, spot.y + 40, spot.z + 24)).forEach(e => { if (e.isLiving() && e.tags.contains('cc_raid_new')) mob = e })
  if (!mob) return null
  mob.removeTag('cc_raid_new')
  ccRaidDress(raid, mob, extra)
  if (extra.at) mob.setPos(extra.at[0], extra.at[1], extra.at[2])
  return mob
}

// what the rank, the twists and a leader's traits do to a raider as it arrives
function ccRaidDress(raid, mob, extra) {
  let boss = extra.traits != null
  let marks = boss ? raid.twists.concat(extra.traits) : raid.twists
  let has = t => marks.indexOf(t) >= 0
  let health = (1 + 0.06 * (raid.rank - 1)) * (extra.health || 1)
  raid.twists.forEach(t => { health *= CC_TWISTS[t].health })
  if (extra.crowd && raid.style == 2) health *= 1 + CC_GUN_FODDER_HEALTH
  if (boss) health = Math.max(health, extra.health || 1) * (1 + 0.6 * (raid.crew - 1))
  ccTimes(mob, $CCAttributes.MAX_HEALTH, health)
  // some leaders are ordinary mobs with a name, others are bosses already: keep them all between least and three times that
  if (extra.least) {
    let least = extra.least * (1 + 0.06 * (raid.rank - 1)), most = least * (extra.most || 3)
    for (let i = 0; i < 6; i++) { // a few rounds, because part of an elite zombie's health does not scale
      let now = mob.getAttributeValue($CCAttributes.MAX_HEALTH)
      if (now < least) ccTimes(mob, $CCAttributes.MAX_HEALTH, least / now)
      if (now > most) ccTimes(mob, $CCAttributes.MAX_HEALTH, most / now)
    }
  }
  if (has('giants')) {
    ccTimes(mob, $CCAttributes.SCALE, 1.5)
    ccTimes(mob, $CCAttributes.ATTACK_DAMAGE, 1.25)
  }
  if (has('runts') && !boss) ccTimes(mob, $CCAttributes.SCALE, 0.6)
  if (has('swift')) ccTimes(mob, $CCAttributes.MOVEMENT_SPEED, 1.3)
  if (has('runts')) ccTimes(mob, $CCAttributes.MOVEMENT_SPEED, 1.1)
  if (has('baggage')) ccTimes(mob, $CCAttributes.MOVEMENT_SPEED, 0.8)
  if (has('thin_air')) ccTimes(mob, $CCAttributes.GRAVITY, 0.4)
  if (has('unseen') && !boss) mob.addEffect(new $CCFx('minecraft:invisibility', -1, 0, true, false, false))
  if (raid.plan == 'drop') mob.addEffect(new $CCFx('minecraft:slow_falling', 600, 0, true, false, false))
  ccCapHit(mob, raid.level)
  mob.health = mob.maxHealth
  if (extra.banner && mob.getItemBySlot) {
    mob.setItemSlot($CCSlot.HEAD, Item.of(ccBannerText(raid, null)))
    mob.setDropChance($CCSlot.HEAD, 0)
  }
  marks.forEach(t => mob.addTag('cc_mark_' + t))
}

function ccRaiders(server, raid) {
  let out = []
  server.overworld().getEntities().forEach(e => { if (e.isLiving() && e.isAlive() && e.tags.contains('cc_raid_' + raid.id)) out.push(e) })
  return out
}

// sends one wave: the crowd, and whoever leads it
function ccRaidWave(server, raid, target, size, sides, standing, boss) {
  let level = server.overworld(), angle = Math.random() * Math.PI * 2, spots = []
  for (let i = 0; i < sides; i++) {
    let spot = ccRaidGround(level, target, angle + i * Math.PI * 2 / sides, raid.plan == 'drop' ? 24 : 64)
    if (spot) spots.push(spot)
  }
  if (spots.length == 0) return false
  ccDifficulty(server, Math.floor(raid.level))
  let scale = size * (1 + 0.6 * (target.group.length - 1)) * Math.min(2, 1 + 0.05 * (raid.rank - 1))
  raid.twists.forEach(t => { scale *= CC_TWISTS[t].count })
  let list = []
  raid.roster.forEach(kind => {
    let m = ccHordeByNumber(kind[0]).mobs[kind[1]]
    let n = m[1 + raid.style]
    if (n <= 0) return
    n = Math.max(1, Math.round(n * scale * (0.85 + Math.random() * 0.3)))
    for (let i = 0; i < n; i++) list.push(kind)
  })
  let room = Math.max(4, Math.min(CC_RAID_WAVE_CAP, CC_RAID_STANDING_CAP - standing))
  if (list.length > room) list = ccDraw(list, room)
  let place = (spot, extra) => {
    if (raid.plan == 'drop') extra.at = [spot.x + (Math.random() - 0.5) * 24, spot.y + 30 + Math.random() * 14, spot.z + (Math.random() - 0.5) * 24]
    return extra
  }
  let sent = 0
  list.forEach((kind, i) => {
    let spot = spots[i % spots.length]
    let crowd = kind[1] == 0
    if (ccRaider(server, raid, target, kind, spot, i, place(spot, { crowd: crowd, banner: ccHas(raid, 'standards') ? i % 6 == 0 : i == 0, tags: i % 6 == 0 && ccHas(raid, 'standards') ? ['cc_bearer'] : [] }))) sent++
  })
  if (boss) {
    let spot = spots[0]
    if (ccRaidBoss(server, raid, target, spot, boss, place(spot, {}))) sent++
  }
  raid.sent += sent
  target.group.forEach(p => server.runCommandSilent('execute at ' + p.username + ' run playsound undeadnights:horde_scream hostile ' + p.username + ' ~ ~ ~ 2 1'))
  console.info('Raid of ' + raid.leader.name + ': ' + raid.plan + ', rank ' + raid.rank + ', wave ' + raid.wave + ', ' + sent + ' raiders, ' + CC_STYLES[raid.style] + ', level ' + raid.level + ', ' + raid.twists.join(' '))
  return sent > 0
}

// boss: { name, army, traits, leader (true for the one who decides the raid), health }
function ccRaidBoss(server, raid, target, spot, boss, extra) {
  extra.traits = boss.traits
  extra.health = (boss.health || 1) * (1 + 0.02 * (raid.rank - 1))
  extra.least = (40 + 40 * raid.level) * (boss.leader ? 1 : 0.6) * (1 + 0.6 * (raid.crew - 1)) * (boss.health || 1)
  extra.tags = [boss.leader ? 'cc_raid_leader' : 'cc_raid_champion']
  extra.nbt = ',PersistenceRequired:1b,CustomNameVisible:1b,CustomName:' + JSON.stringify(JSON.stringify({ text: boss.name, color: 'red' })) + (extra.nbt || '')
  let mob = ccRaider(server, raid, target, [boss.army, ccLeaderIndex(boss.army)], spot, 0, extra)
  if (mob) mob.setCustomName(Text.red(boss.name)) // some mobs rename themselves as they arrive
  if (mob && !extra.quiet) ccSay(server, [{ text: boss.name + (boss.leader ? ' is here.' : ' steps forward.'), color: 'dark_red' }])
  return mob
}

function ccRaidLeader(raid, health) { return { name: raid.leader.name, army: raid.leader.army, traits: raid.leader.traits, leader: true, health: health } }

// the camp of a siege or a rite: standing banners and soul fires. They are display entities, so nothing in the world is changed.
function ccRaidCamp(server, raid, spot) {
  raid.camp = [spot.x, spot.y, spot.z]
  let level = server.overworld()
  let ground = (x, z) => level.getHeight($CCHeight.MOTION_BLOCKING_NO_LEAVES, x, z)
  let banner = ccBannerText(raid, null)
  let components = banner.substring(banner.indexOf('[') + 1, banner.length - 1).replace('minecraft:banner_patterns=', '"minecraft:banner_patterns":')
  for (let i = 0; i < 4; i++) {
    let x = spot.x + (i % 2 == 0 ? -6 : 6), z = spot.z + (i < 2 ? -6 : 6), y = ground(x, z)
    let tag = ',Tags:["cc_raid_prop"]'
    server.runCommandSilent('summon item_display ' + (x + 0.5) + ' ' + (y + 1) + ' ' + (z + 0.5) + ' {item_display:"fixed",billboard:"vertical",item:{id:"' + banner.substring(0, banner.indexOf('[')) + '",count:1,components:{' + components + '}},transformation:{left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f],translation:[0f,0f,0f],scale:[2.5f,2.5f,2.5f]}' + tag + '}')
    let fx = spot.x + (i == 0 ? -3 : i == 1 ? 3 : 0), fz = spot.z + (i == 2 ? -3 : i == 3 ? 3 : 0)
    server.runCommandSilent('summon block_display ' + fx + ' ' + ground(fx, fz) + ' ' + fz + ' {block_state:{Name:"minecraft:soul_campfire",Properties:{lit:"true"}},brightness:{sky:15,block:15}' + tag + '}')
  }
}

// everything that happens when the first wave is due
function ccRaidOpen(server, raid, target) {
  raid.style = raid.styleWanted == null ? ccStyle(target.group) : raid.styleWanted
  let gear = 0
  target.group.forEach(p => { gear += ccGear(p) })
  raid.level = Math.max(1, Math.min(5, Math.round(gear / target.group.length) + Math.floor((raid.rank - 1) / 5)))
  raid.crew = target.group.length
  let level = server.overworld()
  if (raid.plan == 'siege' || raid.plan == 'rite') {
    let spot = ccRaidGround(level, target, Math.random() * Math.PI * 2, 50)
    if (!spot) raid.plan = 'storm'
    else {
      ccRaidCamp(server, raid, spot)
      ccDifficulty(server, Math.floor(raid.level))
      let still = ',NoAI:1b,PersistenceRequired:1b'
      if (raid.plan == 'siege') {
        raid.pinned = 1
        ccRaider(server, raid, target, ['undeadnights:elite_zombie'], spot, 0, { at: [spot.x + 0.5, spot.y, spot.z + 0.5], nbt: still, tags: ['cc_raid_pinned'], banner: true, least: 60 + 40 * raid.level })
      } else {
        raid.pinned = 3
        for (let i = 0; i < 3; i++) {
          let x = spot.x + Math.round(Math.cos(i * 2.094) * 5), z = spot.z + Math.round(Math.sin(i * 2.094) * 5)
          ccRaider(server, raid, target, ['minecraft:witch'], spot, 0, { at: [x + 0.5, level.getHeight($CCHeight.MOTION_BLOCKING_NO_LEAVES, x, z), z + 0.5], nbt: still, tags: ['cc_raid_pinned'], banner: true, least: 30 + 20 * raid.level })
        }
        let grown = ccRaidBoss(server, raid, target, spot, ccRaidLeader(raid, 1), { at: [spot.x + 0.5, spot.y, spot.z + 0.5], nbt: ',NoAI:1b,Invulnerable:1b', quiet: true })
        if (grown) {
          raid.full = [grown.getAttributeBaseValue($CCAttributes.MAX_HEALTH), grown.getAttributeBaseValue($CCAttributes.SCALE)]
          ccRaidGrow(raid, grown, 0)
        } else raid.plan = 'storm'
      }
    }
  }
  if (raid.plan == 'duel') {
    let others = ccDraw(ccAllArmies(), Math.min(3, 1 + Math.floor(raid.rank / 4)))
    raid.champions = others.map(n => ({ name: ccPick(CC_RAID_NAMES) + ' ' + ccPick(CC_ARMIES[n].titles), army: n, traits: [ccPick(CC_TRAITS)] }))
  }
  raid.waves = raid.plan == 'ring' ? 2 : raid.plan == 'siege' ? 8 : raid.plan == 'rite' ? 99 : raid.plan == 'duel' ? raid.champions.length + 1 : [2, 3, 3][raid.style] + (raid.rank >= 6 ? 1 : 0)
  if (ccHas(raid, 'storm_called')) server.runCommandSilent('weather thunder 900s')
  else if (raid.armies.some(n => ccHordeByNumber(n).dry)) server.runCommandSilent('weather clear')
  // a whole name does not fit in large letters: the first name large, the rest under it. The twists stay on the bar.
  let first = CC_RAID_NAMES.filter(n => raid.leader.name.indexOf(n + ' ') == 0)[0]
  server.runCommandSilent('title @a subtitle ' + JSON.stringify({ text: raid.leader.name.substring(first.length + 1), color: 'red' }))
  server.runCommandSilent('title @a title ' + JSON.stringify({ text: first, color: 'dark_red' }))
  ccSay(server, [{ text: CC_PLANS[raid.plan].line + '.', color: 'red' }])
}

// a rite: 0 = just begun, 1 = finished
function ccRaidGrow(raid, mob, part) {
  mob.getAttribute($CCAttributes.MAX_HEALTH).setBaseValue(raid.full[0] * (0.4 + 1.4 * part))
  mob.getAttribute($CCAttributes.SCALE).setBaseValue(raid.full[1] * (0.4 + 1.2 * part))
  mob.health = mob.maxHealth
}

function ccRaidWake(server, raid, mob, whole) {
  mob.setNoAi(false)
  mob.setInvulnerable(false)
  raid.woken = true
  let near = mob.level.getNearestPlayer(mob, 128)
  if (near) mob.setTarget(near)
  ccSay(server, [{ text: raid.leader.name + (whole ? ' is finished, and stands up.' : ' was not ready.'), color: 'dark_red' }])
  server.runCommandSilent('execute positioned ' + raid.camp.join(' ') + ' run playsound minecraft:entity.wither.spawn hostile @a[distance=..128] ~ ~ ~ 4 ' + (whole ? 0.6 : 1.4))
}

// once a second while a raid is on
function ccRaidStep(server, data) {
  let raid = ccRaidGet(data)
  let fighters = ccFighters(server)
  if (raid.wave > 0 || raid.opened) raid.t += 20
  if (raid.t > CC_RAID_LIMIT) { ccRaidOver(server, data, raid, false, null); return }
  if (raid.wait > 0) raid.wait -= 20
  if (fighters.length == 0) { ccRaidPut(data, raid); return }
  let target = ccRaidTarget(raid, fighters)
  if (!raid.opened) {
    if (raid.wait > 0) { ccRaidPut(data, raid); return }
    raid.opened = true // first, so an error can never set up the same camp for ever
    ccRaidOpen(server, raid, target)
  }
  target.group.forEach(p => { if (raid.fought.indexOf(String(p.uuid)) < 0) raid.fought.push(String(p.uuid)) })
  let standing = ccRaiders(server, raid)
  let crowd = standing.filter(m => !m.tags.contains('cc_raid_pinned') && !m.tags.contains('cc_raid_leader'))
  let leader = standing.filter(m => m.tags.contains('cc_raid_leader'))[0]
  ccRaidPulse(server, raid, target, standing)

  if (raid.plan == 'rite' && !raid.woken && leader) {
    let part = Math.min(1, raid.t / 3600)
    ccRaidGrow(raid, leader, part)
    if (raid.pinned <= 0 || part >= 1) {
      ccRaidWake(server, raid, leader, raid.pinned > 0)
      raid.waves = raid.wave
    }
  }
  if (raid.plan == 'siege' && !raid.woken && raid.pinned <= 0) { // the drummer is dead: the leader comes, and nobody after
    raid.woken = true
    raid.waves = raid.wave + 1
    raid.wait = Math.min(raid.wait, 160)
    ccSay(server, [{ text: 'The drums have stopped.', color: 'gold' }])
  }
  if (raid.wave < raid.waves && raid.wave > 0 && crowd.length <= 2 && raid.wait > 200 && raid.plan != 'rite') raid.wait = 200 // no waiting around
  if (raid.wave < raid.waves && raid.wait <= 0 && crowd.length < CC_CROWD_LIMIT) {
    raid.wave++
    let last = raid.wave >= raid.waves
    let size = { storm: 1, ring: 1.4, siege: 0.6, rite: 0.6, duel: 0.35, drop: 0.85 }[raid.plan]
    let sides = raid.plan == 'ring' ? 8 : raid.plan == 'drop' ? 3 : [1, 2, 3][raid.style]
    let boss = last && raid.plan != 'rite' ? ccRaidLeader(raid, raid.plan == 'siege' && raid.pinned > 0 ? 1.5 : 1) : raid.plan == 'duel' ? raid.champions[raid.wave - 1] : null
    if (raid.wave > 1 && raid.plan != 'duel') ccSay(server, [{ text: last ? 'The last wave is coming.' : 'Another wave is coming.', color: 'red' }])
    raid.wait = { storm: 1500, ring: 1800, siege: 900, rite: 1000, duel: 1400, drop: 1500 }[raid.plan]
    let before = raid.sent
    if (!ccRaidWave(server, raid, target, size, sides, crowd.length, boss)) { // nowhere to put it: try again in five seconds
      raid.wave--
      raid.wait = 100
      raid.sent = before
    }
  }
  ccRaidBar(server, raid, target, crowd.length, leader)
  // the leader is gone without dying in front of us (despawned, fell out of the world)
  if (raid.wave >= raid.waves && !leader && standing.length == 0 && raid.wait < 1000) { ccRaidOver(server, data, raid, false, null); return }
  if (ccRaidGet(data) == raid) ccRaidPut(data, raid)
}

function ccRaidBar(server, raid, target, crowd, leader) {
  let bar = 'bossbar set circles_cogs:raid '
  let fight = leader && !leader.isNoAi()
  server.runCommandSilent('bossbar add circles_cogs:raid ""')
  server.runCommandSilent(bar + 'name ' + JSON.stringify([{ text: raid.leader.name, color: 'red' }, { text: '  ' + ccTwistNames(raid), color: 'gray' }]))
  server.runCommandSilent(bar + 'color ' + (fight ? 'red' : 'white'))
  let max = fight ? Math.ceil(leader.maxHealth) : Math.max(1, crowd, raid.peak || 1)
  if (!fight) raid.peak = raid.wait > 880 ? crowd : Math.max(raid.peak || 1, crowd)
  server.runCommandSilent(bar + 'max ' + max)
  server.runCommandSilent(bar + 'value ' + (fight ? Math.ceil(leader.health) : crowd))
  server.runCommandSilent(bar + 'players @a[distance=0..]')
}

// the twists that act over time
function ccRaidPulse(server, raid, target, standing) {
  let level = server.overworld()
  if (ccHas(raid, 'thin_air')) target.group.forEach(p => ccThinAir(p, true))
  if (raid.camp && raid.pinned > 0) {
    let at = 'execute positioned ' + raid.camp.join(' ') + ' run '
    server.runCommandSilent(at + 'particle minecraft:campfire_signal_smoke ~0.5 ~3 ~0.5 0.3 1 0.3 0.01 3 force')
    if (raid.plan == 'siege') server.runCommandSilent(at + 'playsound minecraft:block.note_block.basedrum hostile @a[distance=..160] ~ ~ ~ 9 0.5')
    else if (raid.t % 100 == 0) server.runCommandSilent(at + 'playsound minecraft:entity.evoker.prepare_summon hostile @a[distance=..160] ~ ~ ~ 9 0.6')
  }
  let walkers = standing.filter(m => !m.isNoAi())
  if (ccHas(raid, 'unseen')) walkers.forEach(m => {
    if (m.hasEffect('minecraft:invisibility') && (m.health < m.maxHealth || level.getNearestPlayer(m, 12))) m.removeEffect('minecraft:invisibility')
  })
  if (ccHas(raid, 'standards')) {
    let bearers = walkers.filter(m => m.tags.contains('cc_bearer'))
    walkers.forEach(m => {
      if (!m.tags.contains('cc_bearer') && bearers.some(b => Math.hypot(b.x - m.x, b.z - m.z) < 10)) m.addEffect(new $CCFx('minecraft:resistance', 40, 1, true, true, false))
    })
  }
  if (ccHas(raid, 'storm_called') && raid.t % 100 == 0 && walkers.length > 0) {
    let m = ccPick(walkers)
    server.runCommandSilent('summon lightning_bolt ' + m.x + ' ' + m.y + ' ' + m.z + ' {Tags:["cc_raid_bolt"]}')
    walkers.forEach(o => {
      if (Math.hypot(o.x - m.x, o.z - m.z) > 6) return
      o.addEffect(new $CCFx('minecraft:speed', 200, 1, false, true, false))
      o.addEffect(new $CCFx('minecraft:strength', 200, 0, false, true, false))
      o.addEffect(new $CCFx('minecraft:glowing', 200, 0, false, false, false))
    })
  }
  if (ccHas(raid, 'bad_blood')) {
    let side = n => walkers.filter(m => m.tags.stream().anyMatch(t => t.startsWith('cc_kind_' + n + '_')))
    let a = side(raid.armies[0]), b = side(raid.armies[1])
    let turnOn = (us, them) => us.forEach((m, i) => {
      if (i % 2 != 0 || m.tags.contains('cc_raid_leader') || !m.setTarget) return
      let foe = null, best = 20
      them.forEach(o => { let d = Math.hypot(o.x - m.x, o.z - m.z); if (d < best) { best = d; foe = o } })
      if (foe) m.setTarget(foe)
    })
    turnOn(a, b)
    turnOn(b, a)
  }
}

function ccThinAir(player, on) {
  let set = (attribute, id, value, op) => {
    let a = player.getAttribute(attribute)
    // off is a modifier of 0: scripts cannot call removeModifier, its two versions clash
    if (on || a.hasModifier('kubejs:' + id)) a.addOrUpdateTransientModifier(new $CCModifier('kubejs:' + id, on ? value : 0, op))
  }
  set($CCAttributes.GRAVITY, 'cc_thin_air', -0.6, 'add_multiplied_total')
  set($CCAttributes.SAFE_FALL_DISTANCE, 'cc_thin_air_fall', 8, 'add_value')
}

// won: the leader fell. Otherwise they got away.
function ccRaidOver(server, data, raid, won, fallen) {
  ccRaidPut(data, null)
  ccRaidRest(server, data)
  data.putBoolean('cc_raid_sweep', true)
  server.runCommandSilent('bossbar remove circles_cogs:raid')
  server.runCommandSilent('kill @e[tag=cc_raid_prop]')
  if (ccHas(raid, 'storm_called')) server.runCommandSilent('weather clear')
  server.players.forEach(p => ccThinAir(p, false))
  let rank = Math.max(1, raid.rank + (won ? 1 : -1))
  data.putInt('cc_raid_rank', rank)
  let grudges = ccGrudges(data).filter(g => g.name != raid.leader.name)
  if (won) {
    data.putInt('cc_raid_won', data.getInt('cc_raid_won') + 1)
    ccSay(server, [{ text: raid.leader.name + ' has fallen.', color: 'gold' }, { text: raid.grudge ? ' They will not be back again.' : ' The rest have lost heart.', color: 'yellow' }])
    server.runCommandSilent('execute as @a at @s run playsound minecraft:ui.toast.challenge_complete master @s ~ ~ ~ 0.7 1')
    ccRaiders(server, raid).forEach(m => { m.setNoAi(false); m.addEffect(new $CCFx('minecraft:weakness', -1, 1, false, false, false)); m.addEffect(new $CCFx('minecraft:slowness', -1, 0, false, false, false)) })
    ccRaidLoot(server, raid, fallen)
  } else {
    let left = CC_TRAITS.filter(t => raid.leader.traits.indexOf(t) < 0)
    if (left.length > 0) raid.leader.traits.push(ccPick(left))
    raid.leader.killed = raid.killed || raid.leader.killed
    raid.leader.met++
    grudges.push(raid.leader)
    ccSay(server, [{ text: raid.leader.name + ' has turned back for now.', color: 'red' }])
    ccRaiders(server, raid).forEach(ccVanish)
  }
  data.putString('cc_raid_grudges', JSON.stringify(grudges.slice(-5)))
}

function ccSoundAt(mob, sound, pitch) {
  mob.server.runCommandSilent('execute positioned ' + mob.x + ' ' + mob.y + ' ' + mob.z + ' run playsound ' + sound + ' hostile @a ~ ~ ~ 1 ' + pitch)
}

function ccVanish(mob) {
  mob.server.runCommandSilent('execute in minecraft:overworld run particle minecraft:poof ' + mob.x + ' ' + (mob.y + 1) + ' ' + mob.z + ' 0.3 0.5 0.3 0.02 12')
  mob.discard()
}

// a war chest and the banner for everyone who was there
function ccRaidLoot(server, raid, fallen) {
  let rich = ccHas(raid, 'baggage') ? 2 : 1
  let night = Math.floor(server.overworld().dayTime() / 24000) + 1
  server.players.forEach(p => {
    if (raid.fought.indexOf(String(p.uuid)) < 0) return
    let slots = []
    raid.armies.forEach(n => {
      ccDraw(CC_ARMIES[n].haul, raid.armies.length > 1 ? 2 : 3).forEach(h => {
        let count = Math.round(h[1] * rich * Math.min(4, 1 + 0.12 * (raid.rank - 1)) * (0.8 + Math.random() * 0.4))
        for (count = Math.max(1, count); count > 0; count -= 64) slots.push([h[0], Math.min(64, count), ''])
      })
    })
    let crates = Math.min(12, (2 + Math.floor(raid.rank / 2)) * rich)
    for (let i = 0; i < crates; i++) slots.push(['ftbquests:lootcrate', 1, 'horde_spoils'])
    if (raid.grudge || raid.rank % 5 == 0) slots.push(['ftbquests:lootcrate', 1, 'relic_coffer'])
    let chest = 'minecraft:barrel[minecraft:item_name=' + JSON.stringify(JSON.stringify({ text: 'War Chest of ' + raid.leader.name, color: 'gold' })) + ',minecraft:container=[' +
      slots.slice(0, 27).map((s, i) => '{slot:' + i + ',item:{id:"' + s[0] + '",count:' + s[1] + (s[2] ? ',components:{"ftbquests:loot_crate":"' + s[2] + '"}' : '') + '}}').join(',') + ']]'
    ;[Item.of(chest), Item.of(ccBannerText(raid, String(night)))].forEach(stack => {
      if (!fallen || !p.isAlive() || p.level != fallen.level || Math.hypot(p.x - fallen.x, p.z - fallen.z) > 128 || fallen.y < fallen.level.minBuildHeight) { p.give(stack); return }
      let drop = fallen.level.createEntity('minecraft:item')
      drop.setItem(stack)
      drop.setPos(fallen.x, fallen.y + 0.5, fallen.z)
      drop.setTarget(p.uuid)
      drop.setUnlimitedLifetime()
      drop.setInvulnerable(true)
      drop.setGlowing(true)
      drop.spawn()
    })
  })
}

EntityEvents.death(event => {
  let mob = event.entity, server = mob.server
  let raid = server ? ccRaidGet(server.persistentData) : null
  if (!raid) return
  if (mob.isPlayer()) {
    if (!raid.on) return
    let killer = event.source.actual
    if (killer && killer.tags.contains('cc_raid_leader')) raid.killed = String(mob.username)
    return
  }
  let camper = mob.tags.contains('cc_camp_' + raid.id)
  if (!camper && !(raid.on && mob.tags.contains('cc_raid_' + raid.id))) return
  let level = mob.level, x = mob.x, y = mob.y, z = mob.z
  if (mob.tags.contains('cc_raid_pinned')) { raid.pinned--; return }
  if (mob.tags.contains('cc_mark_fuses')) {
    ccSoundAt(mob, 'minecraft:entity.creeper.primed', 1)
    server.scheduleInTicks(25, () => { level.explode(null, x, y + 0.5, z, 2.2, $CCExplode.NONE) })
  }
  let boss = mob.tags.contains('cc_raid_leader')
  // some get up again, once
  if (mob.tags.contains('cc_mark_twice_dead') && !mob.tags.contains('cc_risen') && (boss || mob.tags.contains('cc_keeper') || Math.random() < 0.4)) {
    mob.addTag('cc_risen')
    mob.health = mob.maxHealth / 2
    mob.clearFire()
    mob.invulnerableTime = 40
    mob.addEffect(new $CCFx('minecraft:slowness', 40, 6, false, false, false))
    ccSoundAt(mob, 'minecraft:entity.zombie_villager.converted', 0.7)
    if (boss) ccSay(server, [{ text: raid.leader.name + ' gets back up.', color: 'dark_red' }])
    event.cancel()
    return
  }
  if (boss) ccRaidOver(server, server.persistentData, raid, true, mob)
  if (camper && raid.post && mob.tags.contains('cc_keeper')) ccCampWon(server, server.persistentData, raid, mob)
})

EntityEvents.afterHurt(event => {
  let hurt = event.entity
  if (!ccRaid) return
  let by = event.source.actual
  if (hurt.isPlayer()) {
    if (!by || !by.isLiving() || !by.tags.contains('cc_raid')) return
    if (by.tags.contains('cc_mark_thirsty')) by.heal(Math.max(4, by.maxHealth * 0.1))
    if (by.tags.contains('cc_mark_cold_hands')) {
      hurt.addEffect(new $CCFx('minecraft:slowness', 60, 1, false, true, true))
      hurt.setTicksFrozen(Math.min(280, hurt.getTicksFrozen() + 100))
    }
  } else if (hurt.tags.contains('cc_mark_skipping') && hurt.isAlive() && !hurt.isNoAi() && Math.random() < 0.3) {
    hurt.randomTeleport(hurt.x + (Math.random() - 0.5) * 14, hurt.y + Math.random() * 4, hurt.z + (Math.random() - 0.5) * 14, true)
  }
})

// plans the next raid, and sends it when its evening comes
function ccRaidWatch(server, data) {
  if (!ccAllSeen(data)) return
  let day = ccDay(server), t = server.overworld().dayTime() % 24000
  let next = data.getInt('cc_raid_next')
  if (next == 0 || next < day || next - day > CC_RAID_REST[1]) { ccRaidRest(server, data); if (next == 0 || !ccRaidGet(data)) return; next = data.getInt('cc_raid_next') }
  // milestone hordes go first, and the night after one is quiet
  let busy = data.getInt('cc_horde_now') > 0 || ccQueue(data).length > 0
  if (busy || day - (data.getInt('cc_horde_night') - 1) < 2 && data.getInt('cc_horde_night') > 0 && day >= data.getInt('cc_horde_night') - 1) {
    if (next <= day + 1) data.putInt('cc_raid_next', day + (busy ? 2 : 1))
    return
  }
  // made up the morning before, so that there is a day to visit the camp
  if (next - day > 1 || ccFighters(server).length == 0) return
  let raid = ccRaidGet(data)
  if (!raid) {
    raid = ccRaidPlan(data, ccRaidRank(data), null)
    if (next > day) ccCampPitch(server, raid, null)
    raid.told = day
    ccRaidPut(data, raid)
    ccRaidAnnounce(server, raid, next > day ? 'tomorrow night' : 'tonight')
    ccCampAnnounce(server, raid, false)
    return
  }
  if (next != day) return
  if (raid.told != day) {
    raid.told = day
    ccRaidPut(data, raid)
    ccRaidAnnounce(server, raid, 'tonight')
    return
  }
  if (t > 21000) data.putInt('cc_raid_next', day + 1)
  else if (t >= 12500) ccRaidBegin(server, data, raid)
}

ServerEvents.tick(event => {
  let server = event.server
  if (server.tickCount % 20 != 7) return
  let data = server.persistentData
  let raid = ccRaidGet(data)
  if (server.tickCount % 100 == 7) ccCampSweep(server, data)
  if (raid && raid.on) { ccRaidStep(server, data); return }
  if (raid && raid.post) {
    try { ccCampStep(server, data, raid) } catch (e) { // a camp must never keep the raid itself from coming
      console.error('Camp given up: ' + e)
      ccCampStrike(server, data, raid)
      ccRaidPut(data, raid)
    }
  }
  if (server.tickCount % 100 != 7) return
  ccRaidWatch(server, data)
  if (server.tickCount % 1200 != 7 || !data.getBoolean('cc_raid_sweep')) return
  let camp = raid && raid.post ? 'cc_camp_' + raid.id : 'none'
  // raiders and camp pieces left over from a finished raid, also in places that only load now
  let left = []
  server.overworld().getEntities().forEach(e => { if (e.tags.contains(camp)) return; if (e.tags.contains('cc_raid') || e.tags.contains('cc_raid_prop')) left.push(e) })
  left.forEach(e => { if (e.isLiving()) ccVanish(e); else e.discard() })
})

ServerEvents.loaded(event => { ccRaidLoaded = false })

ServerEvents.commandRegistry(event => {
  const { commands: Commands, arguments: Arguments } = event
  let begin = (c, plan, rank, twists) => {
    let server = c.source.server, data = server.persistentData
    if (ccRaidActive(data)) return 0
    let raid = ccRaidPlan(data, Math.max(1, rank), { plan: plan, twists: twists.split(',').filter(t => CC_TWISTS[t]) })
    ccRaidBegin(server, data, raid)
    raid.wait = 20
    ccRaidAnnounce(server, raid, 'now')
    return 1
  }
  let rank = Commands.argument('rank', Arguments.INTEGER.create(event))
    .executes(c => begin(c, Arguments.WORD.getResult(c, 'plan'), Arguments.INTEGER.getResult(c, 'rank'), ''))
    .then(Commands.argument('twists', Arguments.GREEDY_STRING.create(event)).executes(c => begin(c, Arguments.WORD.getResult(c, 'plan'), Arguments.INTEGER.getResult(c, 'rank'), String(Arguments.GREEDY_STRING.getResult(c, 'twists')))))
  let camp = (c, twists) => {
    let server = c.source.server, data = server.persistentData
    if (ccRaidActive(data) || ccFighters(server).length == 0) return 0
    let raid = ccRaidPlan(data, Math.max(1, Arguments.INTEGER.getResult(c, 'rank')), { plan: 'any', twists: twists.split(',').filter(t => CC_TWISTS[t]) })
    if (!ccCampPitch(server, raid, null)) return 0
    ccRaidPut(data, raid)
    data.putInt('cc_raid_next', ccDay(server) + 1)
    ccRaidAnnounce(server, raid, 'tomorrow night')
    ccCampAnnounce(server, raid, false)
    return 1
  }
  event.register(Commands.literal('cc_raid').requires(s => s.hasPermission(2))
    .then(Commands.literal('start').then(Commands.argument('plan', Arguments.WORD.create(event)).then(rank)))
    .then(Commands.literal('camp').then(Commands.argument('rank', Arguments.INTEGER.create(event)).executes(c => camp(c, ''))
      .then(Commands.argument('twists', Arguments.GREEDY_STRING.create(event)).executes(c => camp(c, String(Arguments.GREEDY_STRING.getResult(c, 'twists')))))))
    .then(Commands.literal('end').executes(c => {
      let server = c.source.server, raid = ccRaidGet(server.persistentData)
      if (raid && !raid.on) { ccCampStrike(server, server.persistentData, raid); ccRaidPut(server.persistentData, null); ccRaidRest(server, server.persistentData); return 1 }
      if (!raid || !raid.on) return 0
      ccRaidOver(server, server.persistentData, raid, false, null)
      return 1
    }))
    .then(Commands.literal('show').executes(c => {
      let data = c.source.server.persistentData
      c.source.sendSystemMessage(Text.of('Rank ' + ccRaidRank(data) + ', next on day ' + data.getInt('cc_raid_next') + ' (today ' + ccDay(c.source.server) + '), grudges: ' + ccGrudges(data).map(g => g.name).join(', ') + ', raid: ' + data.getString('cc_raid')))
      return 1
    })))
})
