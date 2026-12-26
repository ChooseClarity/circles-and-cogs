// Circles & Cogs - Tier 3 - Steel, Sky & Infusion
// SPOILERS: recipe changes for this tier. Generated from the pack's own recipe files.

ServerEvents.recipes(event => {
  // Infusion Matrix needs a precision mechanism at its crown
  event.remove({ id: 'thaumaturge:arcane_workbench/infusion_matrix' })
  event.custom({"type": "thaumaturge:arcane_workbench_shaped", "crystals": [{"aspect": "thaumaturge:aer"}, {"aspect": "thaumaturge:ignis"}, {"aspect": "thaumaturge:terra"}, {"aspect": "thaumaturge:aqua"}, {"aspect": "thaumaturge:ordo"}, {"aspect": "thaumaturge:perditio"}], "key": {"N": {"tag": "thaumaturge:nitors"}, "S": {"item": "thaumaturge:stone_arcane_brick"}, "M": {"item": "create:precision_mechanism"}}, "pattern": ["SMS", " N ", "S S"], "research": {"entry": "thaumaturge:infusion", "stage": 1}, "result": {"count": 1, "id": "thaumaturge:infusion_matrix"}, "vis": 150}).id("thaumaturge:arcane_workbench/infusion_matrix")

  // Blast furnace output is warded with a thaumium plate
  event.remove({ id: 'tfmg:crafting/materials/blast_furnace_output' })
  event.custom({"type": "minecraft:crafting_shaped", "category": "misc", "key": {"B": {"item": "tfmg:fireproof_bricks"}, "C": {"item": "tfmg:cast_iron_pipe"}, "Q": {"tag": "c:storage_blocks/cast_iron"}, "X": {"item": "thaumaturge:plate_thaumium"}}, "pattern": ["BCB", "CQC", "BXB"], "result": {"count": 1, "id": "tfmg:blast_furnace_output"}}).id("tfmg:crafting/materials/blast_furnace_output")

  // Levitite blend needs sky-stuff: quicksoil instead of end stone powder, an ambrosium shard and an Aer crystal
  event.remove({ id: 'aeronautics:mixing/levitite_blend' })
  event.custom({"type": "create:mixing", "heat_requirement": "heated", "ingredients": [{"item": "aether:quicksoil"}, {"item": "aether:quicksoil"}, {"item": "aether:quicksoil"}, {"item": "aether:quicksoil"}, {"item": "create:zinc_nugget"}, {"item": "create:zinc_nugget"}, {"item": "aether:ambrosium_shard"}, {"type": "neoforge:components", "items": "thaumaturge:essentia_crystal", "components": {"thaumaturge:crystal_aspect": {"aspect": "thaumaturge:aer"}}}, {"type": "neoforge:tag", "amount": 500, "tag": "c:water"}], "results": [{"amount": 500, "id": "aeronautics:levitite_blend"}]}).id("aeronautics:mixing/levitite_blend")

  // Blood altar base needs thaumium OR steel (two roads)
  event.remove({ id: 'neovitae:ara_vitae' })
  event.custom({"type": "minecraft:crafting_shaped", "category": "misc", "key": {"f": {"item": "minecraft:furnace"}, "g": {"tag": "c:ingots/gold"}, "s": {"tag": "neovitae:vitae_stone"}, "T": [{"item": "thaumaturge:ingot_thaumium"}, {"item": "tfmg:steel_ingot"}]}, "pattern": ["s s", "sfs", "gTg"], "result": {"count": 1, "id": "neovitae:ara_vitae"}}).id("neovitae:ara_vitae")

  // Thaumostatic Harness: flight is braced with skyforged frames, enchanted gravitite, a precision mechanism and thaumium plates
  event.remove({ id: 'thaumaturge:infusion/thaumostatic_harness' })
  event.custom({"type": "thaumaturge:infusion", "aspects": [{"aspect": "thaumaturge:volatus", "amount": 32}, {"aspect": "thaumaturge:potentia", "amount": 32}, {"aspect": "thaumaturge:machina", "amount": 32}, {"aspect": "thaumaturge:motus", "amount": 16}], "catalyst": {"item": "minecraft:leather_chestplate"}, "components": [{"item": "kubejs:skyforged_frame"}, {"item": "aether:enchanted_gravitite"}, {"item": "thaumaturge:plate_thaumium"}, {"type": "neoforge:components", "items": "thaumaturge:essentia_crystal", "components": {"thaumaturge:crystal_aspect": {"aspect": "thaumaturge:aer"}}}, {"item": "create:precision_mechanism"}, {"type": "neoforge:components", "items": "thaumaturge:essentia_crystal", "components": {"thaumaturge:crystal_aspect": {"aspect": "thaumaturge:aer"}}}, {"item": "thaumaturge:plate_thaumium"}, {"item": "aether:enchanted_gravitite"}, {"item": "kubejs:skyforged_frame"}], "instability": 6, "research": {"entry": "thaumaturge:thaumostatic_harness"}, "result": {"id": "thaumaturge:thaumostatic_harness", "count": 1}}).id("thaumaturge:infusion/thaumostatic_harness")

  // End stone powder is milled from end stone (it had no recipe)
  event.custom({"type": "create:milling", "ingredients": [{"item": "minecraft:end_stone"}], "processing_time": 150, "results": [{"id": "aeronautics:end_stone_powder"}]}).id("circles_cogs:tier3/end_stone_powder_milling")

})
