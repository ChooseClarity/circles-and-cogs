// A new world starts with the Great Cog standing near the spawn. In an older one a player builds it, from this.
ServerEvents.recipes(event => {
  event.shaped('circles_cogs_wheel:great_cog', ['BCB', 'CAC', 'BCB'], {
    B: 'minecraft:mossy_stone_bricks',
    C: 'create:large_cogwheel',
    A: 'minecraft:amethyst_block'
  }).id('circles_cogs:great_cog')
})
