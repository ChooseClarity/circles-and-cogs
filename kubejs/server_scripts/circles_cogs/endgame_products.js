// Circles & Cogs: what the products of the endgame orders do. Hand-written, except the list of chests.
// Items are in startup_scripts/circles_cogs/endgame_orders.js, their recipes in endgame_orders.js next to this file.
// Banquet and Bottled Sky are plain food with effects. Captive Star is fuel: data/create/data_maps/item, data/neoforge/data_maps/item.

let $EOEffect = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
let $EOPos = Java.loadClass('net.minecraft.core.BlockPos')
let $EOBonemealable = Java.loadClass('net.minecraft.world.level.block.BonemealableBlock')
let $EOBush = Java.loadClass('net.minecraft.world.level.block.BushBlock')
let $EOGrowing = Java.loadClass('net.minecraft.world.level.block.GrowingPlantHeadBlock')
let $EOBaby = Java.loadClass('net.minecraft.world.entity.AgeableMob')
let $EOBox = Java.loadClass('net.minecraft.world.phys.AABB')
let $EORegistries = Java.loadClass('net.minecraft.core.registries.Registries')
let $EOKey = Java.loadClass('net.minecraft.resources.ResourceKey')
let $EOId = Java.loadClass('net.minecraft.resources.ResourceLocation')
let $EOParams = Java.loadClass('net.minecraft.world.level.storage.loot.LootParams$Builder')
let $EOSets = Java.loadClass('net.minecraft.world.level.storage.loot.parameters.LootContextParamSets')
let $EOParam = Java.loadClass('net.minecraft.world.level.storage.loot.parameters.LootContextParams')
let $EOData = Java.loadClass('net.minecraft.core.component.DataComponents')
let $EOCustom = Java.loadClass('net.minecraft.world.item.component.CustomData')

function eoSound(player, sound, pitch) {
  player.server.runCommandSilent('execute at ' + player.username + ' run playsound ' + sound + ' player @a ~ ~ ~ 1 ' + pitch)
}

function eoSpend(player, stack) {
  if (!player.isCreative()) stack.shrink(1)
  player.swing()
}

// Whoever runs out of flight high up floats down
ServerEvents.tick(event => {
  if (event.server.tickCount % 20 != 0) return
  event.server.players.forEach(player => {
    let sky = player.getEffect('kubejs:windborne')
    if (sky && sky.getDuration() <= 40 && sky.getDuration() > 0) player.addEffect(new $EOEffect('minecraft:slow_falling', 1200, 0, true, false, true))
  })
})

ItemEvents.rightClicked('kubejs:living_solder', event => {
  let { player, item } = event
  let mended = 0
  let mend = stack => {
    if (stack.isEmpty() || !stack.isDamageableItem() || !stack.isDamaged()) return
    stack.setDamageValue(0)
    mended++
  }
  let inventory = player.getInventory()
  for (let i = 0; i < inventory.getContainerSize(); i++) mend(inventory.getItem(i))
  let worn = Java.loadClass('top.theillusivec4.curios.api.CuriosApi').getCuriosInventory(player)
  if (worn.isPresent()) {
    let slots = worn.get().getEquippedCurios()
    for (let i = 0; i < slots.getSlots(); i++) mend(slots.getStackInSlot(i))
  }
  if (!mended) return
  eoSpend(player, item)
  eoSound(player, 'minecraft:block.smithing_table.use', 1.2)
})

ItemEvents.rightClicked('kubejs:return_ticket', event => {
  let { player, item, server } = event
  let data = item.get($EOData.CUSTOM_DATA)
  let mark = data ? data.copyTag().getCompound('return') : null
  if (!mark || !mark.contains('dim') || player.isShiftKeyDown()) {
    let dim = String(player.level.dimension)
    item.set($EOData.CUSTOM_DATA, $EOCustom.of(NBT.compoundTag({ return: { dim: dim, x: player.x, y: player.y, z: player.z, yaw: player.yaw } })))
    item.set($EOData.LORE, null)
    let name = dim.split(':')[1].split('_').map(w => w.charAt(0).toUpperCase() + w.substring(1)).join(' ')
    item.setLore([Text.gray(name + ', ' + Math.floor(player.x) + ' ' + Math.floor(player.y) + ' ' + Math.floor(player.z))])
    player.swing()
    eoSound(player, 'minecraft:item.lodestone_compass.lock', 1)
    return
  }
  let dim = mark.getString('dim')
  if (!server.getLevel(dim)) return
  eoSound(player, 'minecraft:entity.enderman.teleport', 1.2)
  player.teleportTo(dim, mark.getDouble('x'), mark.getDouble('y'), mark.getDouble('z'), mark.getFloat('yaw'), 0)
  eoSpend(player, item)
  player.resetFallDistance()
  eoSound(player, 'minecraft:entity.enderman.teleport', 1.2)
  player.getCooldowns().addCooldown(Item.of('kubejs:return_ticket').item, 40)
})

