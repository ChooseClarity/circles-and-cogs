// Circles & Cogs - overhaul notes for JEI

RecipeViewerEvents.addInformation('item', event => {
  event.add('minecraft:raw_iron', ["A furnace only gets 6 nuggets out of raw iron. Melt it in a heated basin (120 mB) and cast it at the foundry for more than an ingot."])
  event.add('minecraft:raw_copper', ["A furnace only gets 6 nuggets out of raw copper. Melt it in a heated basin (120 mB) and cast it at the foundry."])
  event.add('minecraft:raw_gold', ["A furnace only gets 6 nuggets out of raw gold. Melt it in a heated basin (120 mB) and cast it at the foundry."])
  event.add('blazinghot:casting_depot', ["Put a mold on the depot and pour molten metal from a spout above it. Porcelain molds break after one cast and sturdy molds last."])
  event.add('blazinghot:clay_blank_mold', ["Press a clay ball in a mechanical press, cut the blank to shape on a stonecutter, and fire it in a furnace to get a porcelain mold."])
  event.add('sophisticatedstorage:upgrade_base', ["Storage and backpack tiers need pressed plates and the part of their chapter: arcane cogs, casings, mana gears, vis capacitors, then elven circuitry."])
})
