// Circles & Cogs - second recipes unlocked by the pack's own research
// Generated from the research tree plan; regenerate rather than hand-editing.

ServerEvents.recipes(event => {
  // Tempered at the Bench
  event.custom({"type": "thaumaturge:arcane_workbench_shaped", "vis": 20, "crystals": [], "pattern": [" C ", "CPC", " C "], "key": {"C": {"item": "kubejs:arcane_cog"}, "P": {"item": "botania:mana_pearl"}}, "research": {"entry": "circles_cogs:tempered_gears"}, "result": {"count": 4, "id": "kubejs:mana_gear"}}).id("circles_cogs:research/tempered_gears")

  // Sure Mechanisms
  event.custom({"type": "thaumaturge:crucible", "catalyst": {"item": "create:golden_sheet"}, "aspects": [{"aspect": "thaumaturge:machina", "amount": 16}, {"aspect": "thaumaturge:motus", "amount": 8}, {"aspect": "thaumaturge:ordo", "amount": 8}], "research": {"entry": "circles_cogs:sure_mechanisms"}, "result": {"count": 1, "id": "create:precision_mechanism"}}).id("circles_cogs:research/sure_mechanisms")

  // Glyphs in Solution
  event.custom({"type": "thaumaturge:crucible", "catalyst": {"item": "create:brass_sheet"}, "aspects": [{"aspect": "thaumaturge:ordo", "amount": 10}, {"aspect": "thaumaturge:praecantatio", "amount": 8}], "research": {"entry": "circles_cogs:glyphwork"}, "result": {"count": 2, "id": "kubejs:glyphed_plate"}}).id("circles_cogs:research/glyphwork")

  // Bottled Storms
  event.custom({"type": "thaumaturge:arcane_workbench_shaped", "vis": 15, "crystals": [{"aspect": "thaumaturge:aer", "amount": 1}, {"aspect": "thaumaturge:ignis", "amount": 1}], "pattern": ["W", "S", "W"], "key": {"W": {"item": "create_new_age:copper_wire"}, "S": {"item": "create_new_age:overcharged_iron_sheet"}}, "research": {"entry": "circles_cogs:bottled_storms"}, "result": {"count": 1, "id": "kubejs:vis_capacitor"}}).id("circles_cogs:research/bottled_storms")

  // Rations for a Blaze
  event.custom({"type": "thaumaturge:crucible", "catalyst": {"item": "create:cinder_flour"}, "aspects": [{"aspect": "thaumaturge:ignis", "amount": 12}, {"aspect": "thaumaturge:potentia", "amount": 6}], "research": {"entry": "circles_cogs:blaze_rations"}, "result": {"count": 1, "id": "create:blaze_cake"}}).id("circles_cogs:research/blaze_rations")

  // Memory You Can Hold
  event.custom({"type": "thaumaturge:crucible", "catalyst": {"item": "minecraft:gold_nugget"}, "aspects": [{"aspect": "thaumaturge:cognitio", "amount": 8}], "research": {"entry": "circles_cogs:liquid_memory"}, "result": {"count": 3, "id": "create:experience_nugget"}}).id("circles_cogs:research/liquid_memory")

  // Echoes on Demand
  event.custom({"type": "thaumaturge:crucible", "catalyst": {"item": "minecraft:amethyst_shard"}, "aspects": [{"aspect": "thaumaturge:sensus", "amount": 16}, {"aspect": "thaumaturge:tenebrae", "amount": 16}], "research": {"entry": "circles_cogs:deep_echoes"}, "result": {"count": 1, "id": "minecraft:echo_shard"}}).id("circles_cogs:research/deep_echoes")

  // Feeding the Machines
  event.custom({"type": "thaumaturge:crucible", "catalyst": {"item": "minecraft:rotten_flesh"}, "aspects": [{"aspect": "thaumaturge:victus", "amount": 8}, {"aspect": "thaumaturge:herba", "amount": 8}], "research": {"entry": "circles_cogs:machine_feed"}, "result": {"count": 2, "id": "biomancy:nutrient_paste"}}).id("circles_cogs:research/machine_feed")

  // Changeable Things
  event.custom({"type": "thaumaturge:crucible", "catalyst": {"item": "witchery:mandrake_root"}, "aspects": [{"aspect": "thaumaturge:permutatio", "amount": 12}, {"aspect": "thaumaturge:herba", "amount": 12}], "research": {"entry": "circles_cogs:changeable_things"}, "result": {"count": 2, "id": "witchery:mutandis"}}).id("circles_cogs:research/changeable_things")

  // Food for Flowers
  event.custom({"type": "thaumaturge:crucible", "catalyst": {"item": "minecraft:bone_meal"}, "aspects": [{"aspect": "thaumaturge:herba", "amount": 6}, {"aspect": "thaumaturge:victus", "amount": 3}], "research": {"entry": "circles_cogs:flower_food"}, "result": {"count": 2, "id": "botania:fertilizer"}}).id("circles_cogs:research/flower_food")

  // On Potatoes
  event.custom({"type": "thaumaturge:crucible", "catalyst": {"item": "minecraft:potato"}, "aspects": [{"aspect": "thaumaturge:praecantatio", "amount": 8}, {"aspect": "thaumaturge:spiritus", "amount": 4}], "research": {"entry": "circles_cogs:on_potatoes"}, "result": {"count": 1, "id": "botania:tiny_potato"}}).id("circles_cogs:research/on_potatoes")

  // Quickened Gel
  event.custom({"type": "thaumaturge:crucible", "catalyst": {"item": "biomancy:flesh_bits"}, "aspects": [{"aspect": "thaumaturge:victus", "amount": 16}, {"aspect": "thaumaturge:praecantatio", "amount": 8}, {"aspect": "thaumaturge:bestia", "amount": 8}], "research": {"entry": "circles_cogs:quickened_gel"}, "result": {"count": 1, "id": "kubejs:vital_gel"}}).id("circles_cogs:research/quickened_gel")

  // Hexes Without an Oven
  event.custom({"type": "thaumaturge:crucible", "catalyst": {"item": "create:iron_sheet"}, "aspects": [{"aspect": "thaumaturge:mortuus", "amount": 8}, {"aspect": "thaumaturge:praecantatio", "amount": 8}], "research": {"entry": "circles_cogs:cold_hexes"}, "result": {"count": 1, "id": "kubejs:hex_plate"}}).id("circles_cogs:research/cold_hexes")

  // Blood in Bulk
  event.custom({"type": "thaumaturge:infusion", "catalyst": {"item": "tfmg:steel_block"}, "aspects": [{"aspect": "thaumaturge:victus", "amount": 48}, {"aspect": "thaumaturge:metallum", "amount": 24}, {"aspect": "thaumaturge:praemunio", "amount": 16}], "instability": 4, "components": [{"item": "witchery:bottle_of_blood"}, {"item": "witchery:bottle_of_blood"}, {"item": "witchery:bottle_of_blood"}, {"item": "witchery:bottle_of_blood"}], "research": {"entry": "circles_cogs:blood_in_bulk"}, "result": {"count": 9, "id": "kubejs:sanguine_ingot"}}).id("circles_cogs:research/blood_in_bulk")

  // Frames in Pairs
  event.custom({"type": "thaumaturge:infusion", "catalyst": {"item": "simulated:gyroscopic_mechanism"}, "aspects": [{"aspect": "thaumaturge:volatus", "amount": 32}, {"aspect": "thaumaturge:aer", "amount": 32}, {"aspect": "thaumaturge:machina", "amount": 16}], "instability": 3, "components": [{"item": "aether:zanite_gemstone"}, {"item": "aeronautics:levitite"}, {"item": "aether:zanite_gemstone"}, {"item": "aeronautics:levitite"}, {"item": "aether:zanite_gemstone"}, {"item": "aeronautics:levitite"}, {"item": "aether:zanite_gemstone"}, {"item": "aeronautics:levitite"}], "research": {"entry": "circles_cogs:twin_frames"}, "result": {"count": 4, "id": "kubejs:skyforged_frame"}}).id("circles_cogs:research/twin_frames")

  // A Private Trade
  event.custom({"type": "thaumaturge:infusion", "catalyst": {"item": "create_new_age:copper_circuit"}, "aspects": [{"aspect": "thaumaturge:machina", "amount": 24}, {"aspect": "thaumaturge:praecantatio", "amount": 24}, {"aspect": "thaumaturge:permutatio", "amount": 16}], "instability": 3, "components": [{"item": "botania:mana_pearl"}, {"item": "botania:pixie_dust"}, {"item": "botania:pixie_dust"}], "research": {"entry": "circles_cogs:private_trade"}, "result": {"count": 2, "id": "kubejs:elven_circuit"}}).id("circles_cogs:research/private_trade")

})
