// Circles & Cogs - Tier 4 - Bark, Blood & Alfheim
// SPOILERS: recipe changes for this tier. Generated from the pack's own recipe files.

ServerEvents.recipes(event => {
  // Terrestrial plate is set on thaumium
  event.remove({ id: 'botania:terra_plate' })
  event.custom({"type": "minecraft:crafting_shaped", "category": "misc", "key": {"0": {"item": "botania:rune_water"}, "1": {"item": "botania:rune_fire"}, "2": {"item": "botania:rune_earth"}, "3": {"item": "botania:rune_air"}, "8": {"item": "botania:rune_mana"}, "L": {"item": "minecraft:lapis_block"}, "M": {"item": "botania:mana_quartz"}, "T": {"item": "thaumaturge:plate_thaumium"}}, "pattern": ["LTL", "0M1", "283"], "result": {"count": 1, "id": "botania:terra_plate"}}).id("botania:terra_plate")

  // Alfheim portal frame is weighted with enchanted gravitite
  event.remove({ id: 'botania:alfheim_portal' })
  event.custom({"type": "minecraft:crafting_shaped", "category": "misc", "key": {"T": {"tag": "botania:terrasteel_nuggets"}, "W": {"tag": "botania:livingwood_logs"}, "G": {"item": "aether:enchanted_gravitite"}}, "pattern": ["WTW", "GTG", "WTW"], "result": {"count": 1, "id": "botania:alfheim_portal"}}).id("botania:alfheim_portal")

})
