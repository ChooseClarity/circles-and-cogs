// Circles & Cogs - Capstone - The Philosopher's Stone
// SPOILERS: recipe changes for this tier. Generated from the pack's own recipe files.

ServerEvents.recipes(event => {
  // Philosopher's Stone: a 5x5 mechanical crafting of every road walked
  event.remove({ id: 'projecte:philosophers_stone' })
  event.remove({ id: 'projecte:philosophers_stone_alt' })
  event.custom({"type": "create:mechanical_crafting", "accept_mirrored": false, "category": "misc", "pattern": ["RGEGR", "GTAFG", "XVSVN", "GBPWG", "RGEGR"], "key": {"R": {"tag": "c:dusts/redstone"}, "G": {"tag": "c:dusts/glowstone"}, "E": {"item": "deeperdarker:reinforced_echo_shard"}, "T": {"item": "botania:terrasteel_ingot"}, "A": {"item": "aether:enchanted_gravitite"}, "F": {"item": "masterfulbotany:alfsteel_ingot"}, "X": {"item": "the_deep_void:soul_fused_ingot"}, "V": {"item": "kubejs:void_core"}, "S": {"item": "minecraft:nether_star"}, "N": {"item": "create_new_age:nuclear_fuel"}, "B": {"item": "neovitae:ingot_hellforged"}, "P": {"item": "create:precision_mechanism"}, "W": {"item": "witchery:demon_heart"}}, "result": {"count": 1, "id": "projecte:philosophers_stone"}}).id("projecte:philosophers_stone")

})
