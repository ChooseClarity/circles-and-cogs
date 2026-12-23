// Circles & Cogs - what the late bosses drop (startup: needs a full game restart)

StartupEvents.registry('item', event => {
  event.create('wardens_shackle').displayName("Warden's Shackle").rarity('epic').fireResistant()
})

StartupEvents.registry('block', event => {
  event.create('sunheart').displayName('Sunheart').soundType('metal').hardness(3).resistance(1200).lightLevel(1.0).tagBlock('minecraft:mineable/pickaxe')
})

// A Sunheart under a boiler counts as a superheated burner that never runs out. It only heats boilers, not basins.
StartupEvents.postInit(event => {
  const BoilerHeater = Java.loadClass('com.simibubi.create.api.boiler.BoilerHeater')
  const sunheart = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').BLOCK.get('kubejs:sunheart')
  BoilerHeater.REGISTRY.register(sunheart, Java.cast(BoilerHeater, (level, pos, state) => 2))
})