// Everything young within eight blocks grows up
function eoSpring(level, center) {
  let grown = 0
  for (let dx = -8; dx <= 8; dx++) for (let dy = -2; dy <= 3; dy++) for (let dz = -8; dz <= 8; dz++) {
    let pos = new $EOPos(center.getX() + dx, center.getY() + dy, center.getZ() + dz)
    let state = level.getBlockState(pos)
    let block = state.getBlock()
    let tall = String(block.id) == 'minecraft:sugar_cane' || String(block.id) == 'minecraft:cactus' || String(block.id) == 'minecraft:nether_wart'
    if (!tall && !(block instanceof $EOBush && block instanceof $EOBonemealable) && !(block instanceof $EOBush && state.isRandomlyTicking()) && !(block instanceof $EOGrowing)) continue
    let before = state
    // short grass and flowers would only spread or drop copies
    if (!state.isRandomlyTicking()) continue
    for (let i = 0; i < 200; i++) {
      state = level.getBlockState(pos)
      if (state.getBlock() != block || !state.isRandomlyTicking()) break
      // bone meal's own growth also works at night, random ticks cover what bone meal can't
      if (block instanceof $EOBonemealable && block.isValidBonemealTarget(level, pos, state)) block.performBonemeal(level, level.random, pos, state)
      else state.randomTick(level, pos, level.random)
    }
    if (level.getBlockState(pos) != before || tall) grown++
  }
  level.getEntitiesOfClass($EOBaby, new $EOBox(center).inflate(8)).forEach(mob => {
    if (!mob.isBaby()) return
    mob.setAge(0)
    grown++
  })
  return grown
}

BlockEvents.rightClicked(event => {
  if (event.item.id != 'kubejs:pocket_spring') return
  let { player, item, level, block } = event
  if (player.getCooldowns().isOnCooldown(item.item) || !eoSpring(level, block.pos)) return
  eoSpend(player, item)
  player.getCooldowns().addCooldown(Item.of('kubejs:pocket_spring').item, 20)
  level.runCommandSilent('particle minecraft:happy_villager ' + block.x + ' ' + (block.y + 1) + ' ' + block.z + ' 4 1 4 0 200')
  eoSound(player, 'minecraft:block.azalea_leaves.place', 0.8)
})

