// Circles & Cogs: what the horde trophies do. Hand-written, not generated.
// Items are in startup_scripts/circles_cogs/trophies.js; who gets one is in hordes_by_finale.js.
// Spare Heart, Fixed Point and Door Ajar are plain attributes on the item and need nothing here.

let $CCCurios = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')
let $CCAttr = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
let $CCAttrMod = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
let $CCEffect = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
let $CCDamageTags = Java.loadClass('net.minecraft.tags.DamageTypeTags')
let $CCWarp = Java.loadClass('com.leclowndu93150.thaumaturge.api.warp.WarpHelper')
let $CCWarpType = Java.loadClass('com.leclowndu93150.thaumaturge.api.warp.WarpType')
let $CCPearl = Java.loadClass('net.minecraft.world.entity.projectile.ThrownEnderpearl')
let $CCTransition = Java.loadClass('net.minecraft.world.level.portal.DimensionTransition')
let $CCPos = Java.loadClass('net.minecraft.core.BlockPos')
let $CCId = Java.loadClass('net.minecraft.resources.ResourceLocation')
let $CCApplicable = Java.loadClass('net.neoforged.neoforge.event.entity.living.MobEffectEvent$Applicable')

let CC_WORN = {}    // player uuid -> { trophy id: true }, refreshed twice a second
let CC_GROUND = {}  // player uuid -> last solid ground: { dim, x, y, z }
let CC_NINTH = {}   // player uuid -> hits landed since the last triple
let ccHalving = false

function ccWears(player, trophy) {
  let worn = CC_WORN[String(player.uuid)]
  return !!worn && worn[trophy] === true
}

function ccReady(player, stack) {
  return !player.getCooldowns().isOnCooldown(stack.item)
}

function ccRest(player, id, ticks) {
  player.getCooldowns().addCooldown(Item.of('kubejs:trophy_' + id).item, ticks)
}

function ccSound(player, sound, pitch) {
  player.server.runCommandSilent('execute at ' + player.username + ' run playsound ' + sound + ' player @a ~ ~ ~ 1 ' + pitch)
}

function ccRefreshWorn(player) {
  let worn = {}
  let inventory = $CCCurios.getCuriosInventory(player)
  let slots = inventory.isPresent() ? inventory.get().getCurios().get('trophy') : null
  for (let i = 0; slots && i < slots.getSlots(); i++) {
    let id = String(slots.getStacks().getStackInSlot(i).id)
    if (id.indexOf('kubejs:trophy_') == 0) worn[id.substring(14)] = true
  }
  CC_WORN[String(player.uuid)] = worn
  return worn
}

function ccMend(stack) {
  if (!stack.isEmpty() && stack.isDamageableItem() && stack.isDamaged()) stack.setDamageValue(stack.getDamageValue() - 1)
}

ServerEvents.tick(event => {
  let server = event.server, now = server.tickCount
  if (now % 5 != 0) return
  server.players.forEach(player => {
    let uuid = String(player.uuid)
    let worn = now % 10 == 0 ? ccRefreshWorn(player) : CC_WORN[uuid]
    if (!worn || !player.isAlive() || player.isSpectator()) return

    if (worn.valkyries_tether) {
      let level = player.level, dim = String(level.dimension)
      let home = CC_GROUND[uuid]
      if (player.y < level.minBuildHeight - 4) {
        if (home && home.dim == dim && !player.isCreative() && !player.isPassenger() && !player.getCooldowns().isOnCooldown(Item.of('kubejs:trophy_valkyries_tether').item)) {
          server.runCommandSilent('execute in ' + dim + ' run tp ' + player.username + ' ' + home.x + ' ' + home.y + ' ' + home.z)
          player.resetFallDistance()
          ccRest(player, 'valkyries_tether', 2400)
          ccSound(player, 'minecraft:entity.enderman.teleport', 0.8)
        }
      } else if (player.onGround()) {
        let below = $CCPos.containing(player.x, player.y - 0.2, player.z)
        if (level.getBlockState(below).isCollisionShapeFullBlock(level, below)) CC_GROUND[uuid] = { dim: dim, x: player.x, y: player.y, z: player.z }
      }
    }
    if (now % 10 != 0) return

    if (worn.banked_coal && player.isOnFire() && !player.isInLava()) player.clearFire()

    let night = worn.punch_card && String(player.level.dimension) == 'minecraft:overworld' && player.level.dayTime() % 24000 >= 12542 && player.level.dayTime() % 24000 < 23460
    let speed = player.getAttribute($CCAttr.BLOCK_BREAK_SPEED)
    // off is a modifier of 0: scripts cannot call removeModifier, its two versions clash
    if (night || speed.hasModifier($CCId.parse('kubejs:trophy_punch_card'))) speed.addOrUpdateTransientModifier(new $CCAttrMod('kubejs:trophy_punch_card', night ? 0.4 : 0, 'add_multiplied_base'))

    if (now % 40 == 0 && worn.stolen_payroll) player.addEffect(new $CCEffect('minecraft:hero_of_the_village', 100, 0, true, false, false))
    if (now % 80 == 0 && worn.interchangeable_part) {
      ccMend(player.mainHandItem)
      ccMend(player.offHandItem)
      player.getArmorSlots().forEach(ccMend)
    }
  })
})

