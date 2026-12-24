// Circles & Cogs - ways to get items that quests need and that no loaded recipe or drop gives
ServerEvents.recipes(event => {
  const crystal = aspect => ({ type: 'neoforge:components', items: 'thaumaturge:essentia_crystal', components: { 'thaumaturge:crystal_aspect': { aspect: aspect } } })

  // Forsaken Magic drops sins as vice crystals and turns shards into crystals, but the sin foci take a real shard and only wrath shards drop
  const SINS = { envy: 'forsakenmagic:invidia', lust: 'forsakenmagic:luxuria', gluttony: 'forsakenmagic:gula', sloth: 'forsakenmagic:desidia', pride: 'forsakenmagic:superbia', greed: 'thaumaturge:desiderium' }
  Object.keys(SINS).forEach(sin => {
    event.custom({ type: 'minecraft:crafting_shapeless', category: 'misc', ingredients: [crystal(SINS[sin])], result: { id: 'forsakenmagic:' + sin + '_shard', count: 1 } })
      .id('circles_cogs:dead_ends/' + sin + '_shard')
  })

  // The bound djinni's only recipe is an Occultism ritual, and Occultism is not in the pack
  const greed = [crystal('thaumaturge:desiderium'), { item: 'forsakenmagic:greed_shard' }]
  const wrath = [crystal('forsakenmagic:ira'), { item: 'forsakenmagic:wrath_shard' }]
  event.custom({
    type: 'thaumaturge:infusion', instability: 6, research: { entry: 'forsakenmagic:wrath_cage' },
    catalyst: { item: 'thaumaturge:jar_normal' },
    components: [greed, { item: 'minecraft:soul_sand' }, wrath, { item: 'minecraft:hopper' }, greed, { item: 'minecraft:soul_sand' }, wrath, { item: 'minecraft:gold_ingot' }],
    aspects: [{ aspect: 'thaumaturge:desiderium', amount: 32 }, { aspect: 'thaumaturge:spiritus', amount: 32 }, { aspect: 'thaumaturge:praecantatio', amount: 16 }],
    result: { id: 'forsakenmagic:bound_djinni', count: 1 }
  }).id('circles_cogs:dead_ends/bound_djinni')
})