let EO_CHESTS = [
  'aether:chests/dungeon/bronze/bronze_dungeon_reward',
  'aether:chests/dungeon/gold/gold_dungeon_reward',
  'aether:chests/dungeon/gold/gold_dungeon_treasure',
  'aether:chests/dungeon/silver/silver_dungeon_reward',
  'biomancy:chests/vault/chest_reward',
  'biomancy:chests/vault/chest_secret',
  'create_thaumaturgy:chests/engineers_vault',
  'create_thaumaturgy:chests/engineers_workshop',
  'create_thaumaturgy:chests/foundry_hall',
  'create_thaumaturgy:chests/foundry_store',
  'create_thaumaturgy:chests/foundry_vault',
  'deeperdarker:chests/ancient_temple_apex',
  'deeperdarker:chests/ancient_temple_basement',
  'deeperdarker:chests/ancient_temple_fountain',
  'deeperdarker:chests/ancient_temple_secret',
  'farmersdelight:chests/fd_bastion_hoglin_stable',
  'masterfulbotany:chests/andwari_cave',
  'minecraft:chests/ancient_city',
  'minecraft:chests/bastion_bridge',
  'minecraft:chests/bastion_hoglin_stable',
  'minecraft:chests/bastion_other',
  'minecraft:chests/bastion_treasure',
  'minecraft:chests/buried_treasure',
  'minecraft:chests/desert_pyramid',
  'minecraft:chests/end_city_treasure',
  'minecraft:chests/jungle_temple',
  'minecraft:chests/nether_bridge',
  'minecraft:chests/shipwreck_treasure',
  'minecraft:chests/stronghold_corridor',
  'minecraft:chests/stronghold_crossing',
  'minecraft:chests/stronghold_library',
  'minecraft:chests/trial_chambers/reward',
  'minecraft:chests/trial_chambers/reward_ominous',
  'minecraft:chests/woodland_mansion',
  'neovitae:chests/foreman/treasure',
  'neovitae:chests/mines/decent_loot',
  'neovitae:chests/simple_dungeon/bastion',
  'neovitae:chests/standard_dungeon/decent_alchemy',
  'neovitae:chests/standard_dungeon/decent_loot',
  'neovitae:chests/standard_dungeon/decent_smithy',
  'neovitae:chests/standard_dungeon/great_loot',
  'repurposed_structures:chests/ancient_cities/end',
  'repurposed_structures:chests/ancient_cities/nether',
  'repurposed_structures:chests/ancient_cities/ocean',
  'repurposed_structures:chests/bastions/underground/bridge',
  'repurposed_structures:chests/bastions/underground/other',
  'repurposed_structures:chests/bastions/underground/skeleton_horse_stable',
  'repurposed_structures:chests/bastions/underground/treasure',
  'repurposed_structures:chests/fortresses/jungle_center',
  'repurposed_structures:chests/fortresses/jungle_hallway',
  'repurposed_structures:chests/fortresses/jungle_shrine',
  'repurposed_structures:chests/mansions/birch',
  'repurposed_structures:chests/mansions/desert',
  'repurposed_structures:chests/mansions/jungle',
  'repurposed_structures:chests/mansions/mangrove',
  'repurposed_structures:chests/mansions/oak',
  'repurposed_structures:chests/mansions/savanna',
  'repurposed_structures:chests/mansions/snowy',
  'repurposed_structures:chests/mansions/taiga',
  'repurposed_structures:chests/pyramids/dark_forest',
  'repurposed_structures:chests/pyramids/flower_forest',
  'repurposed_structures:chests/pyramids/giant_tree_taiga',
  'repurposed_structures:chests/pyramids/icy',
  'repurposed_structures:chests/pyramids/jungle',
  'repurposed_structures:chests/pyramids/mushroom',
  'repurposed_structures:chests/pyramids/snowy',
  'repurposed_structures:chests/shipwrecks/crimson/treasure',
  'repurposed_structures:chests/shipwrecks/end/treasure',
  'repurposed_structures:chests/shipwrecks/warped/treasure',
  'repurposed_structures:chests/strongholds/nether_hallway',
  'repurposed_structures:chests/temples/basalt',
  'repurposed_structures:chests/temples/crimson',
  'repurposed_structures:chests/temples/ocean',
  'repurposed_structures:chests/temples/soul',
  'repurposed_structures:chests/temples/taiga',
  'repurposed_structures:chests/temples/warped',
  'repurposed_structures:chests/temples/wasteland',
  'the_deep_void:chests/cult_temple',
  'the_deep_void:chests/hunter_cabin',
  'the_deep_void:chests/void_chest_common',
  'the_deep_void:chests/void_chest_treasure',
  'valhelsia_structures:chests/treasure'
]

function eoUnpack(level, player) {
  for (let tries = 0; tries < 10; tries++) {
    let id = EO_CHESTS[Math.floor(Math.random() * EO_CHESTS.length)]
    let table = level.server.reloadableRegistries().getLootTable($EOKey.create($EORegistries.LOOT_TABLE, $EOId.parse(id)))
    let params = new $EOParams(level).withParameter($EOParam.ORIGIN, player.position()).withOptionalParameter($EOParam.THIS_ENTITY, player).create($EOSets.CHEST)
    let loot = table.getRandomItems(params).toArray().filter(stack => !stack.isEmpty())
    if (loot.length > 2) return loot
  }
  return []
}

ItemEvents.rightClicked('kubejs:lost_luggage', event => {
  let { player, item, level } = event
  let loot = eoUnpack(level, player)
  if (!loot.length) return
  eoSpend(player, item)
  loot.forEach(stack => player.give(stack))
  eoSound(player, 'minecraft:block.barrel.open', 0.8)
})
