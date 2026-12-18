// Circles & Cogs: hordes come when you finish a chapter, not on a timer.
// Finishing a chapter's closing quest wakes the dead; they arrive at the next sundown (or soon, if it is already dark).
// Undead Nights' own horde nights are off (chanceForHordeNight 0, no automatic progression).
// Quest progress is shared by an FTB team, so one completion covers everyone on it. A step only ever fires once per world.
// Hand-written, not generated.

let CC_HORDE_STEPS = {
  '7B13204011EF26DF': { step: 1, level: 1, waves: [1, 1], name: 'The Restless Dead' },            // Prologue: Blaze Rods (the old gate quest is gone)
  '503A71163D7B23D3': { step: 2, level: 2, waves: [2, 1], name: 'Rot and Bone' },                 // I: The Arcane Cog
  '16C21FAD171ABEB1': { step: 3, level: 3, waves: [3, 2], name: 'The Brainy Shamble' },           // II: The Sky Door
  '5771878C469DC9A3': { step: 4, level: 4, waves: [4, 3], name: 'The Crimson Procession' },       // III: Skyforged Frame
  '5A440961B9CBA561': { step: 5, level: 5, waves: [5, 8], name: 'Echoes from Below' },            // IV: Elven Circuitry
  '2B979F2C1FDBF24C': { step: 6, level: 5, waves: [9, 6], name: 'The Pit Opens' },                // V: Void-Laced Core
  '090E1A110B1C5AD5': { step: 7, level: 5, waves: [7, 8], name: 'Night of the Crimson Leader' }   // Capstone: the Philosopher's Stone
}
let CC_WAVE_GAP = 1800 // ticks between the first and second wave (90 s)

function ccStepInfo(step) {
  for (let k in CC_HORDE_STEPS) if (CC_HORDE_STEPS[k].step == step) return CC_HORDE_STEPS[k]
  return null
}

function ccFighters(server) {
  let out = []
  server.players.forEach(p => {
    if (String(p.level.dimension) == 'minecraft:overworld' && !p.isSpectator() && !p.isCreative()) out.push(p)
  })
  return out
}

function ccWave(server, info, hordeId) {
  let fighters = ccFighters(server)
  if (fighters.length == 0) return false
  let lead = fighters[0].username
  server.runCommandSilent('execute as ' + lead + ' run undeadnights difficulty set ' + info.level)
  server.runCommandSilent('execute as ' + lead + ' run undeadnights default_horde ' + hordeId)
  fighters.forEach(p => server.runCommandSilent('execute as ' + p.username + ' at ' + p.username + ' run undeadnights spawn_horde @s'))
  return true
}

FTBQuestsEvents.completed(event => {
  let id = String(event.object.codeString)
  let info = CC_HORDE_STEPS[id]
  if (!info) return
  let server = event.server
  let data = server.persistentData
  if (data.getInt('cc_horde_step') >= info.step) return
  data.putInt('cc_horde_step', info.step)
  data.putInt('cc_horde_pending', info.step)
  data.putLong('cc_horde_after', server.tickCount + 400)
  server.runCommandSilent('tellraw @a [{"text":"The dead heard that. ","color":"dark_red","bold":true},{"text":"' + info.name + ' will come at sundown. You cannot sleep it away.","color":"red"}]')
  server.runCommandSilent('playsound minecraft:ambient.cave master @a ~ ~ ~ 1 0.6')
})

ServerEvents.tick(event => {
  let server = event.server
  if (server.tickCount % 100 != 0) return
  let data = server.persistentData
  let step = data.getInt('cc_horde_pending')
  if (step <= 0) return
  let ow = server.overworld()
  let wait = data.getLong('cc_horde_after') - server.tickCount
  if (wait > 0 && wait <= 400) return // a short warning before they come (a restart clears it)
  let t = ow.dayTime() % 24000
  if (t < 12000 || t > 22500) return
  let info = ccStepInfo(step)
  if (!info) { data.putInt('cc_horde_pending', 0); return }
  if (!ccWave(server, info, info.waves[0])) return // nobody in the overworld yet: keep waiting
  data.putInt('cc_horde_pending', 0)
  server.runCommandSilent('title @a title {"text":"' + info.name + '","color":"dark_red"}')
  server.runCommandSilent('title @a subtitle {"text":"The dead are here","color":"red"}')
  server.scheduleInTicks(CC_WAVE_GAP, () => {
    ccWave(server, info, info.waves[1])
    server.runCommandSilent('tellraw @a {"text":"A second wave is coming.","color":"red"}')
  })
})

// no sleeping through a horde that is on its way
BlockEvents.rightClicked(event => {
  if (event.server.persistentData.getInt('cc_horde_pending') <= 0) return
  if (!event.block.hasTag('minecraft:beds')) return
  event.player.setStatusMessage(Text.red('The dead are coming tonight. You cannot sleep.'))
  event.cancel()
})
