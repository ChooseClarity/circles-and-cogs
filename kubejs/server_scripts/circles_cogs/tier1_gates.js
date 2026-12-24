// Circles & Cogs - Tier 1 - The Spark
// SPOILERS: recipe changes for this tier. Generated from the pack's own recipe files.

ServerEvents.recipes(event => {
  // Mincer: a iron ore block gives 2 raw iron, level with melting the block
  event.remove({ id: 'farm_and_charm:mincer/raw_iron_from_deepslate_iron_ore' })
  event.remove({ id: 'farm_and_charm:mincer/raw_iron_from_iron_ore' })
  event.custom({"type": "farm_and_charm:mincer", "recipe_type": "METAL", "ingredient": {"tag": "c:ores/iron"}, "result": {"id": "minecraft:raw_iron", "count": 2}, "experience": 0.2}).id("farm_and_charm:mincer/raw_iron_from_deepslate_iron_ore")

  // Mincer: a gold ore block gives 2 raw gold, level with melting the block
  event.remove({ id: 'farm_and_charm:mincer/raw_gold_from_deepslate_gold_ore' })
  event.remove({ id: 'farm_and_charm:mincer/raw_gold_from_gold_ore' })
  event.custom({"type": "farm_and_charm:mincer", "recipe_type": "METAL", "ingredient": {"tag": "c:ores/gold"}, "result": {"id": "minecraft:raw_gold", "count": 2}, "experience": 0.2}).id("farm_and_charm:mincer/raw_gold_from_deepslate_gold_ore")

  // Mincer: a copper ore block gives 4 raw copper, level with melting the block
  event.remove({ id: 'farm_and_charm:mincer/raw_copper_from_copper_ore' })
  event.remove({ id: 'farm_and_charm:mincer/raw_copper_from_deepslate_copper_ore' })
  event.custom({"type": "farm_and_charm:mincer", "recipe_type": "METAL", "ingredient": {"tag": "c:ores/copper"}, "result": {"id": "minecraft:raw_copper", "count": 4}, "experience": 0.2}).id("farm_and_charm:mincer/raw_copper_from_copper_ore")

  // Jabuticaba planks no longer cut back into branches (planks -> branch -> 3 planks was a free loop)
  event.remove({ id: 'sawmill:netherexotics_jabuticaba_branch_empty_1' })

  // Mincer: stone gives one cobblestone, so smelting it back is not a gain
  event.remove({ id: 'farm_and_charm:mincer/cobblestone' })
  event.custom({"type": "farm_and_charm:mincer", "recipe_type": "STONE", "ingredient": {"item": "minecraft:stone"}, "result": {"id": "minecraft:cobblestone", "count": 1}, "experience": 0.2}).id("farm_and_charm:mincer/cobblestone")

  // Crucible: dust a Create Basin instead of a cauldron
  event.remove({ id: 'thaumaturge:dust_trigger/cauldron_to_crucible' })
  event.custom({"type": "thaumaturge:dust_trigger_simple", "research": {"entry": "thaumaturge:unlock_alchemy", "stage": 0}, "result": {"count": 1, "id": "thaumaturge:crucible"}, "target": "create:basin"}).id("thaumaturge:dust_trigger/cauldron_to_crucible")

  // Brass: copper and zinc mix molten with a pinch of Salis Mundus, then cast (batched so salis is not a bottleneck)
  event.remove({ id: 'create:mixing/brass_ingot' })
  event.custom({"type": "create:mixing", "heat_requirement": "heated", "ingredients": [{"tag": "c:ingots/copper"}, {"tag": "c:ingots/copper"}, {"tag": "c:ingots/copper"}, {"tag": "c:ingots/copper"}, {"tag": "c:ingots/zinc"}, {"tag": "c:ingots/zinc"}, {"tag": "c:ingots/zinc"}, {"tag": "c:ingots/zinc"}, {"item": "thaumaturge:salis_mundus"}], "results": [{"amount": 720, "id": "blazinghot:molten_brass"}]}).id("create:mixing/brass_ingot")

  // Blazing Hot molten brass also needs salis (8 ingots worth, as much as a basin holds)
  event.remove({ id: 'blazinghot:mixing/molten_brass' })
  event.custom({"type": "create:mixing", "heat_requirement": "heated", "ingredients": [{"type": "neoforge:tag", "amount": 360, "tag": "c:molten_copper"}, {"type": "neoforge:tag", "amount": 360, "tag": "c:molten_zinc"}, {"item": "thaumaturge:salis_mundus"}], "results": [{"amount": 720, "id": "blazinghot:molten_brass"}]}).id("blazinghot:mixing/molten_brass")

})