PlayerEvents.loggedOut(event => {
  let uuid = String(event.player.uuid)
  delete CC_WORN[uuid]
  delete CC_GROUND[uuid]
  delete CC_NINTH[uuid]
})

// what kind of damage, such as 'inFire'. (source.type is a function here, and scripts cannot see getMsgId)
function ccHurtBy(source) { return String(source).replace(/^.*\(/, '').replace(')', '') }

EntityEvents.beforeHurt(event => {
  let hurt = event.entity, source = event.source
  if (hurt.isPlayer() && ccWears(hurt, 'banked_coal')) {
    let type = ccHurtBy(source)
    if (type == 'onFire' || type == 'inFire' || type == 'hotFloor') { event.setDamage(0); return }
  }
  let player = source.actual, weapon = source.immediate
  if (!player || !player.isPlayer() || !weapon || !weapon.isPlayer() || !ccWears(player, 'ninth_part')) return // melee only
  let uuid = String(player.uuid)
  if (String(hurt.uuid) == uuid) return
  let hits = (CC_NINTH[uuid] || 0) + 1
  if (hits >= 9) {
    hits = 0
    event.setDamage(event.getDamage() * 3)
    ccSound(player, 'minecraft:entity.player.attack.crit', 0.6)
  }
  CC_NINTH[uuid] = hits
})

EntityEvents.death(event => {
  let killer = event.source.player
  if (killer && event.entity.isMonster() && killer.isAlive() && ccWears(killer, 'thralls_cup')) killer.heal(2)
})

EntityEvents.death('minecraft:player', event => {
  let player = event.entity
  if (!ccWears(player, 'refused_exchange') || player.experienceLevel < 30 || event.source.is($CCDamageTags.BYPASSES_INVULNERABILITY)) return
  player.giveExperienceLevels(-player.experienceLevel)
  player.setHealth(player.maxHealth / 2)
  player.invulnerableTime = 40
  ccSound(player, 'minecraft:item.totem.use', 0.7)
  event.cancel()
})

// Skimming Ladle: turn the harmful effect away and apply one half as long
NativeEvents.onEvent($CCApplicable, event => {
  let player = event.getEntity()
  if (ccHalving || !player.isPlayer() || player.level.isClientSide()) return
  let effect = event.getEffectInstance()
  if (effect.isInfiniteDuration() || effect.getDuration() < 2 || String(effect.getEffect().value().getCategory()) != 'HARMFUL' || !ccWears(player, 'skimming_ladle')) return
  if (!event.getApplicationResult()) return
  event.setResult('do_not_apply')
  ccHalving = true
  try {
    player.addEffect(new $CCEffect(effect.getEffect(), Math.floor(effect.getDuration() / 2), effect.getAmplifier(), effect.isAmbient(), effect.isVisible(), effect.showIcon()))
  } finally {
    ccHalving = false
  }
})

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.event.level.SleepFinishedTimeEvent'), event => {
  event.getLevel().players.forEach(player => {
    if (!player.isSleeping() || !ccWears(player, 'crimson_votive')) return
    let warp = $CCWarp.getWarp(player)
    warp.set($CCWarpType.TEMPORARY, 0)
    warp.reduce($CCWarpType.NORMAL, 1)
  })
})

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.event.entity.EntityTeleportEvent$EnderPearl'), event => {
  if (event.getPearlEntity().getTags().contains('cc_heirless')) event.setAttackDamage(0)
})

