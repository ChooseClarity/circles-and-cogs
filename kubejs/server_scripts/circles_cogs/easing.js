// Circles & Cogs - Easing - later tiers make earlier steps cheaper
// SPOILERS: recipe changes for this tier. Generated from the pack's own recipe files.

ServerEvents.recipes(event => {
  // T3+: superheated mixing makes molten brass from ingots without salis
  event.custom({"type": "create:mixing", "heat_requirement": "superheated", "ingredients": [{"tag": "c:ingots/copper"}, {"tag": "c:ingots/zinc"}], "results": [{"amount": 180, "id": "blazinghot:molten_brass"}]}).id("circles_cogs:easing/brass_superheated")

  // T3+: superheated molten brass without salis
  event.custom({"type": "create:mixing", "heat_requirement": "superheated", "ingredients": [{"type": "neoforge:tag", "amount": 90, "tag": "c:molten_copper"}, {"type": "neoforge:tag", "amount": 90, "tag": "c:molten_zinc"}], "results": [{"amount": 180, "id": "blazinghot:molten_brass"}]}).id("circles_cogs:easing/molten_brass_superheated")

  // T3+: bulk livingrock in a basin
  event.custom({"type": "create:mixing", "ingredients": [{"item": "minecraft:stone"}, {"item": "minecraft:stone"}, {"item": "minecraft:stone"}, {"item": "minecraft:stone"}, {"item": "minecraft:stone"}, {"item": "minecraft:stone"}, {"item": "minecraft:stone"}, {"item": "minecraft:stone"}, {"item": "botania:mana_powder"}], "results": [{"count": 8, "id": "botania:livingrock"}]}).id("circles_cogs:easing/livingrock_bulk")

  // T3+: bulk livingwood in a basin
  event.custom({"type": "create:mixing", "ingredients": [{"tag": "minecraft:logs_that_burn"}, {"tag": "minecraft:logs_that_burn"}, {"tag": "minecraft:logs_that_burn"}, {"tag": "minecraft:logs_that_burn"}, {"tag": "minecraft:logs_that_burn"}, {"tag": "minecraft:logs_that_burn"}, {"tag": "minecraft:logs_that_burn"}, {"tag": "minecraft:logs_that_burn"}, {"item": "botania:mana_powder"}], "results": [{"count": 8, "id": "botania:livingwood_log"}]}).id("circles_cogs:easing/livingwood_bulk")

  // T4+: bulk thaumium from crystals and quicksilver
  event.custom({"type": "create:mixing", "heat_requirement": "superheated", "ingredients": [{"tag": "c:ingots/iron"}, {"tag": "c:ingots/iron"}, {"tag": "c:ingots/iron"}, {"tag": "c:ingots/iron"}, {"type": "neoforge:components", "items": "thaumaturge:essentia_crystal", "components": {"thaumaturge:crystal_aspect": {"aspect": "thaumaturge:terra"}}}, {"type": "neoforge:components", "items": "thaumaturge:essentia_crystal", "components": {"thaumaturge:crystal_aspect": {"aspect": "thaumaturge:ordo"}}}, {"item": "thaumaturge:quicksilver"}], "results": [{"count": 4, "id": "thaumaturge:ingot_thaumium"}]}).id("circles_cogs:easing/thaumium_bulk")

  // III: crushing wheels make gravel
  event.custom({"type": "create:crushing", "processing_time": 150, "ingredients": [{"item": "minecraft:cobblestone"}], "results": [{"id": "minecraft:gravel"}, {"id": "minecraft:gravel", "chance": 0.5}]}).id("circles_cogs:easing/gravel_crushing")

  // IV: arcane stone in bulk
  event.custom({"type": "create:mixing", "heat_requirement": "heated", "ingredients": [{"item": "minecraft:stone"}, {"item": "minecraft:stone"}, {"item": "minecraft:stone"}, {"item": "minecraft:stone"}, {"item": "minecraft:stone"}, {"item": "minecraft:stone"}, {"item": "minecraft:stone"}, {"item": "minecraft:stone"}, {"item": "thaumaturge:salis_mundus"}], "results": [{"count": 8, "id": "thaumaturge:stone_arcane"}]}).id("circles_cogs:easing/arcane_stone_bulk")

  // V: a pinch of steel stretches andesite alloy
  event.custom({"type": "create:mixing", "ingredients": [{"item": "minecraft:andesite"}, {"item": "minecraft:andesite"}, {"item": "minecraft:andesite"}, {"item": "minecraft:andesite"}, {"item": "minecraft:andesite"}, {"item": "minecraft:andesite"}, {"item": "minecraft:andesite"}, {"item": "minecraft:andesite"}, {"item": "tfmg:steel_nugget"}], "results": [{"count": 12, "id": "create:andesite_alloy"}]}).id("circles_cogs:easing/andesite_alloy_steel")

  // VI: electricity polishes rose quartz
  event.custom({"type": "create_new_age:energising", "energy_needed": 500, "ingredients": [{"item": "create:rose_quartz"}], "results": [{"id": "create:polished_rose_quartz"}]}).id("circles_cogs:easing/rose_quartz_energising")

  // VIII: elementium makes precision mechanisms in one pass
  event.custom({"type": "create:sequenced_assembly", "ingredient": {"tag": "c:plates/gold"}, "loops": 1, "transitional_item": {"id": "create:incomplete_precision_mechanism"}, "sequence": [{"type": "create:deploying", "ingredients": [{"item": "create:incomplete_precision_mechanism"}, {"item": "botania:elementium_nugget"}], "results": [{"id": "create:incomplete_precision_mechanism"}]}, {"type": "create:deploying", "ingredients": [{"item": "create:incomplete_precision_mechanism"}, {"item": "create:cogwheel"}], "results": [{"id": "create:incomplete_precision_mechanism"}]}, {"type": "create:deploying", "ingredients": [{"item": "create:incomplete_precision_mechanism"}, {"item": "create:large_cogwheel"}], "results": [{"id": "create:incomplete_precision_mechanism"}]}], "results": [{"id": "create:precision_mechanism"}]}).id("circles_cogs:easing/precision_elementium")

  // IX: vital gel fattens crushed iron
  event.custom({"type": "create:mixing", "ingredients": [{"item": "create:crushed_raw_iron"}, {"item": "create:crushed_raw_iron"}, {"item": "create:crushed_raw_iron"}, {"item": "create:crushed_raw_iron"}, {"item": "create:crushed_raw_iron"}, {"item": "create:crushed_raw_iron"}, {"item": "create:crushed_raw_iron"}, {"item": "create:crushed_raw_iron"}, {"item": "kubejs:vital_gel"}], "results": [{"count": 12, "id": "create:crushed_raw_iron"}]}).id("circles_cogs:easing/crushed_iron_gel")

  // IX: vital gel fattens crushed copper
  event.custom({"type": "create:mixing", "ingredients": [{"item": "create:crushed_raw_copper"}, {"item": "create:crushed_raw_copper"}, {"item": "create:crushed_raw_copper"}, {"item": "create:crushed_raw_copper"}, {"item": "create:crushed_raw_copper"}, {"item": "create:crushed_raw_copper"}, {"item": "create:crushed_raw_copper"}, {"item": "create:crushed_raw_copper"}, {"item": "kubejs:vital_gel"}], "results": [{"count": 12, "id": "create:crushed_raw_copper"}]}).id("circles_cogs:easing/crushed_copper_gel")

  // IX: vital gel fattens crushed gold
  event.custom({"type": "create:mixing", "ingredients": [{"item": "create:crushed_raw_gold"}, {"item": "create:crushed_raw_gold"}, {"item": "create:crushed_raw_gold"}, {"item": "create:crushed_raw_gold"}, {"item": "create:crushed_raw_gold"}, {"item": "create:crushed_raw_gold"}, {"item": "create:crushed_raw_gold"}, {"item": "create:crushed_raw_gold"}, {"item": "kubejs:vital_gel"}], "results": [{"count": 12, "id": "create:crushed_raw_gold"}]}).id("circles_cogs:easing/crushed_gold_gel")

  // IX: vital gel fattens crushed zinc
  event.custom({"type": "create:mixing", "ingredients": [{"item": "create:crushed_raw_zinc"}, {"item": "create:crushed_raw_zinc"}, {"item": "create:crushed_raw_zinc"}, {"item": "create:crushed_raw_zinc"}, {"item": "create:crushed_raw_zinc"}, {"item": "create:crushed_raw_zinc"}, {"item": "create:crushed_raw_zinc"}, {"item": "create:crushed_raw_zinc"}, {"item": "kubejs:vital_gel"}], "results": [{"count": 12, "id": "create:crushed_raw_zinc"}]}).id("circles_cogs:easing/crushed_zinc_gel")

  // X: void metal quenches steel in bulk
  event.custom({"type": "create:mixing", "heat_requirement": "superheated", "ingredients": [{"tag": "c:ingots/iron"}, {"tag": "c:ingots/iron"}, {"tag": "c:ingots/iron"}, {"tag": "c:ingots/iron"}, {"tag": "c:ingots/iron"}, {"tag": "c:ingots/iron"}, {"tag": "c:ingots/iron"}, {"tag": "minecraft:coals"}, {"item": "thaumaturge:nugget_void"}], "results": [{"amount": 900, "id": "tfmg:molten_steel"}]}).id("circles_cogs:easing/steel_void")

})
