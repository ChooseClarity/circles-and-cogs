// A coat rack with a mirror for a back door. Late enough that there are relics to borrow.
ServerEvents.recipes(event => {
  event.custom({"type": "create:mechanical_crafting", "accept_mirrored": true, "category": "misc",
    "pattern": ["BMB", "FWF", "PWP", "WWW"],
    "key": {"M": {"item": "thaumaturge:mirror"}, "F": {"item": "thaumaturge:fabric"}, "P": {"item": "create:precision_mechanism"}, "W": {"item": "minecraft:dark_oak_log"}, "B": {"tag": "c:plates/brass"}},
    "result": {"id": "circles_cogs_cloakroom:cloakroom", "count": 1}}).id("circles_cogs:cloakroom")
})