ItemEvents.rightClicked('kubejs:trophy_heirless_pearl', event => {
  let player = event.player
  if (!ccReady(player, event.item)) return
  let pearl = new $CCPearl(event.level, player)
  pearl.addTag('cc_heirless')
  pearl.shootFromRotation(player, player.pitch, player.yaw, 0, 1.5, 1)
  event.level.addFreshEntity(pearl)
  ccRest(player, 'heirless_pearl', 60)
  ccSound(player, 'minecraft:entity.ender_pearl.throw', 0.5)
  player.swing(event.hand, true)
})

ItemEvents.rightClicked('kubejs:trophy_huntsmans_horn', event => {
  let player = event.player
  if (!ccReady(player, event.item)) return
  event.level.getEntitiesOfClass(Java.loadClass('net.minecraft.world.entity.Mob'), player.getBoundingBox().inflate(48)).forEach(mob => {
    if (mob.isMonster()) mob.addEffect(new $CCEffect('minecraft:glowing', 400, 0, false, false))
  })
  ccRest(player, 'huntsmans_horn', 900)
  ccSound(player, 'minecraft:item.goat_horn.sound.2', 0.8)
  player.swing(event.hand, true)
})

// room for a player: two free blocks with something to stand on and no lava
function ccRoom(level, pos) {
  let feet = level.getBlockState(pos), head = level.getBlockState(pos.above()), floor = pos.below()
  return feet.getCollisionShape(level, pos).isEmpty() && head.getCollisionShape(level, pos.above()).isEmpty() && feet.getFluidState().isEmpty() && head.getFluidState().isEmpty() &&
    level.getBlockState(floor).isFaceSturdy(level, floor, 'up')
}

ItemEvents.rightClicked('kubejs:trophy_gravekeepers_key', event => {
  let player = event.player
  if (!ccReady(player, event.item)) return
  let death = player.getLastDeathLocation()
  let level = death.isPresent() ? event.server.getLevel(death.get().dimension().location()) : null
  if (!level) {
    player.setStatusMessage(Text.red("You haven't died yet."))
    return
  }
  let at = death.get().pos(), best = null, far = 1e9
  for (let x = -6; x <= 6; x++) for (let y = -6; y <= 6; y++) for (let z = -6; z <= 6; z++) {
    let d = x * x + y * y + z * z
    if (d >= far) continue
    let pos = at.offset(x, y, z)
    if (pos.getY() > level.minBuildHeight && ccRoom(level, pos)) { best = pos; far = d }
  }
  if (!best) {
    player.setStatusMessage(Text.red('There is nowhere to stand where you died.'))
    return
  }
  player.stopRiding()
  event.server.runCommandSilent('execute in ' + level.dimension + ' run tp ' + player.username + ' ' + (best.getX() + 0.5) + ' ' + best.getY() + ' ' + (best.getZ() + 0.5))
  player.resetFallDistance()
  ccRest(player, 'gravekeepers_key', 12000)
  ccSound(player, 'minecraft:block.iron_door.open', 0.6)
})

ItemEvents.rightClicked('kubejs:trophy_way_back', event => {
  let player = event.player
  if (!ccReady(player, event.item)) return
  player.stopRiding()
  // true: a respawn anchor keeps its charge
  player.changeDimension(player.findRespawnPositionAndUseSpawnBlock(true, $CCTransition.DO_NOTHING))
  player.resetFallDistance()
  ccRest(player, 'way_back', 12000)
  ccSound(player, 'minecraft:block.amethyst_block.resonate', 0.7)
})

ServerEvents.tags('item', event => {
  ['banked_coal', 'punch_card', 'valkyries_tether', 'crimson_votive', 'refused_exchange', 'skimming_ladle', 'fixed_point', 'ninth_part', 'interchangeable_part',
    'thralls_cup', 'spare_heart', 'stolen_payroll', 'door_ajar'].forEach(id => event.add('curios:trophy', 'kubejs:trophy_' + id))
})

ServerEvents.recipes(event => {
  event.shaped('kubejs:horde_bell', [' S ', 'III', 'IBI'], { S: 'undeadnights:slimy_rotten_flesh', I: 'minecraft:iron_ingot', B: 'minecraft:bone' }).id('circles_cogs:horde_bell')
})
