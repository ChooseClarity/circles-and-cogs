// Circles & Cogs - horde trophies and the horde bell (startup: needs a full game restart)
// What each one does is in server_scripts/circles_cogs/trophies.js; who gets one is in hordes_by_finale.js.
// Worn trophies go in the trophy slots (data/circles_cogs/curios) by the item tag curios:trophy.

StartupEvents.registry('item', event => {
  const CurioModifiers = Java.loadClass('top.theillusivec4.curios.api.CurioAttributeModifiers')
  const Modifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
  const Operation = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
  const curioData = Java.loadClass('top.theillusivec4.curios.common.CuriosRegistry').CURIO_ATTRIBUTE_MODIFIERS.get()

  // [id, name, horde it comes from, attributes while worn (or null)]
  let trophies = [
    ['banked_coal', 'Banked Coal', 'The Ashen March'],
    ['punch_card', 'Punch Card', 'The Night Shift'],
    ['valkyries_tether', "Valkyrie's Tether", 'What Fell Through'],
    ['crimson_votive', 'Crimson Votive', 'The Crimson Procession'],
    ['huntsmans_horn', "Huntsman's Horn", 'The Wild Hunt'],
    ['gravekeepers_key', "Gravekeeper's Key", 'The Pit Opens'],
    ['refused_exchange', 'Refused Exchange', 'The Failed Exchanges'],
    ['skimming_ladle', 'Skimming Ladle', 'What Boiled Over'],
    ['fixed_point', 'Fixed Point', 'Instability', { 'generic.knockback_resistance': 1, 'generic.explosion_knockback_resistance': 1, 'generic.movement_efficiency': 1 }],
    ['ninth_part', 'Ninth Part', 'Nine by Nine'],
    ['interchangeable_part', 'Interchangeable Part', 'Mass Production'],
    ['thralls_cup', "Thrall's Cup", 'The Price'],
    ['spare_heart', 'Spare Heart', 'Rejected Drafts', { 'generic.max_health': 6 }],
    ['stolen_payroll', 'Stolen Payroll', 'The Great Train Robbery'],
    ['way_back', 'The Way Back', 'What You Dreamt'],
    ['heirless_pearl', 'Heirless Pearl', 'The Empty Throne'],
    ['door_ajar', 'Door Ajar', 'The Door Left Open', { 'player.block_interaction_range': 3, 'player.entity_interaction_range': 1.5 }]
  ]
  trophies.forEach(t => {
    let item = event.create('trophy_' + t[0]).displayName(t[1]).rarity('rare').unstackable().fireResistant()
    item.tooltip(Text.darkRed(t[2]))
    if (!t[3]) return
    let worn = CurioModifiers.EMPTY
    for (let a in t[3]) worn = worn.withModifierAdded('minecraft:' + a, new Modifier('kubejs:trophy_' + t[0] + '/' + a, t[3][a], Operation.ADD_VALUE), 'trophy')
    item.component(curioData, worn)
  })
  event.create('horde_bell').displayName('Horde Bell').rarity('uncommon').unstackable()
})
