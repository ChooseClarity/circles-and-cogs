// Circles & Cogs - Create Riftborne in the void tier. SPOILERS.
// Each change puts one part of another mod into a recipe that was there already.

ServerEvents.recipes(event => {
  const item = id => ({ item: id })
  const swap = (id, json) => { event.remove({ id: id }); event.custom(json).id(id) }

  // Resonance Coil: pressed together quiet, then charged
  event.custom({
    type: 'create:compacting',
    ingredients: [item('create:polished_rose_quartz'), item('create_riftborne:unstable_noctite_ingot'), item('create:brass_sheet')],
    results: [{ id: 'kubejs:quiet_coil' }]
  }).id('circles_cogs:riftborne/quiet_coil')
  swap('create_riftborne:resonance_coil', {
    type: 'create_new_age:energising', energy_needed: 10000,
    ingredients: [item('kubejs:quiet_coil')], results: [{ id: 'create_riftborne:resonance_coil' }]
  })

  // Spatial Lens: a warp lens in a noctite frame
  swap('create_riftborne:spatial_lens', {
    type: 'minecraft:crafting_shaped', category: 'misc', pattern: ['IEI', 'GRG'],
    key: { I: item('create_riftborne:noctite_ingot'), E: item('botania:lens_warp'), G: item('minecraft:glass'), R: item('create:polished_rose_quartz') },
    result: { id: 'create_riftborne:spatial_lens', count: 1 }
  })

  // Rift Heart: infused around a void-laced core
  swap('create_riftborne:rift_heart', {
    type: 'thaumaturge:infusion', instability: 5, research: { entry: 'circles_cogs:void_core' },
    catalyst: item('kubejs:void_core'),
    components: ['phase_catalyst', 'noctite_ingot', 'spatial_lens', 'noctite_ingot', 'phase_catalyst', 'noctite_ingot'].map(i => item('create_riftborne:' + i)).concat([item('minecraft:netherite_ingot'), item('create_riftborne:noctite_ingot')]),
    aspects: [{ aspect: 'thaumaturge:motus', amount: 48 }, { aspect: 'thaumaturge:alienis', amount: 32 }, { aspect: 'thaumaturge:permutatio', amount: 32 }, { aspect: 'thaumaturge:vacuos', amount: 16 }],
    result: { id: 'create_riftborne:rift_heart', count: 1 }
  })

  // The short way to phase fluid opens after the first trip into the Rift
  swap('create_riftborne:mixing/stabilized_phase_fluid_from_lava', {
    type: 'create:mixing', heat_requirement: 'superheated',
    ingredients: [item('create_riftborne:noctite_ingot'), item('create_riftborne:corrupted_shard'), { type: 'neoforge:single', amount: 500, fluid: 'minecraft:lava' }],
    results: [{ amount: 1000, id: 'create_riftborne:stabilized_phase_fluid' }]
  })

  // A.P.E.X. Controller: vis holds the anomaly
  swap('create_riftborne:apex_controller', {
    type: 'minecraft:crafting_shaped', category: 'misc', pattern: ['PEP', 'MCM', 'SNS'],
    key: {
      P: item('create:precision_mechanism'), E: item('kubejs:vis_capacitor'), M: [item('create:speedometer'), item('create:stressometer')],
      C: item('create_riftborne:corrupted_shard'), S: item('create:sturdy_sheet'), N: item('create_riftborne:noctite_casing')
    },
    result: { id: 'create_riftborne:apex_controller', count: 1 }
  })

  // A.P.E.X. Nexus: stands on dark matter
  swap('create_riftborne:mechanical_crafting/apex_nexus', {
    type: 'create:mechanical_crafting', accept_mirrored: true, category: 'misc', pattern: [' ILI ', 'ISXSI', 'WAHAW', 'UCGCU', ' DDD '],
    key: {
      I: item('create_riftborne:noctite_ingot'), L: item('simulated:laser_pointer'), S: item('create_riftborne:stasis_field'), X: item('create_riftborne:rift_ichor_chunk'),
      W: item('simulated:rope_winch'), A: item('create_riftborne:apex_glass'), H: item('create_riftborne:rift_heart'), U: item('create:sturdy_sheet'),
      C: item('create_riftborne:corrupted_shard'), G: item('simulated:gyroscopic_mechanism'), D: item('projecte:dark_matter')
    },
    result: { id: 'create_riftborne:apex_nexus', count: 1 }
  })

  // One part of another mod in each machine that does the same kind of thing
  const shaped = (name, pattern, key, count) => swap('create_riftborne:' + name, {
    type: 'minecraft:crafting_shaped', category: 'misc', pattern: pattern, key: key, result: { id: 'create_riftborne:' + name, count: count || 1 }
  })
  const casing = item('create_riftborne:noctite_casing'), ingot = item('create_riftborne:noctite_ingot'), coil = item('create_riftborne:resonance_coil')
  const lens = item('create_riftborne:spatial_lens'), tank = item('create_riftborne:phase_fluid_tank'), copper = item('create:copper_sheet')
  const sturdy = item('create:sturdy_sheet'), transmitter = item('create:transmitter')

  shaped('hover_drive', ['CTC', 'NRN', ' L '], { C: copper, T: item('create:fluid_tank'), N: ingot, R: coil, L: item('aeronautics:levitite') })
  shaped('gravity_field', ['OSO', 'RGR', 'CFC'], { O: sturdy, S: copper, R: coil, G: item('aether:enchanted_gravitite'), C: casing, F: tank })
  shaped('stasis_field', ['LLL', 'RSR', 'CFC'], { L: lens, R: coil, S: item('thaumaturge:amber_block'), C: casing, F: tank })
  shaped('repulsor_field', ['RPR', 'LBL', 'CFC'], { R: coil, P: item('create_riftborne:phase_catalyst'), L: lens, B: item('botania:daffomill'), C: casing, F: tank })
  shaped('item_slipgate', ['TLT', 'RCR', 'IFI'], { T: transmitter, L: lens, R: coil, C: item('thaumaturge:mirror'), I: ingot, F: tank })
  shaped('rift_anchor', ['ITI', 'RLR', 'IBI'], { I: ingot, T: item('witchery:waystone'), R: coil, L: lens, B: casing })
  shaped('rift_engine_stabilizer', ['CSC', 'IRI', 'CSC'], { C: casing, S: item('kubejs:skyforged_frame'), I: ingot, R: coil })
  shaped('rift_engine_console', ['GTG', 'RNR', 'CSC'], { G: item('minecraft:glass'), T: transmitter, R: item('minecraft:redstone'), N: coil, C: casing, S: item('kubejs:elven_circuit') })
  shaped('apex_nexus_relay', ['ITI', 'XLX', 'INI'], { I: ingot, T: transmitter, X: item('create_riftborne:rift_ichor_chunk'), L: item('create_new_age:overcharged_diamond'), N: casing })

  // Skitter: elastic fibers in the hips
  swap('create_riftborne:mechanical_crafting/packed_skitter', {
    type: 'create:mechanical_crafting', accept_mirrored: true, category: 'misc', pattern: [' BVB ', 'SNANS', 'ETHKE', 'MDODC', ' RPY '],
    key: {
      B: item('create:brass_sheet'), V: item('aeronautics:steam_vent'), S: item('biomancy:elastic_fibers'), A: item('simulated:auger_shaft'), E: item('simulated:engine_assembly'),
      T: item('create:fluid_tank'), H: item('create_riftborne:rift_heart'), K: item('create:item_vault'), M: item('create:stressometer'), D: item('create:item_hatch'),
      O: item('simulated:auger_cog'), C: item('create:cogwheel'), N: ingot, R: transmitter, P: { tag: 'create_riftborne:portable_engines' }, Y: item('simulated:gyroscopic_mechanism')
    },
    result: { id: 'create_riftborne:packed_skitter', count: 1 }
  })

  // The Nexus makes what bosses drop, instead of what ProjectE sells
  event.remove({ type: 'create_riftborne:nexus_conversion' })
  const nexus = (from, to, count) => event.custom({ type: 'create_riftborne:nexus_conversion', input: item(from), output: { id: to, count: count || 1 } })
    .id('circles_cogs:nexus/' + to.split(':')[1])
  nexus('minecraft:echo_shard', 'the_deep_void:soul_shard', 2)
  nexus('minecraft:chain', 'kubejs:wardens_shackle')
  nexus('minecraft:sunflower', 'kubejs:sunheart')
  nexus('minecraft:firework_star', 'infinity:star_of_lang')
  nexus('minecraft:sculk_catalyst', 'deeperdarker:heart_of_the_deep')
  nexus('minecraft:spider_eye', 'iceandfire:hydra_heart')
  nexus('minecraft:egg', 'minecraft:dragon_egg')
})
