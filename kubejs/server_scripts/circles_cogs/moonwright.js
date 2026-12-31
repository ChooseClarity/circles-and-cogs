// Makes moons out of whatever goes in. Four of the eight Grand Orders meet in it, and every further moon costs the same again.
ServerEvents.recipes(event => {
  event.custom({"type": "create:mechanical_crafting", "accept_mirrored": true, "category": "misc",
    "pattern": [" DSD ", "DLGLD", "SGCGS", "DLGLD", "BBBBB"],
    "key": {"C": {"item": "kubejs:captive_star"}, "S": {"item": "kubejs:bottled_sky"}, "L": {"item": "kubejs:living_solder"}, "D": {"item": "kubejs:dawnglass"},
      "G": {"item": "create_riftborne:gravity_field"}, "B": {"item": "create:brass_casing"}},
    "result": {"id": "circles_cogs_moons:moonwright", "count": 1}}).id("circles_cogs:moonwright")
})
