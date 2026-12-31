// Circles & Cogs - Tier 5 - Void & Atom
// SPOILERS: recipe changes for this tier. Generated from the pack's own recipe files.

ServerEvents.recipes(event => {
  // Reactor rods are clad in void metal
  event.remove({ id: 'create_new_age:mechanical_crafting/reactor_rod' })
  event.custom({"type": "create:mechanical_crafting", "accept_mirrored": true, "category": "misc", "key": {"C": {"item": "create_new_age:reactor_casing"}, "F": {"item": "create_new_age:nuclear_fuel"}, "G": {"item": "create_new_age:reactor_glass"}, "P": {"item": "thaumaturge:plate_void"}}, "pattern": ["CPPPC", " GFG ", " GFG ", "CPPPC"], "result": {"count": 2, "id": "create_new_age:reactor_rod"}}).id("create_new_age:mechanical_crafting/reactor_rod")

  // The infinite altar needs a void-laced core and looks through spatial lenses (portal-collision shortcut removed)
  event.remove({ id: 'infinity:altar' })
  event.remove({ id: 'infinity:altar_from_portal' })
  event.custom({"type": "minecraft:crafting_shaped", "category": "redstone", "key": {"B": {"item": "infinity:book_box"}, "S": {"item": "minecraft:stone_slab"}, "V": {"item": "kubejs:void_core"}, "L": {"item": "create_riftborne:spatial_lens"}}, "pattern": ["LVL", " B ", " S "], "result": {"count": 1, "id": "infinity:altar"}}).id("infinity:altar")

})
