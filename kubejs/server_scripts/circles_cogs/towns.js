// The board a player founds a town with, at the far end of a railway.
ServerEvents.recipes(event => {
  event.custom({
    type: 'create:mechanical_crafting',
    accept_mirrored: true,
    category: 'misc',
    pattern: ['PPPP', 'PDDP', 'LBRL'],
    key: {
      P: { item: 'minecraft:dark_oak_planks' },
      D: { item: 'create:display_board' },
      L: { item: 'minecraft:dark_oak_log' },
      B: { item: 'minecraft:bell' },
      R: { item: 'create:railway_casing' }
    },
    result: { id: 'circles_cogs_halts:freight_board', count: 1 }
  }).id('circles_cogs:freight_board')
})
