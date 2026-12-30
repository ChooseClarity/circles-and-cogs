// Circles & Cogs: what the camp of each army looks like (raid_camp.js builds them).
// Every army has its own timber, its own ground, and one thing in the middle that only this army would build.
// Hand-written. p(u, y, v, block): u across, v towards the way in, y up from the ground; the middle is 0, 0 and it has 7 by 7 blocks and 11 high.

// log, plank, fence, slab, stairs: what the camp is built of. ground: what the grass is trodden into. light: a lantern
let CC_CAMP_WOOD = {
  1: { log: 'minecraft:polished_basalt', plank: 'minecraft:nether_bricks', fence: 'minecraft:nether_brick_fence', slab: 'minecraft:nether_brick_slab', stairs: 'minecraft:nether_brick_stairs', ground: ['minecraft:netherrack', 'minecraft:netherrack', 'minecraft:coarse_dirt', 'minecraft:blackstone'] },
  2: { log: 'minecraft:stripped_dark_oak_log', plank: 'minecraft:dark_oak_planks', fence: 'minecraft:dark_oak_fence', slab: 'minecraft:dark_oak_slab', stairs: 'minecraft:dark_oak_stairs', ground: ['minecraft:gravel', 'minecraft:gravel', 'minecraft:andesite', 'minecraft:coarse_dirt'] },
  3: { log: 'aether:skyroot_log', plank: 'aether:skyroot_planks', fence: 'aether:skyroot_fence', slab: 'aether:skyroot_slab', stairs: 'aether:skyroot_stairs', ground: ['aether:aether_dirt', 'aether:quicksoil', 'aether:holystone', 'aether:mossy_holystone'] },
  4: { log: 'minecraft:stripped_crimson_stem', plank: 'minecraft:crimson_planks', fence: 'minecraft:crimson_fence', slab: 'minecraft:crimson_slab', stairs: 'minecraft:crimson_stairs', ground: ['minecraft:coarse_dirt', 'minecraft:soul_soil', 'minecraft:red_terracotta'] },
  5: { log: 'witchery:hawthorn_log', plank: 'witchery:hawthorn_planks', fence: 'witchery:hawthorn_fence', slab: 'witchery:hawthorn_slab', stairs: 'witchery:hawthorn_stairs', ground: ['minecraft:podzol', 'minecraft:moss_block', 'minecraft:podzol', 'minecraft:coarse_dirt'] },
  6: { log: 'the_deep_void:rotten_log', plank: 'the_deep_void:rotten_planks', fence: 'the_deep_void:rotten_fence', slab: 'the_deep_void:rotten_slab', stairs: 'the_deep_void:rotten_stairs', ground: ['minecraft:soul_soil', 'the_deep_void:block_of_bone_pile', 'minecraft:soul_soil', 'minecraft:tuff'] },
  7: { log: 'minecraft:stripped_birch_log', plank: 'minecraft:birch_planks', fence: 'minecraft:birch_fence', slab: 'minecraft:birch_slab', stairs: 'minecraft:birch_stairs', ground: ['minecraft:cobblestone', 'minecraft:honeycomb_block', 'minecraft:gravel', 'minecraft:cobblestone'] },
  8: { log: 'minecraft:mangrove_log', plank: 'minecraft:mangrove_planks', fence: 'minecraft:mangrove_fence', slab: 'minecraft:mangrove_slab', stairs: 'minecraft:mangrove_stairs', ground: ['minecraft:mud', 'minecraft:muddy_mangrove_roots', 'minecraft:moss_block', 'minecraft:mud'] },
  9: { log: 'thaumaturge:log_greatwood', plank: 'thaumaturge:plank_greatwood', fence: 'thaumaturge:fence_greatwood', slab: 'minecraft:dark_oak_slab', stairs: 'minecraft:dark_oak_stairs', ground: ['minecraft:cobbled_deepslate', 'thaumaturge:stone_arcane', 'minecraft:amethyst_block', 'minecraft:gravel'] },
  10: { log: 'minecraft:stripped_oak_log', plank: 'minecraft:oak_planks', fence: 'minecraft:oak_fence', slab: 'minecraft:oak_slab', stairs: 'minecraft:oak_stairs', ground: ['minecraft:smooth_stone'], grid: true },
  11: { log: 'create:andesite_casing', plank: 'create:industrial_iron_block', fence: 'minecraft:iron_bars', slab: 'minecraft:polished_andesite_slab', stairs: 'minecraft:polished_andesite_stairs', ground: ['minecraft:gravel', 'minecraft:light_gray_concrete_powder', 'minecraft:andesite'] },
  12: { log: 'minecraft:polished_blackstone', plank: 'minecraft:polished_blackstone_bricks', fence: 'minecraft:nether_brick_fence', slab: 'minecraft:polished_blackstone_brick_slab', stairs: 'minecraft:polished_blackstone_brick_stairs', ground: ['minecraft:blackstone', 'minecraft:red_nether_bricks', 'minecraft:gilded_blackstone', 'minecraft:blackstone'] },
  13: { log: 'biomancy:flesh_pillar', plank: 'biomancy:packed_flesh', fence: 'biomancy:flesh_fence', slab: 'minecraft:red_nether_brick_slab', stairs: 'minecraft:red_nether_brick_stairs', ground: ['biomancy:flesh', 'minecraft:mud', 'biomancy:fibrous_flesh', 'minecraft:rooted_dirt'] },
  14: { log: 'minecraft:stripped_spruce_log', plank: 'minecraft:spruce_planks', fence: 'minecraft:spruce_fence', slab: 'minecraft:spruce_slab', stairs: 'minecraft:spruce_stairs', ground: ['minecraft:coarse_dirt', 'minecraft:coarse_dirt', 'minecraft:dirt_path', 'minecraft:gravel'] },
  15: { log: 'minecraft:stripped_cherry_log', plank: 'minecraft:cherry_planks', fence: 'minecraft:cherry_fence', slab: 'minecraft:cherry_slab', stairs: 'minecraft:cherry_stairs', ground: ['minecraft:white_wool', 'minecraft:light_blue_wool', 'minecraft:white_concrete_powder', 'minecraft:calcite'] },
  16: { log: 'minecraft:purpur_pillar', plank: 'minecraft:purpur_block', fence: 'minecraft:end_stone_brick_wall', slab: 'minecraft:purpur_slab', stairs: 'minecraft:purpur_stairs', ground: ['minecraft:end_stone', 'minecraft:end_stone', 'minecraft:end_stone_bricks'] },
  17: { log: 'thaumaturge:pillar_eldritch', plank: 'thaumaturge:stone_ancient', fence: 'minecraft:deepslate_brick_wall', slab: 'minecraft:deepslate_tile_slab', stairs: 'minecraft:deepslate_tile_stairs', ground: ['minecraft:deepslate', 'thaumaturge:eldritch_rock', 'minecraft:sculk', 'minecraft:cobbled_deepslate'] }
}

