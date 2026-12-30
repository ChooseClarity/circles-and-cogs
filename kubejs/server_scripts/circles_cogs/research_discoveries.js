// Discoveries for the pack's research: f_ keys come from thaumometer scans (data/circles_cogs/thaumaturge/scan),
// m_ keys from the hidden advancements in data/circles_cogs/advancement/discovery.
const CC_DEEDS = ["village", "above_clouds", "long_fall", "lightning", "level_30", "ghast", "lava", "rotten_flesh", "void_kill", "trade"]
// What the thaumometer noted before these keys existed also counts.
const CC_SCANS = {
  "f_water_wheel": [
    "item/create/water_wheel",
    "item/create/large_water_wheel"
  ],
  "f_redstone_ore": [
    "item/minecraft/redstone_ore",
    "item/minecraft/deepslate_redstone_ore"
  ],
  "f_spider": [
    "entity/minecraft/spider",
    "entity/minecraft/cave_spider"
  ],
  "f_mana_pool": [
    "item/botania/mana_pool",
    "item/botania/diluted_pool",
    "item/botania/fabulous_pool"
  ],
  "f_flying_cow": [
    "entity/aether/flying_cow"
  ],
  "f_gravitite": [
    "item/aether/gravitite_ore"
  ],
  "f_magnetite": [
    "item/create_new_age/magnetite_block"
  ],
  "f_iron_golem": [
    "entity/minecraft/iron_golem"
  ],
  "f_creeper": [
    "entity/minecraft/creeper"
  ],
  "f_magma": [
    "item/minecraft/magma_block"
  ],
  "f_blaze": [
    "entity/minecraft/blaze"
  ],
  "f_amethyst": [
    "item/minecraft/budding_amethyst"
  ],
  "f_pure_daisy": [
    "item/botania/pure_daisy"
  ],
  "f_bee": [
    "entity/minecraft/bee"
  ],
  "f_potato": [
    "item/minecraft/potatoes"
  ],
  "f_cat": [
    "entity/minecraft/cat"
  ],
  "f_guardian": [
    "entity/minecraft/guardian",
    "entity/minecraft/elder_guardian"
  ],
  "f_sheep": [
    "entity/minecraft/sheep"
  ],
  "f_witch": [
    "entity/minecraft/witch"
  ],
  "f_zombie_villager": [
    "entity/minecraft/zombie_villager"
  ],
  "f_bat": [
    "entity/minecraft/bat"
  ],
  "f_tadpole": [
    "entity/minecraft/tadpole"
  ],
  "f_slime": [
    "entity/minecraft/slime"
  ],
  "f_elven_portal": [
    "item/botania/alfheim_portal"
  ],
  "f_bedrock": [
    "item/minecraft/bedrock"
  ],
  "f_deep_void": [
    "entity/the_deep_void/damned",
    "entity/the_deep_void/lurker",
    "entity/the_deep_void/wanderer",
    "entity/the_deep_void/roamer",
    "entity/the_deep_void/mourner",
    "entity/the_deep_void/licker",
    "entity/the_deep_void/gore_lurker",
    "entity/the_deep_void/bone_crawler",
    "entity/the_deep_void/alpha_bone_crawler",
    "entity/the_deep_void/mother_bone_crawler",
    "entity/the_deep_void/gravekeeper",
    "entity/the_deep_void/rotten_corpse",
    "entity/the_deep_void/fool_eater",
    "entity/the_deep_void/maniac",
    "entity/the_deep_void/amalgam",
    "entity/the_deep_void/beholder",
    "entity/the_deep_void/everhunger",
    "entity/the_deep_void/eyekin",
    "entity/the_deep_void/gore_expectorator",
    "entity/the_deep_void/scarecrow",
    "entity/the_deep_void/swarmer",
    "entity/the_deep_void/devourer",
    "entity/the_deep_void/preserver",
    "entity/the_deep_void/spore_spewer",
    "entity/the_deep_void/flesh_cube",
    "entity/the_deep_void/hollowed",
    "entity/the_deep_void/penitent",
    "entity/the_deep_void/gaoler",
    "entity/the_deep_void/forsaken",
    "entity/the_deep_void/rotten_cult_member",
    "entity/the_deep_void/watching_stalker",
    "entity/the_deep_void/void_tentacle",
    "entity/the_deep_void/bog_walker",
    "entity/the_deep_void/centigaze",
    "entity/the_deep_void/void_dweller",
    "entity/the_deep_void/black_fly",
    "entity/the_deep_void/goo_spitter",
    "entity/the_deep_void/death_vulture",
    "entity/the_deep_void/rooted",
    "entity/the_deep_void/mimic",
    "entity/the_deep_void/overseer",
    "entity/the_deep_void/abductor",
    "entity/the_deep_void/stalker"
  ],
  "f_many_eyes": [
    "entity/the_deep_void/eyekin",
    "entity/the_deep_void/eyekin_flying",
    "entity/the_deep_void/beholder",
    "entity/the_deep_void/centigaze",
    "entity/the_deep_void/overseer",
    "entity/the_deep_void/seeker"
  ],
  "f_lavendite": [
    "item/the_deep_void/lavendite_ore"
  ],
  "f_nether_portal": [
    "item/minecraft/nether_portal"
  ],
  "f_pillager": [
    "entity/minecraft/pillager"
  ],
  "f_warden": [
    "entity/minecraft/warden"
  ],
  "f_soul_fire": [
    "item/minecraft/soul_torch",
    "item/minecraft/soul_wall_torch",
    "item/minecraft/soul_lantern",
    "item/minecraft/soul_campfire",
    "item/minecraft/soul_fire"
  ]
}
const CC_RESEARCH = Java.loadClass('com.leclowndu93150.thaumaturge.content.research.ResearchManager')

// KubeJS only hears about advancements that show on the advancement screen, so the hidden ones call this command.
ServerEvents.commandRegistry(event => {
  const { commands: Commands } = event
  CC_DEEDS.forEach(deed => event.register(Commands.literal('cc_discovery').requires(source => source.hasPermission(2)).then(Commands.literal(deed).executes(context => {
    let player = context.source.playerOrException
    if (CC_RESEARCH.complete(player, 'circles_cogs:m_' + deed))
      player.displayClientMessage(Text.translate('message.circles_cogs.discovery.' + deed).darkPurple(), true)
    return 1
  }))))
})

PlayerEvents.loggedIn(event => {
  let player = event.player, known = CC_RESEARCH.of(player)
  CC_DEEDS.forEach(deed => {
    let adv = event.server.advancements.get('circles_cogs:discovery/' + deed)
    if (adv && player.advancements.getOrStartProgress(adv).isDone()) CC_RESEARCH.complete(player, 'circles_cogs:m_' + deed)
  })
  Object.keys(CC_SCANS).forEach(key => {
    if (CC_SCANS[key].some(seen => known.hasCompleted('thaumaturge:scanned/' + seen))) CC_RESEARCH.complete(player, 'circles_cogs:' + key)
  })
})
