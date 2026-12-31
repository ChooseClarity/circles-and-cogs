// Circles & Cogs - recipes that use what the late bosses drop. The drops are in data/*/loot_table/entities.

ServerEvents.recipes(event => {
  // The voidrium chestplate is smithed with the shackle in place of the template
  event.remove({ id: 'the_deep_void:voidrium_chestplate' })
  event.custom({
    type: 'minecraft:smithing_transform',
    template: { item: 'kubejs:wardens_shackle' },
    base: { item: 'the_deep_void:dark_steel_onyx_chestplate' },
    addition: { item: 'the_deep_void:voidrium_alloy' },
    result: { id: 'the_deep_void:voidrium_chestplate', count: 1 }
  }).id('the_deep_void:voidrium_chestplate')

  // Mirror Gates take a Star of Lang instead of an ender pearl. They only work in pairs, so one star makes both.
  event.remove({ id: 'create_thaumaturgy:infusion/mirror_gate' })
  event.custom({
    type: 'thaumaturge:infusion',
    instability: 6,
    result: { id: 'create_thaumaturgy:mirror_gate', count: 2 },
    research: { entry: 'create_thaumaturgy:mirror_gate' },
    catalyst: { item: 'thaumaturge:mirror' },
    components: [
      { item: 'thaumaturge:plate_void' },
      { tag: 'c:plates/brass' },
      { item: 'create:railway_casing' },
      { item: 'thaumaturge:plate_void' },
      { tag: 'c:plates/brass' },
      { item: 'infinity:star_of_lang' },
      { item: 'create_riftborne:spatial_lens' }
    ],
    aspects: [
      { aspect: 'thaumaturge:motus', amount: 50 },
      { aspect: 'thaumaturge:permutatio', amount: 50 },
      { aspect: 'thaumaturge:alienis', amount: 25 }
    ]
  }).id('create_thaumaturgy:infusion/mirror_gate')
})
