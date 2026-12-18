// Circles & Cogs - Aether gate
// aether-server.toml has "Disables Aether Portal creation" = true, which stops water lighting the frame,
// and aether-common.toml turns off the Immersive Portals compat pack, whose own water trigger would skip the gate.
// Items in this tag still light it, so Skyborn Water becomes the key.
ServerEvents.tags('item', event => {
  event.add('aether:aether_portal_activation_items', 'kubejs:skyborn_water')
})

ServerEvents.recipes(event => {
  event.custom({"type": "botania:runic_altar", "ingredients": [{"item": "minecraft:water_bucket"}, {"item": "botania:rune_air"}, {"type": "neoforge:components", "items": "thaumaturge:essentia_crystal", "components": {"thaumaturge:crystal_aspect": {"aspect": "thaumaturge:aer"}}},
    {"item": "kubejs:glyphed_plate"}, {"tag": "c:dusts/glowstone"}, {"tag": "c:dusts/glowstone"}], "mana": 10000,
    "output": {"count": 1, "id": "kubejs:skyborn_water"}}).id('circles_cogs:aether_gate/skyborn_water')
})
