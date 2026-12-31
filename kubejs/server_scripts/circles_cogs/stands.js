// The machines that hold the pack's parts, and liquid biomass
ServerEvents.recipes(event => {
  const machine = (id, rows, key) => event.shaped("circles_cogs_fittings:" + id, rows, key).id("circles_cogs:stands/" + id)
  event.custom({"type": "create:mixing", "heat_requirement": "heated", "ingredients": [{"item": "biomancy:organic_matter"}, {"item": "biomancy:organic_matter"}, {"item": "biomancy:bile"}, {"type": "neoforge:single", "amount": 500, "fluid": "minecraft:water"}], "results": [{"amount": 500, "id": "circles_cogs_fittings:biomass"}]}).id("circles_cogs:stands/biomass_mixing")
  machine("sanguine_altar", ["B B", "BPB", "SSS"], {B: "neovitae:bloodstone_brick", P: "create:fluid_pipe", S: "minecraft:polished_blackstone"})
  machine("growing_vat", ["TGT", "GPG", "FFF"], {T: "biomancy:bone_fragments", G: "minecraft:glass_pane", P: "create:fluid_pipe", F: "biomancy:packed_flesh"})
  machine("elven_collector", ["E E", "DHD", "DDD"], {E: "botania:elementium_ingot", H: "minecraft:hopper", D: "botania:dreamwood_planks"})
  machine("hex_totem", [" L ", "ILI", "PPP"], {L: "witchery:hawthorn_log", I: "minecraft:iron_bars", P: "minecraft:polished_deepslate"})
  machine("void_cage", ["V V", "O O", "OOO"], {V: "thaumaturge:ingot_void", O: "thaumaturge:obsidian_tile"})
  machine("glyphonograph", ["B B", "BJB", " S "], {B: "create:brass_ingot", J: "minecraft:jukebox", S: "create:shaft"})
  machine("updraft_gyre", ["Z Z", "GSG", " C "], {Z: "aether:zanite_gemstone", G: "create:golden_sheet", S: "create:shaft", C: "create:andesite_casing"})
  machine("vis_flywheel", ["PSP", "A A"], {P: "thaumaturge:plate_brass", S: "create:shaft", A: "thaumaturge:stone_arcane"})
})
