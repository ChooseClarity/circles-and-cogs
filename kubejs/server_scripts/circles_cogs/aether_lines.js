// Circles & Cogs - Aether materials from a factory line
// Bulk enchanting (a fan through golden aercloud) runs Aether altar recipes, and golden aercloud only comes from the
// Aether, so all of this stays behind the portal. An item keeps being processed while a recipe takes it, so the
// two altar recipes that started from holystone and quicksoil are moved, or a line would never stop on them.
ServerEvents.recipes(event => {
  const enchant = (from, to, id) => event.custom({ type: 'aether:enchanting', category: 'enchanting_blocks', cookingtime: 200, experience: 0.1, ingredient: { item: from }, result: { id: to, count: 1 } }).id(id)

  enchant('minecraft:cobblestone', 'aether:holystone', 'circles_cogs:aether_lines/holystone')
  enchant('minecraft:sand', 'aether:quicksoil', 'circles_cogs:aether_lines/quicksoil')
  enchant('minecraft:dirt', 'aether:aether_dirt', 'circles_cogs:aether_lines/aether_dirt')

  event.remove({ id: 'aether:healing_stone_enchanting' })
  event.custom({ type: 'aether:enchanting', category: 'enchanting_food', cookingtime: 500, experience: 0.35, ingredient: { item: 'aether:mossy_holystone' }, result: { id: 'aether:healing_stone', count: 1 } }).id('circles_cogs:aether_lines/healing_stone')
  event.remove({ id: 'aether:quicksoil_glass_enchanting' })
  event.smelting('aether:quicksoil_glass', 'aether:quicksoil').id('circles_cogs:aether_lines/quicksoil_glass')

  // Washed holystone gives up ambrosium, the other Aether half of levitite blend
  event.custom({ type: 'create:splashing', ingredients: [{ item: 'aether:holystone' }], results: [{ id: 'aether:ambrosium_shard', chance: 0.25 }] }).id('circles_cogs:aether_lines/ambrosium')
})
