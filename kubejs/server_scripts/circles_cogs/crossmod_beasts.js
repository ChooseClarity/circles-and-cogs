// Circles & Cogs - cross-mod beasts
// SPOILERS. What Ice and Fire's creatures leave behind, put to work in the pack's machines and magic.

ServerEvents.recipes(event => {
  const DRAGONS = ['fire', 'ice', 'lightning']

  DRAGONS.forEach(kind => {
    // The aperture's empty middle holds a skyforged frame, so the dragonforge sits with the sky and steel
    event.remove({ id: `iceandfire:dragonforge_${kind}_input` })
    event.custom({"type": "minecraft:crafting_shaped", "category": "building", "key": {"B": {"item": `iceandfire:dragonforge_${kind}_brick`}, "I": {"tag": "c:ingots/iron"}, "F": {"item": "kubejs:skyforged_frame"}}, "pattern": ["BIB", "IFI", "BIB"], "result": {"id": `iceandfire:dragonforge_${kind}_input`, "count": 1}}).id(`iceandfire:dragonforge_${kind}_input`)

    // A press wastes fewer scales than the crafting table: three blocks for four bricks instead of five
    const scales = {"tag": `iceandfire:storage_blocks/scales/dragon/${kind}`}
    const stone = {"item": "minecraft:stone_bricks"}
    event.custom({"type": "create:compacting", "heat_requirement": "heated", "ingredients": [scales, scales, scales, stone, stone, stone, stone], "results": [{"count": 4, "id": `iceandfire:dragonforge_${kind}_brick`}]}).id(`circles_cogs:beasts/dragonforge_${kind}_brick`)

    // Dragon blood drains into a blood altar's own fluid, and the bottle goes back to the forge
    event.custom({"type": "create:emptying", "ingredients": [{"item": `iceandfire:${kind}_dragon_blood`}], "results": [{"id": "minecraft:glass_bottle"}, {"amount": 1000, "id": "neovitae:essentia_vitae_source"}]}).id(`circles_cogs:beasts/${kind}_dragon_blood_emptying`)
  })

  // Dragon meal from a mixer, two at a time
  const meat = {"tag": "iceandfire:dragon_food_meat"}, bone = {"item": "minecraft:bone"}
  event.custom({"type": "create:mixing", "ingredients": [meat, meat, meat, meat, bone, bone, bone, bone, bone], "results": [{"count": 2, "id": "iceandfire:dragon_meal"}]}).id('circles_cogs:beasts/dragon_meal_mixing')

  // The elves know the dust of a wild pixie when they see it
  event.custom({"type": "botania:elven_trade", "ingredients": [{"item": "iceandfire:pixie_dust"}], "output": [{"count": 1, "id": "botania:pixie_dust"}]}).id('circles_cogs:beasts/pixie_dust_trade')

  // Ectoplasm settles into spectral dust, which otherwise only spectres leave
  event.custom({"type": "witchery:distilling", "altar_power": 5, "cooking_time": 100, "jar_consumption": 1, "inputs": [{"item": "iceandfire:ectoplasm"}, {"item": "witchery:foul_fume"}], "outputs": [{"id": "witchery:spectral_dust", "count": 1}, {"id": "minecraft:slime_ball", "count": 1}]}).id('circles_cogs:beasts/spectral_dust_distilling')

  // Dragon flesh in the decomposer: a good deal of flesh, and something of the dragon's own
  const range = (item, min, max) => ({"item": item, "countRange": {"type": "uniform", "min": min, "max": max}})
  ;[['fire', 'biomancy:volatile_fluid'], ['ice', 'biomancy:mineral_fragment'], ['lightning', 'biomancy:bio_lumens']].forEach(([kind, own]) => {
    event.custom({"type": "biomancy:decomposing", "ingredient": {"item": `iceandfire:${kind}_dragon_flesh`}, "results": [range('biomancy:flesh_bits', 4, 8), range('biomancy:exotic_dust', 1, 2), range(own, 1, 3)], "processingTime": 200, "nutrientsCost": 2}).id(`circles_cogs:beasts/${kind}_dragon_flesh_decomposing`)
  })
})
