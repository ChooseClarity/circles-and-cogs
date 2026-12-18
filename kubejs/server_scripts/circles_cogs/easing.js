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

})
