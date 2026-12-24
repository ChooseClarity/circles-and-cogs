// Long research pages were split in 0.3.62. A page finished before that also finishes the pages split from it, once per player.
const CC_SPLIT = {
  "gunnery": [
    "ov_clockwork"
  ],
  "foundry": [
    "ov_clockwork"
  ],
  "small_engines": [
    "ov_clockwork"
  ],
  "sky_flight": [
    "ov_sky"
  ],
  "worn_metal": [
    "ov_arcana"
  ],
  "plain_trinkets": [
    "ov_arcana"
  ],
  "house_magic": [
    "ov_arcana"
  ],
  "monuments": [
    "ov_arcana_inf"
  ],
  "void_curios": [
    "ov_arcana_inf"
  ],
  "wards_and_poppets": [
    "ov_witch"
  ],
  "night_furniture": [
    "ov_witch"
  ],
  "deep_votives": [
    "ov_blood_inf"
  ],
  "layered_stacks": [
    "ov_storage_inf"
  ],
  "never_lost": [
    "ov_storage_inf"
  ],
  "void_metal": [
    "ov_void_inf"
  ],
  "bloodstone_arms": [
    "ov_void_inf"
  ],
  "lavendite_tools": [
    "ov_void_inf"
  ],
  "all_seeing": [
    "ov_void_inf"
  ],
  "door_anywhere": [
    "ov_void_inf"
  ],
  "loud_answers": [
    "ov_void_inf"
  ],
  "warden_song": [
    "ov_void_inf"
  ],
  "exchange_stones": [
    "artifacts"
  ],
  "exchange_lenses": [
    "artifacts"
  ],
  "keep_out": [
    "artifacts"
  ]
}

PlayerEvents.loggedIn(event => {
  let player = event.player, done = event.server.persistentData, key = 'cc_research_split_' + player.uuid
  if (done.getBoolean(key)) return
  done.putBoolean(key, true)
  let RM = Java.loadClass('com.leclowndu93150.thaumaturge.content.research.ResearchManager'), known = RM.of(player)
  Object.keys(CC_SPLIT).forEach(id => {
    if (CC_SPLIT[id].every(old => known.hasCompleted('circles_cogs:' + old))) RM.complete(player, 'circles_cogs:' + id)
  })
})