let CC_CAMP_FIRE = 'minecraft:soul_campfire[lit=true,signal_fire=true]'

function ccFill(p, u0, y0, v0, u1, y1, v1, block) { for (let u = u0; u <= u1; u++) for (let y = y0; y <= y1; y++) for (let v = v0; v <= v1; v++) p(u, y, v, block) }
function ccCorners(n, f) { [[-n, -n], [n, -n], [-n, n], [n, n]].forEach(c => f(c[0], c[1])) }

let CC_CAMP_HEART = {
  // The Ashen March: a furnace with no walls, stoked with the ground it stands on
  1: p => {
    ccFill(p, -2, -1, -2, 2, -1, 2, 'minecraft:magma_block')
    ccFill(p, -2, 0, -2, 2, 0, 2, 'minecraft:nether_bricks')
    ccFill(p, -1, 0, -1, 1, 0, 1, 'minecraft:magma_block')
    p(0, 1, 0, CC_CAMP_FIRE)
    ;[[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(c => p(c[0], 1, c[1], 'minecraft:shroomlight'))
    ccCorners(2, (u, v) => {
      ccFill(p, u, 1, v, u, 5, v, 'minecraft:polished_basalt')
      p(u, 6, v, 'minecraft:chiseled_nether_bricks')
      p(u > 0 ? 1 : -1, 6, v, 'minecraft:nether_brick_slab[type=bottom]')
      p(u, 6, v > 0 ? 1 : -1, 'minecraft:nether_brick_slab[type=bottom]')
      p(u, 7, v, 'minecraft:shroomlight')
      p(u > 0 ? 3 : -3, 0, v > 0 ? 3 : -3, 'minecraft:coal_block')
    })
    p(3, 0, 0, 'minecraft:anvil[facing=<front>]')
  },
  // The Night Shift: the engine they are never allowed to leave, and the clock that says why
  2: p => {
    ccFill(p, -2, 0, -1, 2, 0, 1, 'create:andesite_casing')
    ccFill(p, -2, 1, 0, 2, 4, 0, 'create:andesite_casing')
    ccFill(p, -1, 5, 0, 1, 8, 0, 'minecraft:stripped_dark_oak_log')
    ccFill(p, -1, 9, 0, 1, 9, 0, 'minecraft:dark_oak_slab[type=bottom]')
    ;[[-1, 7], [1, 7], [0, 6], [0, 8]].forEach(c => p(c[0], c[1], 1, 'minecraft:redstone_wall_torch[facing=<front>,lit=true]'))
    p(0, 7, 1, 'create:cogwheel[axis=<along>]')
    p(-1, 2, 1, 'create:large_cogwheel[axis=<along>]')
    p(1, 3, 1, 'create:large_cogwheel[axis=<along>]')
    p(2, 1, 1, 'create:cogwheel[axis=<along>]')
    p(-2, 4, 1, 'create:cogwheel[axis=<along>]')
    ccFill(p, -2, 5, 0, -2, 7, 0, 'minecraft:copper_block')
    p(-2, 8, 0, CC_CAMP_FIRE)
    ;[-3, 3].forEach(u => { p(u, 0, 0, 'minecraft:coal_block'); p(u, 1, 0, 'minecraft:redstone_lamp[lit=true]') })
    ;[-2, 0, 2].forEach(u => p(u, 0, 3, 'minecraft:dark_oak_stairs[facing=<front>]')) // seats that face the clock
  },
  // What Fell Through: a piece of the sky, on its way down
  3: p => {
    ccFill(p, -1, -1, -1, 1, -1, 1, 'aether:holystone')
    p(0, 0, 0, CC_CAMP_FIRE)
    ccCorners(2, (u, v) => p(u, 0, v, 'aether:mossy_holystone'))
    p(-3, 0, 1, 'aether:cold_aercloud')
    p(3, 1, -2, 'aether:cold_aercloud')
    ;[[-3, 5, -1], [3, 6, 1], [2, 4, 3], [-2, 4, -3], [3, 5, 2], [-3, 6, 0]].forEach(c => p(c[0], c[1], c[2], 'aether:blue_aercloud'))
    ;[-2, 0, 2].forEach(u => ccFill(p, u, 5, -2 + Math.abs(u) / 2, u, 5, 2 - Math.abs(u) / 2, 'aether:holystone'))
    for (let u = -3; u <= 3; u++) for (let v = -3; v <= 3; v++) {
      let d = Math.abs(u) + Math.abs(v)
      if (d == 0) continue // the smoke goes through
      if (d <= 2) p(u, 5, v, 'aether:holystone')
      if (d <= 4) p(u, 6, v, 'aether:aether_dirt')
      if (d <= 4) p(u, 7, v, 'aether:aether_grass_block')
    }
    ccFill(p, 2, 8, -1, 2, 9, -1, 'aether:skyroot_log')
    ;[[1, 9, -1], [3, 9, -1], [2, 9, 0], [2, 9, -2], [2, 10, -1]].forEach(c => p(c[0], c[1], c[2], 'aether:skyroot_leaves[persistent=true]'))
    p(-2, 8, 1, 'aether:white_flower')
    p(-1, 8, -2, 'aether:purple_flower')
    p(-1, 4, 1, 'aether:holystone')
  },
  // The Crimson Procession: an altar, and an arch to walk under on the way to it
  4: p => {
    ccFill(p, -3, 0, -3, 3, 0, 1, 'minecraft:red_nether_bricks')
    ccFill(p, -2, 1, -3, 2, 1, 0, 'minecraft:red_nether_bricks')
    for (let u = -3; u <= 3; u++) p(u, 0, 2, 'minecraft:red_nether_brick_stairs[facing=<back>]')
    for (let u = -2; u <= 2; u++) p(u, 1, 1, 'minecraft:red_nether_brick_stairs[facing=<back>]')
    p(0, 2, -1, 'minecraft:chiseled_nether_bricks')
    p(0, 3, -1, CC_CAMP_FIRE)
    ;[-1, 1].forEach(s => {
      ccFill(p, 3 * s, 1, -3, 3 * s, 7, -3, 'minecraft:stripped_crimson_stem')
      ccFill(p, s, 8, -3, 2 * s, 8, -3, 'minecraft:red_nether_bricks')
      p(3 * s, 8, -3, 'minecraft:red_nether_brick_wall')
      p(2 * s, 7, -3, 'minecraft:red_nether_brick_stairs[facing=<' + (s > 0 ? 'left' : 'right') + '>,half=top]')
      p(2 * s, 2, -1, 'minecraft:red_candle[candles=4,lit=true]')
      p(s, 2, 0, 'minecraft:red_candle[candles=3,lit=true]')
      p(3 * s, 1, 0, 'minecraft:red_candle[candles=2,lit=true]')
      ccFill(p, 2 * s, 3, -3, 2 * s, 6, -3, 'minecraft:red_wool')
    })
    p(0, 8, -3, 'minecraft:shroomlight')
    p(0, 9, -3, 'minecraft:red_nether_brick_wall')
    p(0, 7, -3, 'minecraft:chain')
    p(0, 6, -3, 'minecraft:lantern[hanging=true]')
  },
  // The Wild Hunt: the stag they never caught
  5: p => {
    ccFill(p, -2, -1, -2, 2, -1, 2, 'minecraft:moss_block')
    ;[[-1, -2], [1, -2], [-1, 1], [1, 1]].forEach(c => ccFill(p, c[0], 0, c[1], c[0], 2, c[1], 'witchery:hawthorn_log'))
    ccFill(p, -1, 3, -2, 1, 4, 1, 'witchery:hawthorn_log[axis=<along>]')
    ccFill(p, 0, 5, 1, 0, 6, 2, 'minecraft:bone_block')
    p(0, 6, 3, 'minecraft:bone_block[axis=<along>]')
    ccFill(p, -1, 5, -2, 1, 5, 0, 'witchery:hawthorn_leaves[persistent=true]')
    p(0, 5, -1, 'minecraft:moss_block')
    ;[-1, 1].forEach(s => {
      p(s, 6, 2, 'minecraft:carved_pumpkin[facing=<' + (s > 0 ? 'left' : 'right') + '>]')
      p(s, 7, 1, 'minecraft:bone_block[axis=<across>]')
      ccFill(p, 2 * s, 7, 1, 2 * s, 9, 1, 'minecraft:bone_block')
      p(3 * s, 9, 1, 'minecraft:bone_block[axis=<across>]')
      p(3 * s, 10, 1, 'minecraft:bone_block')
      p(2 * s, 8, 2, 'minecraft:bone_block[axis=<along>]')
      p(3 * s, 0, -3, 'minecraft:skeleton_skull[rotation=<spin>]')
      p(3 * s, 0, 3, 'minecraft:jack_o_lantern[facing=<front>]')
    })
    p(0, 0, 3, CC_CAMP_FIRE)
  },
  // The Pit Opens: they brought the hole with them
  6: p => {
    for (let u = -3; u <= 3; u++) for (let v = -3; v <= 3; v++) {
      let d = Math.max(Math.abs(u), Math.abs(v)), round = Math.hypot(u, v)
      if (round > 3.7) continue
      p(u, -1, v, d == 3 ? 'the_deep_void:block_of_bone_pile' : 'minecraft:air')
      if (d < 3) p(u, -2, v, round > 2.3 ? 'the_deep_void:block_of_skull_pile' : 'minecraft:air')
      if (d < 3) p(u, -3, v, round > 1.5 ? 'the_deep_void:block_of_bone_pile' : 'minecraft:black_concrete')
    }
    p(0, -2, 0, CC_CAMP_FIRE)
    ;[[3, 0], [-3, 0], [0, 3], [0, -3]].forEach((c, i) => { // ribs, closing over it
      let du = Math.sign(c[0]), dv = Math.sign(c[1])
      ccFill(p, c[0], 0, c[1], c[0], 3 + i % 2, c[1], 'minecraft:bone_block')
      ccFill(p, 2 * du, 4 + i % 2, 2 * dv, 2 * du, 6, 2 * dv, 'minecraft:bone_block')
      p(du, 7, dv, 'minecraft:bone_block')
    })
    ;[[3, 2], [-3, -2], [-2, 3], [2, -3]].forEach(c => p(c[0], 0, c[1], 'minecraft:skeleton_skull[rotation=<spin>]'))
  },
  // The Failed Exchanges: somebody who got as far as the shoulders
  7: p => {
    ccFill(p, -2, 0, -2, 2, 0, 2, 'minecraft:smooth_stone')
    ccFill(p, -1, 1, -1, 1, 1, 1, 'minecraft:smooth_stone')
    ;[-1, 1].forEach(s => { ccFill(p, s, 2, 0, s, 4, 0, 'minecraft:honeycomb_block'); p(3 * s, 0, 3, 'minecraft:cauldron'); p(3 * s, 0, -3, 'minecraft:purple_candle[candles=4,lit=true]') })
    p(1, 4, 0, 'minecraft:cobblestone')
    ccFill(p, -1, 5, 0, 1, 6, 0, 'minecraft:honeycomb_block')
    p(1, 5, 0, 'minecraft:cobblestone')
    p(1, 6, 0, 'minecraft:mossy_cobblestone')
    ccFill(p, -1, 7, 0, 1, 7, 0, 'minecraft:cobblestone')
    ccFill(p, 0, 8, 0, 0, 9, 0, 'minecraft:mossy_cobblestone')
    // one arm up, one arm on the ground
    ccFill(p, -2, 7, 0, -2, 9, 0, 'minecraft:honeycomb_block')
    p(-2, 10, 0, 'minecraft:shroomlight')
    p(2, 7, 0, 'minecraft:cobblestone_stairs[facing=<left>]')
    p(3, 0, 0, 'minecraft:cobblestone')
    p(3, 0, 1, 'minecraft:cobblestone_slab')
    p(0, 1, 2, CC_CAMP_FIRE)
  },
  // What Boiled Over
  8: p => {
    ccFill(p, -1, -1, -1, 1, -1, 1, 'minecraft:magma_block')
    p(0, 0, 0, CC_CAMP_FIRE)
    ccCorners(2, (u, v) => ccFill(p, u, 0, v, u, 1, v, 'minecraft:mangrove_log'))
    for (let y = 2; y <= 4; y++) for (let u = -2; u <= 2; u++) for (let v = -2; v <= 2; v++) {
      let edge = Math.max(Math.abs(u), Math.abs(v)) == 2, corner = Math.abs(u) == 2 && Math.abs(v) == 2
      if (corner && y != 3) continue
      if (y == 2 && !(u == 0 && v == 0)) p(u, y, v, 'minecraft:black_concrete')
      if (y > 2) p(u, y, v, edge ? 'minecraft:black_concrete' : 'minecraft:slime_block')
    }
    ;[[0, 1], [1, 0], [-1, 0], [0, 0], [0, -1]].forEach(c => p(c[0], 5, c[1], 'minecraft:slime_block'))
    ccFill(p, 0, 5, 2, 1, 5, 2, 'minecraft:slime_block') // and over the side
    ccFill(p, 0, 1, 3, 1, 5, 3, 'minecraft:slime_block')
    ccFill(p, -1, 0, 3, 3, 0, 3, 'minecraft:slime_block')
    p(-1, 6, 0, 'minecraft:slime_block')
    ccFill(p, -1, 6, -1, -1, 9, -1, 'minecraft:stripped_mangrove_log') // the spoon
    p(3, 0, -1, 'minecraft:brown_mushroom_block')
  },
  // Instability: the matrix held. Everything around it did not
  9: p => {
    ccFill(p, -1, 0, -1, 1, 0, 1, 'thaumaturge:stone_arcane')
    p(0, 1, 0, CC_CAMP_FIRE)
    ;[[-1, 5, 0], [1, 5, 0], [0, 5, 1], [0, 5, -1], [-1, 6, -1], [-1, 6, 1], [1, 6, -1], [1, 6, 1], [-1, 7, 0], [1, 7, 0], [0, 7, 1], [0, 7, -1], [0, 8, 0]].forEach(c => p(c[0], c[1], c[2], 'minecraft:amethyst_block'))
    p(1, 8, 1, 'minecraft:amethyst_cluster[facing=up]')
    ;[[-3, -3, 5], [3, -3, 4], [-3, 3, 2]].forEach(c => {
      ccFill(p, c[0], 0, c[1], c[0], c[2] - 1, c[1], 'thaumaturge:stone_arcane')
      p(c[0], c[2], c[1], 'minecraft:amethyst_block')
    })
    ccFill(p, 1, 0, 3, 3, 0, 3, 'thaumaturge:stone_arcane') // the fourth pillar lies down
    p(0, 0, 3, 'minecraft:amethyst_block')
    p(-3, 7, -2, 'thaumaturge:stone_arcane') // and pieces have not decided where to land
    p(3, 6, -1, 'thaumaturge:stone_arcane')
    p(2, 8, 2, 'minecraft:amethyst_block')
    p(-2, 4, 3, 'minecraft:cobbled_deepslate')
  },
  // Nine by Nine: three by three by three, and nothing out of line
  10: p => {
    for (let u = -3; u <= 3; u += 3) for (let v = -3; v <= 3; v += 3) for (let y = 0; y <= 6; y += 3) if (!(u == 0 && v == 0)) p(u, y, v, 'create:mechanical_crafter[facing=<front>]')
    for (let u = -3; u <= 3; u += 3) for (let v = -3; v <= 3; v += 3) if (!(u == 0 && v == 0)) { [1, 2, 4, 5].forEach(y => p(u, y, v, 'minecraft:oak_fence')) }
    ;[-3, 3].forEach(k => [-2, -1, 1, 2].forEach(i => { p(i, 6, k, 'minecraft:stripped_oak_log[axis=<across>]'); p(k, 6, i, 'minecraft:stripped_oak_log[axis=<along>]') }))
    p(0, 0, 0, CC_CAMP_FIRE)
    ccCorners(1, (u, v) => p(u, 0, v, 'minecraft:crafting_table'))
  },
  // Mass Production: a line that makes soldiers, or at least their hats
  11: p => {
    ccFill(p, -3, 0, -1, 3, 0, 1, 'create:industrial_iron_block')
    ;[-3, 0, 3].forEach(u => { ccFill(p, u, 1, -1, u, 4, -1, 'create:metal_girder'); p(u, 5, -1, 'create:andesite_casing'); p(u, 5, 0, 'create:andesite_casing') })
    ccFill(p, -3, 5, -1, 3, 5, -1, 'create:andesite_casing')
    ;[-2, -1, 1, 2].forEach(u => { p(u, 5, 0, 'minecraft:smooth_stone_slab[type=bottom]') })
    ;[-3, 0, 3].forEach(u => { p(u, 4, 0, 'create:mechanical_press[facing=<front>]'); p(u, 1, 0, 'create:depot') })
    p(-2, 1, 0, 'create:andesite_casing')
    p(-1, 1, 0, 'create:andesite_casing')
    p(1, 1, 0, 'minecraft:carved_pumpkin[facing=<front>]')
    p(2, 1, 0, 'minecraft:carved_pumpkin[facing=<front>]')
    ccFill(p, 1, 0, 2, 2, 0, 2, 'minecraft:carved_pumpkin[facing=<front>]')
    p(2, 1, 2, 'minecraft:carved_pumpkin[facing=<right>]') // one of them came out wrong
    ccFill(p, -3, 6, -1, -3, 8, -1, 'minecraft:bricks')
    p(-3, 9, -1, CC_CAMP_FIRE)
    p(3, 6, -1, 'minecraft:redstone_lamp[lit=true]')
  },
  // The Price: an altar that has not been fed today
  12: p => {
    ccFill(p, -3, 0, -3, 3, 0, 3, 'minecraft:polished_blackstone_bricks')
    ccFill(p, -1, 0, -1, 1, 0, 1, 'minecraft:red_concrete')
    ;[-1, 1].forEach(s => { ccFill(p, 0, 0, 2 * s, 0, 0, 3 * s, 'minecraft:red_concrete'); ccFill(p, 2 * s, 0, 0, 3 * s, 0, 0, 'minecraft:red_concrete') })
    p(0, 1, 0, 'neovitae:ara_vitae')
    ccCorners(3, (u, v) => {
      ccFill(p, u, 1, v, u, 4, v, 'minecraft:polished_blackstone')
      p(u, 5, v, 'minecraft:chiseled_polished_blackstone')
      p(u, 6, v, u > 0 && v < 0 ? CC_CAMP_FIRE : 'minecraft:redstone_block')
      p(u > 0 ? 2 : -2, 5, v, 'minecraft:polished_blackstone_brick_stairs[facing=<' + (u > 0 ? 'left' : 'right') + '>,half=top]')
      p(u > 0 ? 2 : -2, 4, v, 'minecraft:chain')
      p(u > 0 ? 2 : -2, 3, v, 'minecraft:lantern[hanging=true]')
    })
    ccCorners(2, (u, v) => p(u, 1, v, 'minecraft:red_candle[candles=4,lit=true]'))
  },
  // Rejected Drafts: ribs first, the rest later
  13: p => {
    ccFill(p, -1, -1, -3, 1, -1, 3, 'biomancy:flesh')
    ccFill(p, 0, 7, -3, 0, 7, 3, 'minecraft:bone_block[axis=<along>]')
    ;[-3, -1, 1, 3].forEach((v, i) => [-1, 1].forEach(s => {
      if (i == 2 && s > 0) { ccFill(p, 3, 0, v, 3, 1, v, 'minecraft:bone_block'); return } // this one never grew
      p(2 * s, 0, v, 'minecraft:bone_block')
      ccFill(p, 3 * s, 1, v, 3 * s, 5, v, 'minecraft:bone_block')
      p(2 * s, 6, v, 'minecraft:bone_block')
      p(s, 7, v, 'minecraft:bone_block[axis=<across>]')
    }))
    ccFill(p, 0, 4, -1, 0, 6, 0, 'biomancy:fibrous_flesh') // something hangs in there
    ccFill(p, -1, 4, 0, 1, 5, 0, 'biomancy:primal_flesh')
    p(0, 3, 0, 'biomancy:bio_lantern_yellow')
    ccFill(p, -3, 2, -3, -3, 4, -1, 'biomancy:fibrous_flesh')
    p(-3, 3, -2, 'biomancy:primal_flesh')
    p(0, 0, 2, CC_CAMP_FIRE)
  },
  // The Great Train Robbery: they already have one
  14: p => {
    for (let u = -3; u <= 3; u++) { p(u, -1, 0, 'minecraft:gravel'); p(u, -1, 1, 'minecraft:gravel'); p(u, 0, 2, 'minecraft:rail[shape=<railway>]') }
    ccFill(p, -3, 1, -1, 3, 1, 1, 'create:railway_casing')
    ;[-2, 0, 2].forEach(u => { p(u, 0, 1, 'minecraft:black_concrete'); p(u, 0, -1, 'minecraft:black_concrete') })
    ccFill(p, -3, 2, -1, 0, 3, 1, 'minecraft:black_concrete') // boiler
    ccFill(p, -3, 2, 0, -3, 3, 0, 'minecraft:gray_concrete')
    p(-3, 3, 0, 'minecraft:redstone_lamp[lit=true]')
    ccFill(p, -2, 4, 0, -2, 5, 0, 'minecraft:polished_blackstone_wall')
    p(-2, 6, 0, CC_CAMP_FIRE)
    p(0, 4, 0, 'minecraft:gold_block')
    ccFill(p, 1, 2, -1, 3, 4, 1, 'minecraft:red_concrete') // cab, with its side torn open
    ccFill(p, 2, 2, 0, 2, 4, 1, 'minecraft:air')
    ccFill(p, 1, 5, -1, 3, 5, 1, 'minecraft:spruce_slab[type=bottom]')
    p(1, 3, 1, 'minecraft:red_stained_glass')
    p(2, 2, 0, 'minecraft:barrel[facing=up]')
    p(1, 0, 3, 'minecraft:barrel[facing=<front>]')
    p(2, 0, 3, 'minecraft:barrel[facing=up]')
    p(2, 1, 3, 'minecraft:hay_block')
    p(-1, 0, 3, 'minecraft:tnt')
  },
  // What You Dreamt: whose bed is this
  15: p => {
    ;[[-2, -3], [2, -3], [-2, 3], [2, 3]].forEach(c => { ccFill(p, c[0], 0, c[1], c[0], 0, c[1], 'minecraft:stripped_cherry_log') })
    ccFill(p, -2, 1, -3, 2, 1, 3, 'minecraft:cherry_planks')
    ccFill(p, -2, 2, -3, 2, 2, 3, 'minecraft:white_wool')
    ccFill(p, -2, 3, -1, 2, 3, 3, 'minecraft:light_blue_wool')
    ccFill(p, -2, 3, 1, 2, 3, 1, 'minecraft:cyan_wool')
    ccFill(p, 1, 3, 0, 2, 3, 3, 'minecraft:air') // the covers are thrown back
    ccFill(p, 3, 1, 1, 3, 2, 3, 'minecraft:light_blue_wool')
    ccFill(p, -1, 3, -2, 1, 3, -2, 'minecraft:white_concrete')
    ccFill(p, -2, 3, -3, 2, 5, -3, 'minecraft:stripped_cherry_log')
    ccFill(p, -1, 6, -3, 1, 6, -3, 'minecraft:cherry_slab[type=bottom]')
    ;[-3, 3].forEach(u => ccFill(p, u, 0, -3, u, 1, -3, 'minecraft:cherry_planks'))
    p(-3, 2, -3, 'minecraft:white_candle[candles=3,lit=true]')
    p(3, 2, -3, CC_CAMP_FIRE)
    p(-3, 7, 1, 'minecraft:white_wool') // sheep, counted
    p(-2, 8, 2, 'minecraft:white_wool')
    p(2, 9, -1, 'minecraft:white_wool')
  },
  // The Empty Throne
  16: p => {
    ccFill(p, -3, 0, -3, 3, 0, 1, 'minecraft:end_stone_bricks')
    ccFill(p, -2, 1, -3, 2, 1, 0, 'minecraft:end_stone_bricks')
    for (let u = -3; u <= 3; u++) p(u, 0, 2, 'minecraft:end_stone_brick_stairs[facing=<back>]')
    for (let u = -2; u <= 2; u++) p(u, 1, 1, 'minecraft:end_stone_brick_stairs[facing=<back>]')
    ccFill(p, -1, 2, -3, 1, 7, -3, 'minecraft:purpur_block')
    p(0, 8, -3, 'minecraft:purpur_pillar')
    p(0, 9, -3, 'minecraft:end_rod[facing=up]')
    p(0, 2, -2, 'minecraft:purple_wool')
    ;[-1, 1].forEach(s => {
      ccFill(p, s, 2, -2, s, 3, -2, 'minecraft:purpur_pillar')
      p(s, 8, -3, 'minecraft:end_rod[facing=up]')
      ccFill(p, 2 * s, 2, -3, 2 * s, 4, -3, 'minecraft:purpur_block')
      p(2 * s, 5, -3, 'minecraft:purpur_stairs[facing=<' + (s > 0 ? 'left' : 'right') + '>]')
      ccFill(p, 3 * s, 1, 1, 3 * s, 2, 1, 'minecraft:purpur_pillar')
    })
    p(-3, 3, 1, 'minecraft:end_rod[facing=up]')
    p(3, 3, 1, CC_CAMP_FIRE)
  },
  // The Door Left Open
  17: p => {
    ccFill(p, -3, 0, -1, 3, 0, 1, 'thaumaturge:stone_ancient')
    ;[-1, 1].forEach(s => {
      ccFill(p, 3 * s, 1, 0, 3 * s, 8, 0, 'minecraft:obsidian')
      p(3 * s, 4, 0, 'minecraft:crying_obsidian')
      p(3 * s, 7, 0, 'minecraft:crying_obsidian')
      p(3 * s, 1, 1, 'thaumaturge:stone_ancient')
    })
    ccFill(p, -3, 9, 0, 3, 9, 0, 'minecraft:obsidian')
    p(0, 9, 0, 'minecraft:crying_obsidian')
    p(0, 10, 0, 'thaumaturge:stone_ancient')
    ccFill(p, -2, 1, 0, 0, 8, 0, 'minecraft:black_concrete') // the leaf that is shut, and what is behind the other
    ccFill(p, 1, 1, 0, 2, 8, 0, 'minecraft:light_blue_stained_glass')
    ccFill(p, 1, 1, -1, 2, 8, -1, 'minecraft:sea_lantern')
    ccFill(p, 3, 1, 1, 3, 8, 2, 'minecraft:black_concrete')
    p(0, 4, 1, 'minecraft:polished_blackstone_button[face=wall,facing=<front>]')
    p(-3, 1, 1, CC_CAMP_FIRE)
  }
}

// what the leader has written down. It gives away the plan, for those who get as far as the table
let CC_CAMP_ORDERS = {
  storm: 'We go over the fields, on foot, in the open. Yes, I know. I do not want to hear about the cannons again.',
  ring: 'Everyone goes to their own side of the house and waits for the horn. There are eight sides. If somebody is already standing on yours, you are on the wrong one.',
  siege: 'We make a second camp where they can see it. The drummer plays, and as long as the drummer plays, nobody goes home. So nobody lets anything happen to the drummer.',
  rite: 'Three of you will chant. I will stand between you and grow. It takes three minutes. If the chanting stops early I will be very small, and very angry with all of you.',
  duel: 'No crowd this time. We send our champions one at a time, with good manners, and I go last.',
  drop: 'Forget the door. Forget the walls. We go over all of it and come down in the middle. Bring your own landing.'
}
let CC_CAMP_BOASTS = {
  giants: 'Somebody will have to let my coat out again.', swift: 'Do not try to keep up with me.', fuses: 'If I fall, stand well back.', twice_dead: 'If I fall, give it a moment.',
  thirsty: 'I am told not to drink before the fight. I will be drinking during it.', cold_hands: 'Nobody wanted to shake my hand on it.', skipping: 'If you lose sight of me, good. So have they.'
}

function ccCampBook(raid) {
  let lead = raid.leader, pages = [CC_CAMP_ORDERS[raid.plan] || CC_CAMP_ORDERS.storm]
  pages.push(lead.traits.map(t => CC_CAMP_BOASTS[t]).filter(t => t).join('\n\n'))
  if (raid.grudge) pages.push(lead.killed ? 'I have met ' + lead.killed + ' before. It went well. I would like to do it again.' : 'I have been to that house before. This time I know where the stairs are.')
  pages[pages.length - 1] += '\n\n' + lead.name
  let quote = t => "'" + JSON.stringify({ text: t }).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"
  return '{id:"minecraft:written_book",count:1,components:{"minecraft:written_book_content":{title:"Orders",author:' + JSON.stringify(lead.name) + ',pages:[' + pages.map(quote).join(',') + ']}}}'
}
