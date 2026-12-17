// Circles & Cogs: loot crates from kills.
// FTB Quests' own mob drops treat every dying mob as a boss (it checks whether the corpse could use a portal),
// so a chicken rolled the boss table. Those drops are off (every crate weight is 0); crates drop from here instead.
// Hand-written, not generated.

let CC_CRATE_BOSSES = [
  'minecraft:wither', 'minecraft:ender_dragon', 'minecraft:warden', 'minecraft:elder_guardian',
  'botania:doppleganger', 'thaumaturge:cultist_leader', 'thaumaturge:giant_brainy_zombie', 'thaumaturge:eldritch_warden',
  'thaumaturge:eldritch_golem', 'thaumaturge:taintacle_giant', 'aether:slider', 'aether:valkyrie_queen', 'aether:sun_spirit',
  'the_deep_void:executioner', 'the_deep_void:gravekeeper', 'deeperdarker:stalker', 'friendsandfoes:wildfire',
  'thaumaturgicconcilium:vengeful_golem'
]
let CC_HORDE_CHANCE = 0.05   // Undead Nights horde mobs
let CC_MONSTER_CHANCE = 0.015 // any other hostile mob

function ccCrate(id) {
  return Item.of('ftbquests:lootcrate[ftbquests:loot_crate="' + id + '"]')
}

EntityEvents.death(event => {
  let mob = event.entity
  let player = event.source.player
  if (!player || mob.isPlayer()) return
  let type = String(mob.type)
  if (CC_CRATE_BOSSES.indexOf(type) >= 0 || mob.maxHealth >= 250) {
    mob.block.popItem(ccCrate('relic_coffer'))
    return
  }
  if (!mob.isMonster()) return
  let chance = type.indexOf('undeadnights:') == 0 ? CC_HORDE_CHANCE : CC_MONSTER_CHANCE
  if (Math.random() < chance) mob.block.popItem(ccCrate('horde_spoils'))
})
