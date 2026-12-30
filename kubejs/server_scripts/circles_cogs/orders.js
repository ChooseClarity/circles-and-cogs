// Circles & Cogs - recipe that lets the cross-area orders run without anyone standing at a machine

ServerEvents.recipes(event => {
  // A second way to make it, beside the bio-forge. Same ingredients as there: six nutrient paste decompose into the 30 nutrients it asks for.
  event.custom({
    type: 'create:mechanical_crafting',
    category: 'misc',
    accept_mirrored: false,
    show_notification: false,
    pattern: ['PHMHP', 'ORPRO', 'MHBHM', 'ORPRO', 'PHMHP'],
    key: {
      P: { item: 'biomancy:nutrient_paste' },
      H: { item: 'biomancy:hormone_secretion' },
      M: { item: 'biomancy:mineral_fragment' },
      O: { item: 'biomancy:organic_matter' },
      R: { item: 'biomancy:regenerative_fluid' },
      B: { item: 'minecraft:bone_meal' }
    },
    result: { id: 'biomancy:fertilizer', count: 1 }
  }).id('circles_cogs:orders/fertilizer_crafting')
})

// The Order Window takes the quest orders, so the grey Task Screens go. Screens that are already standing keep working.
ServerEvents.recipes(event => {
  event.remove({ output: /ftbquests:(screen_\d|task_screen_configurator)/ })
  event.shaped('circles_cogs_orders:order_window', ['WWW', 'TPT', 'AFA'], {
    W: '#minecraft:wool',
    T: '#minecraft:wooden_trapdoors',
    P: 'minecraft:paper',
    A: 'create:andesite_casing',
    F: 'create:andesite_funnel'
  }).id('circles_cogs:orders/order_window')
})
