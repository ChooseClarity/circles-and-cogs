// Circles & Cogs - recipes the game could mistake for each other
// Two recipes with the same inputs on the same machine: only one of them ever ran.

ServerEvents.recipes(event => {
  // Brass sheets look like gold sheets, and the steam engine began with the same two cogwheels as the precision mechanism. It now begins with the propeller, so a brass sheet on that line is left alone.
  event.remove({ id: 'create_sa:steam_engine_recipe' })
  event.custom({"sequence": [{"type": "create:deploying", "ingredients": [{"item": "create_sa:incomplete_steam_engine"}, {"item": "create:propeller"}], "results": [{"id": "create_sa:incomplete_steam_engine"}]}, {"type": "create:deploying", "ingredients": [{"item": "create_sa:incomplete_steam_engine"}, {"item": "create:cogwheel"}], "results": [{"id": "create_sa:incomplete_steam_engine"}]}, {"type": "create:deploying", "ingredients": [{"item": "create_sa:incomplete_steam_engine"}, {"item": "create:large_cogwheel"}], "results": [{"id": "create_sa:incomplete_steam_engine"}]}, {"type": "create:deploying", "ingredients": [{"item": "create_sa:incomplete_steam_engine"}, {"item": "create:andesite_alloy"}], "results": [{"id": "create_sa:incomplete_steam_engine"}]}], "results": [{"id": "create_sa:steam_engine", "chance": 120.0}, {"id": "create:brass_sheet", "chance": 8.0}, {"id": "create:andesite_alloy", "chance": 4.0}], "loops": 3, "ingredient": {"tag": "c:plates/brass"}, "transitional_item": {"id": "create_sa:incomplete_steam_engine"}, "type": "create:sequenced_assembly"}).id("create_sa:steam_engine_recipe")

  // A piston pole on an andesite casing is a mechanical piston, so the cannon loader takes its gunpowder first.
  event.remove({ id: 'circles_cogs:ov/handmade/handmade_cannon_loader' })
  event.custom({"sequence": [{"type": "create:deploying", "ingredients": [{"item": "create:andesite_casing"}, {"tag": "createbigcannons:gunpowder"}], "results": [{"id": "create:andesite_casing"}]}, {"type": "create:deploying", "ingredients": [{"item": "create:andesite_casing"}, {"item": "create:piston_extension_pole"}], "results": [{"id": "create:andesite_casing"}]}], "results": [{"id": "createbigcannons:cannon_loader"}], "ingredient": {"item": "create:andesite_casing"}, "transitional_item": {"id": "create:andesite_casing"}, "type": "create:sequenced_assembly"}).id("circles_cogs:ov/handmade/handmade_cannon_loader")

  // Two mods press the same ingot into their own sheet. The press makes the casing sheet, the stonecutter trades it for the other one.
  event.remove({ id: 'createdeco:pressing/andesite_sheet' })
  event.custom({"type": "minecraft:stonecutting", "ingredient": {"item": "createcasing:andesite_sheet"}, "result": {"id": "createdeco:andesite_sheet", "count": 1}}).id("circles_cogs:clash/createdeco_andesite_sheet")
  event.custom({"type": "minecraft:stonecutting", "ingredient": {"item": "createdeco:andesite_sheet"}, "result": {"id": "createcasing:andesite_sheet", "count": 1}}).id("circles_cogs:clash/createcasing_andesite_sheet")
  event.remove({ id: 'createdeco:pressing/zinc_sheet' })
  event.custom({"type": "minecraft:stonecutting", "ingredient": {"item": "createcasing:zinc_sheet"}, "result": {"id": "createdeco:zinc_sheet", "count": 1}}).id("circles_cogs:clash/createdeco_zinc_sheet")
  event.custom({"type": "minecraft:stonecutting", "ingredient": {"item": "createdeco:zinc_sheet"}, "result": {"id": "createcasing:zinc_sheet", "count": 1}}).id("circles_cogs:clash/createcasing_zinc_sheet")

  // Cinnabar ore: each ore smelts into its own metal.
  event.remove({ id: 'thaumaturge:quicksilver_from_ore' })
  event.custom({"result": {"id": "thaumaturge:quicksilver", "count": 1}, "experience": 1.0, "cookingtime": 200, "group": "quicksilver", "category": "misc", "ingredient": [{"item": "thaumaturge:ore_cinnabar"}, {"item": "thaumaturge:deepslate_ore_cinnabar"}], "type": "minecraft:smelting"}).id("thaumaturge:quicksilver_from_ore")
  event.remove({ id: 'thaumaturge:quicksilver_blasting_from_ore' })
  event.custom({"result": {"id": "thaumaturge:quicksilver", "count": 1}, "experience": 1.0, "cookingtime": 100, "group": "quicksilver", "category": "misc", "ingredient": [{"item": "thaumaturge:ore_cinnabar"}, {"item": "thaumaturge:deepslate_ore_cinnabar"}], "type": "minecraft:blasting"}).id("thaumaturge:quicksilver_blasting_from_ore")
  event.remove({ id: 'the_deep_void:cinnabar_ore_furnace' })
  event.custom({"result": {"id": "the_deep_void:cinnabar", "count": 1}, "experience": 1.0, "cookingtime": 200, "category": "blocks", "ingredient": {"item": "the_deep_void:cinnabar_ore"}, "type": "minecraft:smelting"}).id("the_deep_void:cinnabar_ore_furnace")
  event.remove({ id: 'the_deep_void:cinnabar_ore_blast' })
  event.custom({"result": {"id": "the_deep_void:cinnabar", "count": 1}, "experience": 1.0, "cookingtime": 100, "category": "blocks", "ingredient": {"item": "the_deep_void:cinnabar_ore"}, "type": "minecraft:blasting"}).id("the_deep_void:cinnabar_ore_blast")

  // Soul sand smelts into scoria, soul soil into soul glass.
  event.remove({ id: 'netherexotics:soul_glass_recipe' })
  event.custom({"result": {"id": "netherexotics:soul_glass", "count": 1}, "experience": 1.0, "cookingtime": 200, "category": "misc", "ingredient": {"item": "minecraft:soul_soil"}, "type": "minecraft:smelting"}).id("netherexotics:soul_glass_recipe")

  // Flesh blocks harden in a furnace and cook in a smoker.
  event.remove({ id: 'the_deep_void:cooked_flesh_furnace' })

  // Spruce logs crush into resin, every other log into wood chips.
  event.remove({ id: 'createdieselgenerators:crushing/wood_chip_logs' })
  event.custom({"ingredients": [{"type": "neoforge:difference", "base": {"tag": "minecraft:logs"}, "subtracted": [{"item": "createdieselgenerators:chip_wood_beam"}, {"item": "minecraft:spruce_log"}]}], "results": [{"id": "createdieselgenerators:wood_chip", "count": 31}, {"id": "createdieselgenerators:wood_chip", "chance": 0.5}], "type": "create:crushing"}).id("createdieselgenerators:crushing/wood_chip_logs")

  // Only nether gold ore crushes into nuggets.
  event.remove({ id: 'create:crushing/nether_gold_ore' })
  event.custom({"ingredients": [{"item": "minecraft:nether_gold_ore"}], "results": [{"id": "minecraft:gold_nugget", "count": 18}, {"id": "create:experience_nugget", "chance": 0.75}, {"id": "minecraft:netherrack", "chance": 0.125}], "processing_time": 350, "type": "create:crushing"}).id("create:crushing/nether_gold_ore")
  event.remove({ id: 'create:crushing/deepslate_gold_ore' })
  event.custom({"ingredients": [{"item": "minecraft:deepslate_gold_ore"}], "results": [{"id": "create:crushed_raw_gold", "count": 2}, {"id": "create:crushed_raw_gold", "chance": 0.25}, {"id": "create:experience_nugget", "count": 2, "chance": 0.75}, {"id": "minecraft:cobbled_deepslate", "chance": 0.125}], "processing_time": 350, "type": "create:crushing"}).id("create:crushing/deepslate_gold_ore")
  event.remove({ id: 'deeperdarker:compatibility/create/crushing/sculk_stone_gold_ore' })
  event.custom({"ingredients": [{"item": "deeperdarker:sculk_stone_gold_ore"}], "results": [{"id": "create:crushed_raw_gold", "count": 3}, {"id": "create:crushed_raw_gold", "chance": 0.25}, {"id": "create:experience_nugget", "count": 2, "chance": 0.75}, {"id": "deeperdarker:cobbled_sculk_stone", "chance": 0.125}], "type": "create:crushing"}).id("deeperdarker:compatibility/create/crushing/sculk_stone_gold_ore")
  event.remove({ id: 'deeperdarker:compatibility/create/crushing/gloomslate_gold_ore' })
  event.custom({"ingredients": [{"item": "deeperdarker:gloomslate_gold_ore"}], "results": [{"id": "create:crushed_raw_gold", "count": 3}, {"id": "create:crushed_raw_gold", "chance": 0.25}, {"id": "create:experience_nugget", "count": 2, "chance": 0.75}, {"id": "deeperdarker:cobbled_gloomslate", "chance": 0.125}], "type": "create:crushing"}).id("deeperdarker:compatibility/create/crushing/gloomslate_gold_ore")
  event.remove({ id: 'create:crushing/gold_ore' })
  event.custom({"ingredients": [{"type": "neoforge:difference", "base": {"tag": "c:ores/gold"}, "subtracted": [{"item": "minecraft:nether_gold_ore"}, {"item": "minecraft:deepslate_gold_ore"}, {"item": "deeperdarker:sculk_stone_gold_ore"}, {"item": "deeperdarker:gloomslate_gold_ore"}]}], "results": [{"id": "create:crushed_raw_gold"}, {"id": "create:crushed_raw_gold", "chance": 0.75}, {"id": "create:experience_nugget", "count": 2, "chance": 0.75}, {"id": "minecraft:cobblestone", "chance": 0.125}], "processing_time": 250, "type": "create:crushing"}).id("create:crushing/gold_ore")

  // Mob sinew counts as string, but decomposes as sinew.
  event.remove({ id: 'biomancy:decomposing/c_strings' })
  event.custom({"ingredient": {"type": "neoforge:difference", "base": {"tag": "c:strings"}, "subtracted": {"item": "biomancy:mob_sinew"}}, "results": [{"item": "biomancy:mineral_fragment", "countRange": {"min": -1, "max": 1, "type": "uniform"}}], "processingTime": 40, "type": "biomancy:decomposing"}).id("biomancy:decomposing/c_strings")

  // Washing a dyed framed or tiled pane gives back that pane, not plain glass.
  event.remove({ id: 'create:splashing/stained_glass' })
  event.custom({"ingredients": [{"type": "neoforge:difference", "base": {"tag": "c:glass_blocks"}, "subtracted": [{"tag": "createframed:stained_framed_glass"}, {"tag": "createframed:horizontal_stained_framed_glass"}, {"tag": "createframed:vertical_stained_framed_glass"}, {"tag": "createframed:stained_tiled_glass"}, {"item": "createframed:red_stained_framed_glass"}]}], "results": [{"id": "minecraft:glass"}], "type": "create:splashing"}).id("create:splashing/stained_glass")
  event.remove({ id: 'create:splashing/stained_glass_pane' })
  event.custom({"ingredients": [{"type": "neoforge:difference", "base": {"tag": "c:glass_panes"}, "subtracted": [{"tag": "createframed:stained_framed_glass_panes"}, {"tag": "createframed:horizontal_stained_framed_glass_panes"}, {"tag": "createframed:vertical_stained_framed_glass_panes"}, {"tag": "createframed:stained_tiled_glass_panes"}, {"item": "create:industrial_iron_window_pane"}]}], "results": [{"id": "minecraft:glass_pane"}], "type": "create:splashing"}).id("create:splashing/stained_glass_pane")

  // One slime ball in a basin is fluid slime. Magma cream needs crushed magma, and the other recipe takes two slime balls.
  event.remove({ id: 'create_sa:magma_cream_recipe' })
  event.remove({ id: 'createestrogen:mixing/balls' })
  event.custom({"ingredients": [{"item": "minecraft:slime_ball"}, {"item": "minecraft:slime_ball"}], "results": [{"id": "estrogen:balls", "count": 2}, {"id": "estrogen:molten_slime", "amount": 500}], "heat_requirement": "heated", "type": "create:mixing"}).id("createestrogen:mixing/balls")

  // Same grid and materials at the arcane workbench: the ring of nutrition is set with an emerald.
  event.remove({ id: 'forsakenmagic:arcane/ring_nutrition' })
  event.custom({"crystals": [{"aspect": "thaumaturge:perditio", "amount": 2}, {"aspect": "thaumaturge:aqua", "amount": 4}, {"aspect": "thaumaturge:terra", "amount": 4}], "key": {"D": {"tag": "c:gems/emerald"}, "S": [{"items": "thaumaturge:essentia_crystal", "components": {"thaumaturge:crystal_aspect": {"aspect": "forsakenmagic:gula"}}, "type": "neoforge:components"}, {"item": "forsakenmagic:gluttony_shard"}], "X": {"item": "thaumaturge:ring_mundane"}}, "pattern": [" D ", "SXS", " S "], "result": {"id": "forsakenmagic:ring_nutrition", "count": 1}, "vis": 50, "research": {"entry": "forsakenmagic:ring_nutrition"}, "type": "thaumaturge:arcane_workbench_shaped"}).id("forsakenmagic:arcane/ring_nutrition")

  // Same four petals in the apothecary: the moonlight lily takes a light gray one.
  event.remove({ id: 'extrabotany:petal_apothecary/moonlight_lily' })
  event.custom({"output": {"id": "extrabotany:moonlight_lily", "count": 1}, "reagent": {"tag": "botania:seed_apothecary_reagent"}, "ingredients": [{"tag": "botania:petals/black"}, {"tag": "botania:petals/black"}, {"tag": "botania:petals/purple"}, {"tag": "botania:petals/light_gray"}], "type": "botania:petal_apothecary"}).id("extrabotany:petal_apothecary/moonlight_lily")

  // A stripped post is cut from a stripped log.
  event.remove({ id: 'valhelsia_structures:stripped_mangrove_post' })
  event.custom({"category": "building", "ingredient": {"item": "minecraft:stripped_mangrove_log"}, "tool": {"tag": "minecraft:axes"}, "result": {"id": "valhelsia_structures:stripped_mangrove_post", "count": 2}, "type": "valhelsia_structures:tool_crafting"}).id("valhelsia_structures:stripped_mangrove_post")

  // The press packs four ingots into a trapdoor before nine can become a block. These stay in the crafting grid.
  event.remove({ id: 'createdeco:andesite_trapdoor' })
  event.custom({"key": {"m": {"item": "create:andesite_alloy"}}, "pattern": ["mm", "mm"], "result": {"id": "createdeco:andesite_trapdoor", "count": 1}, "category": "misc", "type": "minecraft:crafting_shaped"}).id("circles_cogs:clash/andesite_trapdoor_manual_only")
  event.remove({ id: 'createdeco:zinc_trapdoor' })
  event.custom({"key": {"m": {"tag": "c:ingots/zinc"}}, "pattern": ["mm", "mm"], "result": {"id": "createdeco:zinc_trapdoor", "count": 1}, "category": "misc", "type": "minecraft:crafting_shaped"}).id("circles_cogs:clash/zinc_trapdoor_manual_only")
  event.remove({ id: 'createdeco:brass_trapdoor' })
  event.custom({"key": {"m": {"tag": "c:ingots/brass"}}, "pattern": ["mm", "mm"], "result": {"id": "createdeco:brass_trapdoor", "count": 1}, "category": "misc", "type": "minecraft:crafting_shaped"}).id("circles_cogs:clash/brass_trapdoor_manual_only")

  // Arcane cogs and hexwrought plate are mixed over a plain flame. Their cogwheels and iron sheets now only melt over a blue one, so they no longer melt before the rest arrives.
  event.remove({ id: 'circles_cogs:ov/foundry/melt_down/create_cogwheel' })
  event.custom({"ingredients": [{"item": "create:cogwheel"}], "results": [{"id": "blazinghot:molten_andesite", "amount": 10}], "processing_time": 40, "heat_requirement": "superheated", "type": "create:mixing"}).id("circles_cogs:ov/foundry/melt_down/create_cogwheel")
  event.remove({ id: 'circles_cogs:ov/foundry/reheat/plates_iron_mixer_only' })
  event.custom({"ingredients": [{"tag": "c:plates/iron"}], "results": [{"id": "blazinghot:molten_iron", "amount": 90}], "processing_time": 600, "heat_requirement": "superheated", "type": "create:mixing"}).id("circles_cogs:ov/foundry/reheat/plates_iron_mixer_only")

  // Valhelsia's stool already uses three slabs on two sticks, so the Unusual Furniture ledge hangs its slabs under the sticks.
  ;['acacia', 'birch', 'cherry', 'crimson', 'dark_oak', 'jungle', 'mangrove', 'oak', 'spruce', 'warped'].forEach(wood => {
    event.remove({ id: `unusual_furniture:${wood}_ledge` })
    event.shaped(`unusual_furniture:${wood}_ledge`, ['S S', 'AAA'], { A: `minecraft:${wood}_slab`, S: 'minecraft:stick' }).id(`circles_cogs:clash/${wood}_ledge`)
  })

  // Ice and Fire's copper tools and armor use the same grids as Create Stuff & Additions'. Only the latter stay.
  ;['copper_sword', 'copper_pickaxe', 'copper_axe', 'copper_shovel', 'copper_hoe', 'armor_copper_metal_helmet', 'armor_copper_metal_chestplate', 'armor_copper_metal_leggings', 'armor_copper_metal_boots', 'furnace/copper_nugget', 'furnace/copper_nugget_blasting'].forEach(id => {
    event.remove({ id: `iceandfire:${id}` })
  })
})
