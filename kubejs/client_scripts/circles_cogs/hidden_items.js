// Circles & Cogs - items with no recipe because another mod already makes the same thing
RecipeViewerEvents.removeEntries('item', event => {
  ;['copper_sword', 'copper_pickaxe', 'copper_axe', 'copper_shovel', 'copper_hoe', 'armor_copper_metal_helmet', 'armor_copper_metal_chestplate', 'armor_copper_metal_leggings', 'armor_copper_metal_boots'].forEach(id => event.remove(`iceandfire:${id}`))
})
