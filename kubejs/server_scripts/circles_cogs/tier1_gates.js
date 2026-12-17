// Circles & Cogs - Tier 1 - The Spark
// SPOILERS: recipe changes for this tier. Generated from the pack's own recipe files.

ServerEvents.recipes(event => {
  // Crucible: dust a Create Basin instead of a cauldron
  event.remove({ id: 'thaumaturge:dust_trigger/cauldron_to_crucible' })
  event.custom({"type": "thaumaturge:dust_trigger_simple", "research": {"entry": "thaumaturge:unlock_alchemy", "stage": 0}, "result": {"count": 1, "id": "thaumaturge:crucible"}, "target": "create:basin"}).id("thaumaturge:dust_trigger/cauldron_to_crucible")

  // Brass: copper and zinc mix molten with a pinch of Salis Mundus, then cast (batched so salis is not a bottleneck)
  event.remove({ id: 'create:mixing/brass_ingot' })
  event.custom({"type": "create:mixing", "heat_requirement": "heated", "ingredients": [{"tag": "c:ingots/copper"}, {"tag": "c:ingots/copper"}, {"tag": "c:ingots/copper"}, {"tag": "c:ingots/copper"}, {"tag": "c:ingots/zinc"}, {"tag": "c:ingots/zinc"}, {"tag": "c:ingots/zinc"}, {"tag": "c:ingots/zinc"}, {"item": "thaumaturge:salis_mundus"}], "results": [{"amount": 720, "id": "blazinghot:molten_brass"}]}).id("create:mixing/brass_ingot")

  // Blazing Hot molten brass also needs salis (batched: 8 ingots worth)
  event.remove({ id: 'blazinghot:mixing/molten_brass' })
  event.custom({"type": "create:mixing", "heat_requirement": "heated", "ingredients": [{"type": "neoforge:tag", "amount": 720, "tag": "c:molten_copper"}, {"type": "neoforge:tag", "amount": 720, "tag": "c:molten_zinc"}, {"item": "thaumaturge:salis_mundus"}], "results": [{"amount": 1440, "id": "blazinghot:molten_brass"}]}).id("blazinghot:mixing/molten_brass")

})
