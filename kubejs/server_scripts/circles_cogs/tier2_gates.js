// Circles & Cogs - Tier 2 - Brass & Runes
// SPOILERS: recipe changes for this tier. Generated from the pack's own recipe files.

ServerEvents.recipes(event => {
  // Runic Altar is braced with a glyphed plate
  event.remove({ id: 'botania:runic_altar' })
  event.custom({"type": "minecraft:crafting_shaped", "category": "misc", "key": {"P": {"item": "botania:mana_pearl"}, "S": {"item": "botania:livingrock"}, "B": {"item": "kubejs:glyphed_plate"}}, "pattern": ["SBS", "SPS"], "result": {"count": 1, "id": "botania:runic_altar"}}).id("botania:runic_altar")

  // Runic Altar is braced with a glyphed plate
  event.remove({ id: 'botania:runic_altar_alt' })
  event.custom({"type": "minecraft:crafting_shaped", "category": "misc", "key": {"P": {"tag": "botania:mana_diamond_gems"}, "S": {"item": "botania:livingrock"}, "B": {"item": "kubejs:glyphed_plate"}}, "pattern": ["SBS", "SPS"], "result": {"count": 1, "id": "botania:runic_altar"}}).id("botania:runic_altar_alt")

  // Precision Mechanism: one deploy step dusts it with mana powder
  event.remove({ id: 'create:sequenced_assembly/precision_mechanism' })
  event.custom({"type": "create:sequenced_assembly", "ingredient": {"tag": "c:plates/gold"}, "loops": 5, "results": [{"chance": 120.0, "id": "create:precision_mechanism"}, {"chance": 8.0, "id": "create:golden_sheet"}, {"chance": 8.0, "id": "create:andesite_alloy"}, {"chance": 5.0, "id": "create:cogwheel"}, {"chance": 3.0, "id": "minecraft:gold_nugget"}, {"chance": 2.0, "id": "create:shaft"}, {"chance": 2.0, "id": "create:crushed_raw_gold"}, {"id": "minecraft:iron_ingot"}, {"id": "minecraft:clock"}], "sequence": [{"type": "create:deploying", "ingredients": [{"item": "create:incomplete_precision_mechanism"}, {"item": "create:cogwheel"}], "results": [{"id": "create:incomplete_precision_mechanism"}]}, {"type": "create:deploying", "ingredients": [{"item": "create:incomplete_precision_mechanism"}, {"item": "create:large_cogwheel"}], "results": [{"id": "create:incomplete_precision_mechanism"}]}, {"type": "create:deploying", "ingredients": [{"item": "create:incomplete_precision_mechanism"}, {"item": "botania:mana_powder"}], "results": [{"id": "create:incomplete_precision_mechanism"}]}, {"type": "create:deploying", "ingredients": [{"item": "create:incomplete_precision_mechanism"}, {"tag": "c:nuggets/iron"}], "results": [{"id": "create:incomplete_precision_mechanism"}]}], "transitional_item": {"id": "create:incomplete_precision_mechanism"}}).id("create:sequenced_assembly/precision_mechanism")

  // Distillery is plumbed with a Create fluid pipe
  event.remove({ id: 'witchery:distillery' })
  event.custom({"type": "minecraft:crafting_shaped", "category": "misc", "key": {"A": {"item": "witchery:attuned_stone"}, "G": {"item": "minecraft:gold_ingot"}, "I": {"item": "minecraft:iron_ingot"}, "J": {"item": "witchery:jar"}, "P": {"item": "create:fluid_pipe"}}, "pattern": ["JIJ", "IPI", "GAG"], "result": {"count": 1, "id": "witchery:distillery"}}).id("witchery:distillery")

  // Generator coils are wound around manasteel
  event.remove({ id: 'create_new_age:shaped/generator_coil' })
  event.custom({"type": "minecraft:crafting_shaped", "category": "misc", "key": {"A": {"item": "create:andesite_alloy_block"}, "C": {"tag": "c:ingots/copper"}, "M": {"item": "botania:manasteel_ingot"}}, "pattern": ["CMC", "CAC", "CMC"], "result": {"count": 1, "id": "create_new_age:generator_coil"}}).id("create_new_age:shaped/generator_coil")

})
