// Circles & Cogs: the camp of the next raid (raids.js). Idea agreed with Sophie, 2026-12-26: strike first, or trust your walls.
//
// The morning before a raid, its army makes camp 280 to 420 blocks from the base. The camp has one quarter for each twist of the raid:
// a keeper, and guards who already fight by that twist. Kill one keeper and the raid comes without that twist; the other keepers slip away.
// Nobody has to go. The camp is gone when the raid starts.
//
// The camp is made of real blocks, put down when a player first comes near, in places with room for them. Every block it replaces is
// written down and put back later. It never stands near a block with an inventory or where players have spent time.
// State: raid.post in persistentData cc_raid = { x, z, y, base, built, done, crew, homes }, cc_camps (ids whose blocks are still out), cc_camp_<id> (those blocks).
// Hand-written. Test with: /cc_raid camp <rank> [twist,twist], /cc_raid end

let CC_CAMP_NEAR = 280, CC_CAMP_FAR = 420 // blocks from the base
let CC_CAMP_SIZE = [14, 14, 16, 18.5]   // how far out the stakes stand, by number of twists
let CC_CAMP_ROOM = 19                     // no part of a camp is further out than this
let CC_CAMP_LIVED = 12000                 // ticks players may have spent in a chunk where a camp stands
let CC_CAMP_GUARDS = 4                    // guards in a quarter, for one player

// of: what its keeper is called. gone: said when that keeper dies
let CC_KEEPERS = {
  giants: { of: 'Giants', gone: 'The giants are going home' },
  runts: { of: 'the Knee-High', gone: 'The small ones have scattered' },
  swift: { of: 'the Hurry', gone: 'Nobody is in a hurry any more' },
  thin_air: { of: 'Thin Air', gone: 'The air is as heavy as it should be' },
  fuses: { of: 'Short Fuses', gone: 'Their fuses are wet' },
  twice_dead: { of: 'the Twice Dead', gone: 'They will only have to die once' },
  thirsty: { of: 'the Thirsty', gone: 'They have lost their thirst' },
  storm_called: { of: 'the Storm', gone: 'No storm will answer them' },
  unseen: { of: 'the Unseen', gone: 'You will see them coming' },
  cold_hands: { of: 'Cold Hands', gone: 'Their hands are warm again' },
  standards: { of: 'the Banner', gone: 'Nobody will rally to their banners' },
  bad_blood: { of: 'Bad Blood', gone: 'The two armies have made up' },
  baggage: { of: 'the Baggage', gone: 'They have dropped what they were carrying' },
  skipping: { of: 'the Skipping', gone: 'They will stand still for once' }
}

// what lies around in the camp of each army
let CC_CAMP_GOODS = {
  1: ['minecraft:magma_block', 'minecraft:nether_bricks', 'minecraft:coal_block'], 2: ['create:andesite_casing', 'minecraft:redstone_lamp', 'minecraft:barrel'],
  3: ['aether:cold_aercloud', 'aether:quicksoil', 'minecraft:hay_block'], 4: ['minecraft:red_nether_bricks', 'minecraft:bookshelf', 'minecraft:red_wool'],
  5: ['minecraft:mossy_cobblestone', 'minecraft:bone_block', 'minecraft:hay_block'], 6: ['minecraft:bone_block', 'minecraft:soul_soil', 'minecraft:cobbled_deepslate'],
  7: ['minecraft:amethyst_block', 'minecraft:glass', 'minecraft:barrel'], 8: ['minecraft:slime_block', 'minecraft:cauldron', 'minecraft:mossy_cobblestone'],
  9: ['minecraft:chiseled_stone_bricks', 'minecraft:amethyst_block', 'minecraft:bookshelf'], 10: ['create:andesite_casing', 'minecraft:crafting_table', 'minecraft:stone_bricks'],
  11: ['create:andesite_casing', 'minecraft:barrel', 'create:andesite_casing'], 12: ['minecraft:nether_wart_block', 'minecraft:blackstone', 'minecraft:red_nether_bricks'],
  13: ['minecraft:nether_wart_block', 'minecraft:bone_block', 'minecraft:mud'], 14: ['minecraft:barrel', 'minecraft:hay_block', 'minecraft:barrel'],
  15: ['minecraft:cobweb', 'minecraft:bookshelf', 'minecraft:white_wool'], 16: ['minecraft:end_stone', 'minecraft:purpur_block', 'minecraft:end_stone_bricks'],
  17: ['minecraft:obsidian', 'minecraft:crying_obsidian', 'minecraft:blackstone']
}
// these would fly off, vanish or burn while they wait
let CC_CAMP_NOT = ['minecraft:phantom', 'minecraft:vex', 'witchery:insanity', 'witchery:poltergeist', 'witchery:vampire', 'thaumaturge:wisp', 'minecraft:endermite', 'undeadnights:demolition_zombie',
  'thaumaturge:taint_crawler', 'biomancy:primordial_hungry_flesh_blob', // these two leave things growing on the ground
  'thaumaturgicconcilium:crimson_shade'] // fades away before anyone gets there

// a keeper of this army when its leader will not do: the eldritch golem cannot be hurt for a while once it has lost its head
let CC_CAMP_KEEPER = { 7: 'thaumaturgicconcilium:overanimated' }

let ccCampStates = {} // block states by their text

// ---- where

// the base: where an online player sleeps, or else where they stand
function ccCampBase(server) {
  let group = ccGroups(ccFighters(server)).sort((a, b) => b.length - a.length)[0]
  let beds = []
  group.forEach(p => { let bed = p.getRespawnPosition(); if (bed && String(p.getRespawnDimension().location()) == 'minecraft:overworld') beds.push([bed.getX(), bed.getZ()]) })
  return beds[0] || [Math.floor(group[0].x), Math.floor(group[0].z)]
}

// dry, level ground, asked of the world generator so that no new chunks have to be made
function ccCampSite(server, base, not) {
  let level = server.overworld(), source = level.getChunkSource()
  let maker = source.getGenerator(), state = source.randomState()
  let height = (x, z, type) => maker.getBaseHeight(x, z, type, level, state)
  let homes = [base]
  server.players.forEach(p => { let bed = p.getRespawnPosition(); if (bed) homes.push([bed.getX(), bed.getZ()]) })
  let best = null, start = Math.random() * Math.PI * 2
  for (let i = 0; i < 36; i++) {
    let a = start + i * 2.4, d = CC_CAMP_NEAR + Math.random() * (CC_CAMP_FAR - CC_CAMP_NEAR)
    let x = Math.floor(base[0] + Math.cos(a) * d), z = Math.floor(base[1] + Math.sin(a) * d)
    if (homes.some(h => Math.hypot(h[0] - x, h[1] - z) < 200) || (not && Math.hypot(not[0] - x, not[1] - z) < 64)) continue
    let low = 9999, high = -9999, wet = 0
    ;[[0, 0], [10, 0], [-10, 0], [0, 10], [0, -10]].forEach(o => {
      let y = height(x + o[0], z + o[1], $CCHeight.WORLD_SURFACE_WG)
      if (y > height(x + o[0], z + o[1], $CCHeight.OCEAN_FLOOR_WG)) wet++
      low = Math.min(low, y)
      high = Math.max(high, y)
    })
    let bad = high - low + wet * 20
    if (low <= level.minBuildHeight + 1) continue
    if (!best || bad < best.bad) best = { x: x, z: z, y: high, bad: bad }
    if (bad <= 2) break
  }
  return best
}

function ccDirection(from, to) {
  let names = ['east', 'south-east', 'south', 'south-west', 'west', 'north-west', 'north', 'north-east']
  return names[(Math.round(Math.atan2(to.z - from[1], to.x - from[0]) / (Math.PI / 4)) + 8) % 8]
}

// chooses the place for a raid that is still to come
function ccCampPitch(server, raid, not) {
  let base = not ? raid.post.base : ccCampBase(server) // whoever finds that there is no room is far from home
  let site = raid.twists.length > 0 ? ccCampSite(server, base, not) : null
  raid.post = site ? { x: site.x, z: site.z, y: site.y, built: false, done: false, seen: 0, base: base, way: ccDirection(base, site) } : null
  return site != null
}

function ccCampAnnounce(server, raid, moved) {
  if (!raid.post) return
  ccSay(server, [{ text: (moved ? 'They have moved camp to the ' : 'They have made camp to the ') + raid.post.way + ', around ' + raid.post.x + ', ' + raid.post.z + '.', color: 'gold' }, { text: ' ' + ccTwistNames(raid), color: 'gray' }])
}

// ---- building

function ccCampState(text) {
  if (!ccCampStates[text]) {
    let parse = t => $CCState.parseForBlock($CCRegistries.BLOCK.asLookup(), t, false).blockState()
    try { ccCampStates[text] = parse(text) } catch (e) {
      console.warn('Camp: ' + text + ' is not a block state')
      try { ccCampStates[text] = parse(text.split('[')[0]) } catch (e2) { ccCampStates[text] = parse('minecraft:cobblestone') } // a mod is gone
    }
  }
  return ccCampStates[text]
}

// (with one argument, scripts cannot tell the versions of is() apart)
function ccIs(state, tag) { return state.is(tag, s => true) }

function ccStateText(state) {
  let text = String(state) // Block{minecraft:grass_block}[snowy=false]
  return text.substring(6).replace('}', '')
}

function ccCampLoaded(level, x, z, r) {
  for (let cx = (x - r) >> 4; cx <= (x + r) >> 4; cx++) for (let cz = (z - r) >> 4; cz <= (z + r) >> 4; cz++) if (!level.hasChunk(cx, cz)) return false
  return true
}

// a camp being drawn: knows the ground, what is taken, and everything that was replaced
function ccCampPen(level, x, z) {
  let pen = { out: [], names: [], taken: {}, ground: {}, at: {} }
  let soft = state => state.isAir() || ccIs(state, $CCTags.LEAVES) || (state.canBeReplaced() && state.getFluidState().isEmpty()) || ccIs(state, $CCTags.FLOWERS) || ccIs(state, $CCTags.SAPLINGS)
  pen.soft = soft
  // the first free block over the ground of a column: null where there is water, a trunk or something built
  pen.floor = (px, pz) => {
    let key = px + ',' + pz
    if (pen.ground[key] !== undefined) return pen.ground[key]
    let y = level.getHeight($CCHeight.WORLD_SURFACE, px, pz), found = null
    for (let i = 0; i < 40 && y > level.minBuildHeight; i++, y--) {
      let state = level.getBlockState(new $CCBlockPos(px, y - 1, pz))
      if (soft(state)) continue
      if (ccIs(state, $CCTags.DIRT) || ccIs(state, $CCTags.SAND) || ccIs(state, $CCTags.BASE_STONE_OVERWORLD) || ccIs(state, $CCTags.SNOW) || ccIs(state, $CCTags.TERRACOTTA) || ccStateText(state) == 'minecraft:gravel') found = y
      break
    }
    pen.ground[key] = found
    return found
  }
  pen.put = (px, py, pz, text) => {
    let pos = new $CCBlockPos(px, py, pz), old = level.getBlockState(pos)
    if (old.hasBlockEntity() && pen.at[px + ',' + py + ',' + pz] === undefined) return
    let id = name => { let i = pen.names.indexOf(name); return i < 0 ? pen.names.push(name) - 1 : i }
    level.setBlock(pos, ccCampState(text), 18)
    let made = id(ccStateText(level.getBlockState(pos))), key = px + ',' + py + ',' + pz
    if (pen.at[key] === undefined) { pen.at[key] = pen.out.length; pen.out.push([px - x, py, pz - z, id(ccStateText(old)), made]) }
    else pen.out[pen.at[key]][4] = made
  }
  // looks for room for a piece of w by d blocks and h high, near r blocks from the middle, close to angle a. Answers a painter in the piece's own directions
  pen.room = (a, r, w, d, h) => {
    for (let i = 0; i < 60; i++) {
      let aa = a + (Math.random() - 0.5) * i * 0.05, rr = r + (Math.random() - 0.5) * i * 0.12
      let cx = Math.round(x + Math.cos(aa) * rr), cz = Math.round(z + Math.sin(aa) * rr)
      // front = the way to the fire
      let turn = Math.abs(Math.cos(aa)) > Math.abs(Math.sin(aa)) ? (Math.cos(aa) > 0 ? 1 : 3) : (Math.sin(aa) > 0 ? 2 : 0)
      let spin = (u, v) => turn == 0 ? [cx + u, cz + v] : turn == 1 ? [cx - v, cz + u] : turn == 2 ? [cx - u, cz - v] : [cx + v, cz - u]
      let cells = [], low = 9999, high = -9999, fits = true
      for (let u = -Math.floor(w / 2); u <= Math.floor((w - 1) / 2) && fits; u++) for (let v = -Math.floor(d / 2); v <= Math.floor((d - 1) / 2) && fits; v++) {
        let c = spin(u, v), y = pen.taken[c[0] + ',' + c[1]] ? null : pen.floor(c[0], c[1])
        if (y == null) { fits = false; break }
        low = Math.min(low, y)
        high = Math.max(high, y)
        if (high - low > 2) fits = false
        cells.push([c[0], c[1], y])
      }
      if (!fits) continue
      for (let k = 0; k < cells.length && fits; k++) for (let j = 0; j < h; j++) if (!soft(level.getBlockState(new $CCBlockPos(cells[k][0], high + j, cells[k][1])))) { fits = false; break }
      if (!fits) continue
      cells.forEach(c => {
        pen.taken[c[0] + ',' + c[1]] = true
        for (let y = c[2]; y < high; y++) pen.put(c[0], y, c[1], 'minecraft:coarse_dirt')
        for (let y = high; y < high + h; y++) if (!level.getBlockState(new $CCBlockPos(c[0], y, c[1])).isAir()) pen.put(c[0], y, c[1], 'minecraft:air')
      })
      let faces = ['south', 'west', 'north', 'east'] // the way +v points, by turn
      let paint = (u, y, v, text) => {
        let c = spin(u, v)
        // <front>, <back>, <left>, <right> and <across>, <along> in a state follow the piece as it turns
        text = text.replace('<front>', faces[turn]).replace('<back>', faces[(turn + 2) % 4]).replace('<left>', faces[(turn + 3) % 4]).replace('<right>', faces[(turn + 1) % 4])
          .replace('<railway>', turn % 2 == 0 ? 'east_west' : 'north_south').replace('<across>', turn % 2 == 0 ? 'x' : 'z').replace('<along>', turn % 2 == 0 ? 'z' : 'x').replace('<spin>', String([0, 4, 8, 12][turn]))
        pen.put(c[0], high + y, c[1], text)
        return [c[0], high + y, c[1]]
      }
      paint.spot = [cx, high, cz]
      paint.cell = (u, v) => { let c = spin(u, v); return [c[0], high, c[1]] }
      return paint
    }
    return null
  }
  return pen
}

function ccCampBanner(server, raid, at) {
  let layers = ['{pattern:"minecraft:' + CC_PLANS[raid.plan].emblem + '",color:"' + raid.dyes[1] + '"}', '{pattern:"minecraft:' + raid.field + '",color:"' + raid.dyes[1] + '"}', '{pattern:"minecraft:' + raid.mark + '",color:"' + raid.dyes[2] + '"}']
  server.runCommandSilent('data merge block ' + at.join(' ') + ' {patterns:[' + layers.join(',') + ']}')
}

// a ridge tent, open towards the fire. w is 5 or 7
function ccCampTent(wood, paint, w, long, wool, stripe) {
  let half = (w - 1) / 2, v0 = -Math.floor((long + 1) / 2)
  for (let v = 0; v < long; v++) {
    let cloth = v % 2 == 0 ? wool : stripe
    for (let k = 0; k < half; k++) {
      paint(-half + k, k, v0 + v, cloth)
      paint(half - k, k, v0 + v, cloth)
      if (k > 0) { paint(-half + k, k - 1, v0 + v, v == 0 ? cloth : 'minecraft:air'); paint(half - k, k - 1, v0 + v, v == 0 ? cloth : 'minecraft:air') }
    }
    paint(0, half, v0 + v, cloth)
    if (v == 0) for (let y = 0; y < half; y++) paint(0, y, v0, y == half - 1 ? cloth : wood.plank)
  }
  for (let y = 0; y < half; y++) paint(0, y, v0 + long, wood.fence) // the pole that holds the ridge
  paint(0, half, v0 + long, wood.log)
  paint(0, 0, v0 + 1, 'minecraft:hay_block[axis=<across>]')
  if (half > 2) {
    paint(-1, 0, v0 + 1, 'minecraft:hay_block[axis=<across>]')
    paint(1, 0, v0 + 1, 'minecraft:barrel[facing=up]')
    paint(0, 1, v0 + 1, 'minecraft:lantern[hanging=false]')
  }
}

// where the leader sits when at home: a striped canopy over a table and a chair
function ccCampPavilion(server, raid, wood, paint, wool, stripe, carpet) {
  for (let u = -3; u <= 3; u++) for (let v = -3; v <= 3; v++) {
    let ring = Math.max(Math.abs(u), Math.abs(v)), corner = Math.abs(u) == 3 && Math.abs(v) == 3
    paint(u, -1, v, wood.plank)
    if (ring < 3 && v < 3) paint(u, 0, v, carpet)
    if (ring == 3 && !corner) paint(u, 3, v, (u + v + 6) % 2 == 0 ? wool : stripe)
    if (ring <= 2) paint(u, ring == 2 ? 4 : 5, v, (Math.abs(u) + Math.abs(v)) % 2 == 0 ? wool : stripe)
    if (v == -3 && Math.abs(u) < 3) for (let y = 0; y < 3; y++) paint(u, y, v, u % 2 == 0 ? wool : stripe)
    if (corner) { for (let y = 0; y < 3; y++) paint(u, y, v, wood.log); paint(u, 3, v, wood.slab) }
  }
  paint(0, 0, -2, wood.stairs + '[facing=<back>]')
  paint(-1, 0, -2, 'minecraft:barrel[facing=up]')
  paint(1, 0, -2, 'minecraft:candle[candles=3,lit=true]')
  paint(-1, 0, 0, 'minecraft:cartography_table')
  let desk = paint(1, 0, 0, 'minecraft:lectern[facing=<front>,has_book=true]')
  server.runCommandSilent('data merge block ' + desk.join(' ') + ' {Book:' + ccCampBook(raid) + ',Page:0}')
  paint(0, 4, 0, wood.plank)
  paint(0, 3, 0, 'minecraft:lantern[hanging=true]')
  paint(0, 6, 0, wood.fence)
  ccCampBanner(server, raid, paint(0, 7, 0, 'minecraft:' + raid.dyes[0] + '_banner[rotation=<spin>]'))
  ;[-2, 2].forEach(u => ccCampBanner(server, raid, paint(u, 2, 4, 'minecraft:' + raid.dyes[0] + '_wall_banner[facing=<front>]')))
  return paint.cell(-1, -2)
}

function ccCampTower(server, raid, wood, paint) {
  ;[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(c => { for (let y = 0; y < 5; y++) paint(c[0], y, c[1], wood.log) })
  for (let y = 1; y < 4; y += 2) [-1, 1].forEach(s => { paint(0, y, s, wood.fence) })
  for (let u = -2; u <= 2; u++) for (let v = -2; v <= 2; v++) {
    let edge = Math.max(Math.abs(u), Math.abs(v)) == 2
    paint(u, 5, v, wood.plank)
    if (edge) paint(u, 6, v, wood.fence)
    if (Math.abs(u) == 2 && Math.abs(v) == 2) { paint(u, 7, v, wood.fence); paint(u, 8, v, wood.fence) }
    paint(u, 9, v, wood.slab + '[type=bottom]')
  }
  for (let y = 0; y < 5; y++) paint(0, y, 0, wood.log)
  for (let y = 0; y < 6; y++) paint(0, y, 1, 'minecraft:ladder[facing=<front>]')
  paint(0, 10, 0, wood.fence)
  ccCampBanner(server, raid, paint(0, 11, 0, 'minecraft:' + raid.dyes[0] + '_banner[rotation=<spin>]'))
  paint(-1, 8, -1, 'minecraft:lantern[hanging=true]')
  return paint.cell(1, 0)
}

// joins up fences, which are put down without telling their neighbours
function ccCampJoin(level, pen, x, z) {
  pen.out.forEach(b => {
    if (!/fence|_wall\b|bars|chain/.test(pen.names[b[4]]) || pen.names[b[4]].indexOf('banner') >= 0) return
    let pos = new $CCBlockPos(b[0] + x, b[1], b[2] + z)
    let state = $CCBlock.updateFromNeighbourShapes(level.getBlockState(pos), level, pos)
    level.setBlock(pos, state, 18)
    let name = ccStateText(state), i = pen.names.indexOf(name)
    b[4] = i < 0 ? pen.names.push(name) - 1 : i
  })
}

// is this a place where nobody has lived, with enough room? Answers how good it is, or -1
function ccCampRate(level, x, z) {
  let good = 0
  for (let cx = (x - CC_CAMP_ROOM) >> 4; cx <= (x + CC_CAMP_ROOM) >> 4; cx++) for (let cz = (z - CC_CAMP_ROOM) >> 4; cz <= (z + CC_CAMP_ROOM) >> 4; cz++) {
    let chunk = level.getChunk(cx, cz)
    if (chunk.getInhabitedTime() > CC_CAMP_LIVED) return -1
    let built = false // chests and machines on or near the surface
    chunk.getBlockEntitiesPos().forEach(p => { if (p.getY() > level.getHeight($CCHeight.OCEAN_FLOOR, p.getX(), p.getZ()) - 6) built = true })
    if (built) return -1
  }
  let pen = ccCampPen(level, x, z), mid = pen.floor(x, z)
  if (mid == null) return -1
  for (let dx = -14; dx <= 14; dx += 2) for (let dz = -14; dz <= 14; dz += 2) {
    let y = pen.floor(x + dx, z + dz)
    if (y != null && Math.abs(y - mid) <= 3) good++
  }
  // room for what stands in the middle counts for a lot
  let level7 = true, low = 9999, high = -9999
  for (let dx = -3; dx <= 3 && level7; dx++) for (let dz = -3; dz <= 3; dz++) {
    let y = pen.floor(x + dx, z + dz)
    if (y == null) { level7 = false; break }
    low = Math.min(low, y)
    high = Math.max(high, y)
  }
  if (level7 && high - low <= 2) good += 80
  return good
}

// answers whether there was room. Whatever goes wrong, what was replaced is written down
function ccCampBuild(server, raid) {
  let made = {}, data = server.persistentData
  try { return ccCampDraw(server, raid, made) } finally {
    if (made.pen && made.pen.out.length > 0) {
      data.putString('cc_camp_' + raid.id, JSON.stringify({ x: raid.post.x, z: raid.post.z, names: made.pen.names, out: made.pen.out.map(b => b.join(',')).join(';'), goods: raid.post.goods || [] }))
      data.putString('cc_camps', ccCampIds(data).filter(i => i != String(raid.id)).concat([raid.id]).join(','))
    }
  }
}

function ccCampDraw(server, raid, made) {
  let level = server.overworld(), post = raid.post
  let best = null
  for (let dx = -24; dx <= 24; dx += 8) for (let dz = -24; dz <= 24; dz += 8) {
    let good = ccCampRate(level, post.x + dx, post.z + dz)
    if (good >= 0 && (!best || good > best[2])) best = [post.x + dx, post.z + dz, good]
  }
  if (!best || best[2] < 70) return false // of 225 places looked at, and 80 for the middle
  let x = post.x = best[0], z = post.z = best[1]
  let pen = made.pen = ccCampPen(level, x, z), y = post.y = pen.floor(x, z)
  let size = CC_CAMP_SIZE[Math.min(3, raid.twists.length)], far = size / 14.5
  let dye = raid.dyes, wool = 'minecraft:' + dye[0] + '_wool', stripe = 'minecraft:' + dye[1] + '_wool'
  let wood = CC_CAMP_WOOD[raid.armies[0]], goods = []
  raid.armies.forEach(n => CC_CAMP_GOODS[n].forEach(g => { if ($CCRegistries.BLOCK.containsKey(g)) goods.push(g) }))

  // trodden ground, thinner further out
  let worn = Math.floor(size - 1)
  for (let dx = -worn; dx <= worn; dx++) for (let dz = -worn; dz <= worn; dz++) {
    let d = Math.hypot(dx, dz), fy = pen.floor(x + dx, z + dz)
    if (fy == null || Math.random() < d / worn - 0.15) continue
    let under = level.getBlockState(new $CCBlockPos(x + dx, fy - 1, z + dz))
    if (['minecraft:grass_block', 'minecraft:podzol'].indexOf(ccStateText(under).split('[')[0]) < 0) continue
    if (!level.getBlockState(new $CCBlockPos(x + dx, fy, z + dz)).isAir()) { // a plant: both halves, or it would hang there
      pen.put(x + dx, fy, z + dz, 'minecraft:air')
let over = level.getBlockState(new $CCBlockPos(x + dx, fy + 1, z + dz))
      if (!over.isAir() && !ccIs(over, $CCTags.LEAVES) && pen.soft(over)) pen.put(x + dx, fy + 1, z + dz, 'minecraft:air')
    }
    pen.put(x + dx, fy - 1, z + dz, wood.grid ? ((dx + dz) % 2 == 0 ? 'minecraft:smooth_stone' : 'minecraft:polished_andesite') : ccPick(wood.ground))
  }

  // what this army has in the middle, with the fire somewhere in it
  let heart = pen.room(0, 0, 7, 7, 11)
  if (heart) CC_CAMP_HEART[raid.armies[0]](heart)
  else { // no room for that: only a fire
    post.plain = true
    let fire = pen.room(0, 0, 3, 3, 3)
    if (fire) { fire(0, -1, 0, 'minecraft:hay_block'); fire(0, 0, 0, CC_CAMP_FIRE); [-1, 1].forEach(k => { fire(k, 0, 0, wood.log); fire(0, 0, k, wood.log) }) }
  }

  // the leader's pavilion on one side, then a quarter for each twist around the fire
  let turn = Math.random() * Math.PI * 2, parts = raid.twists.length + 1, barrels = []
  let hall = pen.room(turn, 9 * far, 7, 9, 9)
  if (hall) barrels.push(ccCampPavilion(server, raid, wood, hall, wool, stripe, 'minecraft:' + dye[2] + '_carpet'))
  post.homes = raid.twists.map((t, i) => {
    let a = turn + (i + 1) * Math.PI * 2 / parts
    let big = pen.room(a - 0.25, 10 * far, 7, 7, 5)
    if (big) ccCampTent(wood, big, 7, 5, i % 2 == 0 ? wool : stripe, i % 2 == 0 ? stripe : wool)
    let small = pen.room(a + 0.5, 9.5 * far, 5, 6, 4)
    if (small) ccCampTent(wood, small, 5, 4, i % 2 == 0 ? stripe : wool, wool)
    let pole = pen.room(a, 6.5 * far, 1, 1, 4)
    if (pole) { pole(0, 0, 0, wood.fence); pole(0, 1, 0, wood.fence); ccCampBanner(server, raid, pole(0, 2, 0, 'minecraft:' + dye[0] + '_banner[rotation=<spin>]')) }
    let hx = Math.round(x + Math.cos(a) * 6.5 * far), hz = Math.round(z + Math.sin(a) * 6.5 * far), hy = pen.floor(hx, hz)
    return [hx, hy == null ? y : hy, hz]
  })
  let tower = pen.room(turn + Math.PI / parts, 11 * far, 5, 5, 12)
  let look = tower ? ccCampTower(server, raid, wood, tower) : null

  // heaps of what this army carries
  for (let i = 0; i < 5; i++) {
    let heap = pen.room(turn + i * 1.26 + 0.6, (8 + (i % 2) * 3) * far, 3, 2, 3)
    if (!heap) continue
    ;[[-1, 0], [0, 0], [1, 0], [0, -1]].forEach(c => { if (Math.random() < 0.85) heap(c[0], 0, c[1], i == 0 ? 'minecraft:barrel[facing=up]' : ccPick(goods)) })
    if (Math.random() < 0.6) heap(0, 1, 0, ccPick(goods))
    if (i == 0) barrels.push([heap(0, 0, 0, 'minecraft:barrel[facing=up]')].map(c => c)[0])
  }

  // stakes, with gaps to walk in by
  let gaps = [turn + 0.8, turn + 2.9, turn + 4.8]
  for (let i = 0; i < 130; i++) {
    let a = i * Math.PI / 65, px = Math.round(x + Math.cos(a) * size), pz = Math.round(z + Math.sin(a) * size)
    if (gaps.some(g => Math.cos(a - g) > 0.93) || pen.taken[px + ',' + pz]) continue
    let fy = pen.floor(px, pz)
    if (fy == null) continue
    pen.taken[px + ',' + pz] = true
    let tall = (px * 7 + pz * 13 & 3) == 0 ? 3 : 2
    for (let j = 0; j <= tall; j++) if (pen.soft(level.getBlockState(new $CCBlockPos(px, fy + j, pz)))) pen.put(px, fy + j, pz, j == tall ? wood.fence : wood.log)
  }
  gaps.forEach(g => [-0.42, 0.42].forEach(side => {
    let pole = pen.room(g + side, size - 1.5, 1, 1, 4)
    if (pole) { pole(0, 0, 0, wood.fence); pole(0, 1, 0, wood.fence); ccCampBanner(server, raid, pole(0, 2, 0, 'minecraft:' + dye[0] + '_banner[rotation=<spin>]')) }
  }))
  ccCampJoin(level, pen, x, z)

  // some supplies in two of the barrels
  post.goods = []
  barrels.forEach((at, i) => {
    let haul = ccDraw(CC_ARMIES[raid.armies[i % raid.armies.length]].haul, 2)
    let items = haul.map((h, k) => { post.goods.push(h[0]); return '{Slot:' + (11 + k * 4) + 'b,id:"' + h[0] + '",count:' + Math.max(1, Math.round(h[1] * 0.4)) + '}' })
    server.runCommandSilent('data merge block ' + at.join(' ') + ' {Items:[' + items.join(',') + ']}')
  })

  ccCampFill(server, raid, look)
  return true
}

// sends the blocks to the players again, a few times: one who got there very fast can have missed them
function ccCampResend(server, id) {
  let level = server.overworld(), text = String(server.persistentData.getString('cc_camp_' + id))
  let camp = text.length > 2 ? JSON.parse(text) : null
  if (!camp) return
  let places = camp.out.split(';').map(line => { let b = line.split(','); return new $CCBlockPos(parseInt(b[0]) + camp.x, parseInt(b[1]), parseInt(b[2]) + camp.z) })
  ;[60, 200].forEach(t => server.scheduleInTicks(t, () => { if (ccCampLoaded(level, camp.x, camp.z, CC_CAMP_ROOM)) places.forEach(p => level.getChunkSource().blockChanged(p)) }))
}

function ccCampIds(data) { return String(data.getString('cc_camps')).split(',').filter(i => i.length > 0) }

// puts back everything a camp replaced. What players changed since then stays as they left it
function ccCampClear(server, id) {
  let data = server.persistentData, level = server.overworld()
  let text = String(data.getString('cc_camp_' + id))
  let camp = text.length > 2 ? JSON.parse(text) : null
  if (camp && !ccCampLoaded(level, camp.x, camp.z, CC_CAMP_ROOM + 5)) return // later, when somebody comes by
  if (camp) camp.out.split(';').forEach(line => {
    let b = line.split(',').map(n => parseInt(n))
    let pos = new $CCBlockPos(b[0] + camp.x, b[1], b[2] + camp.z), now = level.getBlockState(pos)
    let made = camp.names[b[4]], name = made.split('[')[0], own = ccStateText(now).split('[')[0]
    if (own != name && !(name == 'minecraft:dirt_path' && own == 'minecraft:dirt')) return
    if (name == 'minecraft:barrel') {
      let box = level.getBlock(pos).inventory, theirs = false
      if (box) for (let s = 0; s < box.slots; s++) { let stack = box.getStackInSlot(s); if (!stack.isEmpty() && camp.goods.indexOf(String(stack.id)) < 0) theirs = true }
      if (theirs) return // somebody keeps things in it now
      if (box) for (let s = 0; s < box.slots; s++) box.setStackInSlot(s, Item.of('minecraft:air'))
    }
    level.setBlock(pos, ccCampState(camp.names[b[3]]), 18)
  })
  data.remove('cc_camp_' + id)
  data.putString('cc_camps', ccCampIds(data).filter(i => i != id).join(','))
}

// ---- who is there

function ccCamper(server, raid, group, m, at, tags, extra) {
  let level = server.overworld(), opt = m[4] || {}
  let all = ['cc_raid', 'cc_raid_new', 'cc_camper', 'cc_camp_' + raid.id, 'cc_quarter_' + extra.quarter, 'cc_kind_' + extra.army + '_x'].concat(tags)
  let nbt = '{Tags:[' + all.map(t => '"' + t + '"').join(',') + '],PersistenceRequired:1b' + (extra.nbt || '') + (opt.nbt ? ',' + opt.nbt.substring(1) : '}')
  let mob = null
  for (let i = 0; i < 6 && !mob; i++) { // other mods turn some zombies into something else as they arrive, and those are not ours
    server.runCommandSilent('summon ' + m[0] + ' ' + (at[0] + 0.5) + ' ' + at[1] + ' ' + (at[2] + 0.5) + ' ' + nbt)
    level.getEntitiesWithin(AABB.of(at[0] - 6, at[1] - 6, at[2] - 6, at[0] + 7, at[1] + 7, at[2] + 7)).forEach(e => { if (e.isLiving() && e.tags.contains('cc_raid_new')) mob = e })
  }
  if (!mob) { console.warn('Camp: no ' + m[0]); return null }
  mob.removeTag('cc_raid_new')
  ccRaidDress(group, mob, extra)
  let sight = mob.getAttribute($CCAttributes.FOLLOW_RANGE) // they guard, they do not hunt
  if (sight) sight.setBaseValue(Math.min(14, sight.getBaseValue()))
  if (extra.flag) mob.setItemSlot($CCSlot.HEAD, Item.of(ccBannerText(raid, null)))
  if (mob.getItemBySlot($CCSlot.HEAD).isEmpty()) { // a cap in their colours, which also keeps the sun off
    mob.setItemSlot($CCSlot.HEAD, Item.of('minecraft:leather_helmet[minecraft:unbreakable={},minecraft:dyed_color=' + CC_CAMP_DYES[raid.dyes[0]] + ']'))
  }
  mob.setDropChance($CCSlot.HEAD, 0)
  return mob
}

let CC_CAMP_DYES = { white: 16383998, orange: 16351261, magenta: 13061821, light_blue: 3847130, yellow: 16701501, lime: 8439583, pink: 15961002, gray: 4673362, light_gray: 10329495, cyan: 1481884, purple: 8991416, blue: 3949738, brown: 8606770, green: 6192150, red: 11546150, black: 1908001 }

function ccCampFill(server, raid, look) {
  let level = server.overworld(), post = raid.post
  let near = ccFighters(server).filter(p => Math.hypot(p.x - post.x, p.z - post.z) < 200)
  if (near.length == 0) near = server.players.toArray().slice(0, 1)
  let gear = 0
  near.forEach(p => { gear += ccGear(p) })
  post.crew = near.length
  post.level = Math.max(1, Math.min(5, Math.round(gear / near.length) + Math.floor((raid.rank - 1) / 5)))
  let kinds = raid.roster.map(k => ({ army: k[0], m: ccHordeByNumber(k[0]).mobs[k[1]] })).filter(k => CC_CAMP_NOT.indexOf(k.m[0]) < 0)
  if (kinds.length == 0) kinds = [{ army: raid.armies[0], m: ['undeadnights:horde_zombie'] }]
  let stand = (home, r) => { // a free place near a quarter's fire side
    for (let i = 0; i < 30; i++) {
      let x = home[0] + Math.round((Math.random() - 0.5) * r * 2), z = home[2] + Math.round((Math.random() - 0.5) * r * 2)
      let y = level.getHeight($CCHeight.MOTION_BLOCKING_NO_LEAVES, x, z)
      if (Math.abs(y - home[1]) <= 2 && level.getBlockState(new $CCBlockPos(x, y, z)).isAir() && level.getBlockState(new $CCBlockPos(x, y + 1, z)).isAir() && Math.hypot(x - post.x, z - post.z) > 2) return [x, y, z]
    }
    return home
  }
  let sent = 0
  raid.twists.forEach((t, q) => {
    let group = { rank: raid.rank, twists: [t], armies: raid.armies, level: post.level, crew: post.crew, style: 0, plan: 'camp' }
    let count = Math.max(2, Math.round(CC_CAMP_GUARDS * CC_TWISTS[t].count * (1 + 0.6 * (post.crew - 1)) * Math.min(1.6, 1 + 0.03 * (raid.rank - 1))))
    for (let i = 0; i < count; i++) {
      // with bad blood both armies have to be there
      let from = t == 'bad_blood' ? kinds.filter(k => k.army == raid.armies[i % raid.armies.length]) : kinds
      let k = ccPick(from.length > 0 ? from : kinds)
      if (ccCamper(server, raid, group, k.m, stand(post.homes[q], 4), t == 'standards' && i == 0 ? ['cc_bearer'] : t == 'bad_blood' ? ['cc_blood'] : [], { quarter: q, army: k.army, crowd: true, flag: i == 0 })) sent++
    }
    let army = raid.armies[q % raid.armies.length], name = 'Keeper of ' + CC_KEEPERS[t].of
    let keep = m => ccCamper(server, raid, group, m, stand(post.homes[q], 2), ['cc_keeper', 'cc_keeps_' + t], {
      quarter: q, army: army, traits: [], health: 0.6, most: 2, least: (25 + 25 * post.level) * (1 + 0.6 * (post.crew - 1)),
      nbt: ',CustomNameVisible:1b,CustomName:' + JSON.stringify(JSON.stringify({ text: name, color: 'gold' }))
    })
    let keeper = keep(CC_CAMP_KEEPER[army] ? [CC_CAMP_KEEPER[army]] : ccHordeByNumber(army).mobs[ccLeaderIndex(army)]) || keep(['undeadnights:elite_zombie'])
    if (keeper) { keeper.setCustomName(Text.gold(name)); if (t == 'runts') ccTimes(keeper, $CCAttributes.SCALE, 0.5); sent++ }
  })
  if (look) {
    let group = { rank: raid.rank, twists: [], armies: raid.armies, level: post.level, crew: post.crew, style: 0, plan: 'camp' }
    ccCamper(server, raid, group, ['minecraft:skeleton', 0, 0, 0, { nbt: '{HandItems:[{id:"minecraft:bow",count:1},{}],HandDropChances:[0f,0f]}' }], [look[0], look[1] + 6, look[2]], ['cc_lookout'], { quarter: 0, army: raid.armies[0] })
  }
  console.info('Camp of ' + raid.leader.name + ' at ' + post.x + ' ' + post.y + ' ' + post.z + ': ' + sent + ' in it' + (post.plain ? ', no middle' : '') + ', level ' + post.level + ', ' + raid.twists.join(' '))
}

function ccCampers(server, id) {
  let out = []
  server.overworld().getEntities().forEach(e => { if (e.isLiving() && e.isAlive() && e.tags.contains('cc_camp_' + id)) out.push(e) })
  return out
}

// a keeper is dead: the raid loses that twist, and nobody else at the camp has anything left to keep
function ccCampWon(server, data, raid, keeper) {
  if (raid.post.done) return
  let twist = raid.twists.filter(t => keeper.tags.contains('cc_keeps_' + t))[0]
  if (!twist) return
  raid.post.done = true
  let others = ccCampers(server, raid.id).filter(m => m.tags.contains('cc_keeper') && m != keeper)
  raid.twists = raid.twists.filter(t => t != twist)
  server.players.forEach(p => ccThinAir(p, false))
  ccSay(server, [{ text: CC_KEEPERS[twist].gone + '.', color: 'gold' }].concat(others.length > 0 ? [{ text: others.length > 1 ? ' The other keepers have slipped away.' : ' The other keeper has slipped away.', color: 'yellow' }] : []))
  server.runCommandSilent('execute as @a at @s run playsound minecraft:block.bell.resonate master @s ~ ~ ~ 1 0.7')
  others.forEach(ccVanish)
  ccRaidPut(data, raid)
}

// ends the camp, as the raid starts. Blocks go back when nobody can be standing on them, or when somebody next comes by
function ccCampStrike(server, data, raid) {
  if (!raid.post) return
  ccCampers(server, raid.id).forEach(ccVanish)
  server.players.forEach(p => ccThinAir(p, false))
  raid.post = null
  data.putBoolean('cc_raid_sweep', true)
}

// once a second while a raid is planned and has a camp
function ccCampStep(server, data, raid) {
  let post = raid.post, level = server.overworld()
  let around = server.players.toArray().filter(p => String(p.level.dimension) == 'minecraft:overworld' && !p.isSpectator() && Math.hypot(p.x - post.x, p.z - post.z) < 420)
  let near = around.filter(p => Math.hypot(p.x - post.x, p.z - post.z) < 64)
  server.players.forEach(p => { if (near.indexOf(p) < 0) ccThinAir(p, false) })
  if (around.length == 0) return
  if (!post.built) {
    // the smoke, for those still too far away to see the fire
    for (let i = 0; i < 5; i++) server.runCommandSilent('particle minecraft:campfire_signal_smoke ' + (post.x + Math.random() * 0.8) + ' ' + (post.y + 5 + i * 1.5) + ' ' + (post.z + Math.random() * 0.8) + ' 0 1 0 0.08 0 force')
    if (!around.some(p => Math.hypot(p.x - post.x, p.z - post.z) < 140) || !ccCampLoaded(level, post.x, post.z, 40)) { post.seen = 0; return }
    if (++post.seen < 3) return // chunks that have only just loaded may still be on their way to the player
    let old = [post.x, post.z]
    post.built = true // first, so an error can never build the same camp for ever
    if (!ccCampBuild(server, raid)) { // no room here after all
      post.built = false
      post.tries = (post.tries || 0) + 1
      let tries = post.tries
      if (tries <= 3 && ccFighters(server).length > 0 && ccCampPitch(server, raid, old) && raid.post) { raid.post.tries = tries; ccCampAnnounce(server, raid, true) }
      else raid.post = null
    }
    else ccCampResend(server, raid.id)
    ccRaidPut(data, raid)
    return
  }
  let campers = ccCampers(server, raid.id)
  let foes = near.filter(p => !p.isCreative() && p.isAlive())
  raid.beat = (raid.beat || 0) + 20
  let quarters = post.homes.map((h, q) => campers.filter(m => m.tags.contains('cc_quarter_' + q)))
  quarters.forEach((all, q) => {
    let home = post.homes[q]
    let keeper = all.filter(m => m.tags.contains('cc_keeper'))[0]
    if (keeper && near.length > 0) ccRaidPulse(server, { twists: raid.twists.filter(t => keeper.tags.contains('cc_keeps_' + t)), armies: raid.armies, t: raid.beat }, { group: near.filter(p => Math.hypot(p.x - post.x, p.z - post.z) < 32) }, all)
    // a quarter wakes together: when one is hurt or sees somebody
    let angry = all.some(m => m.health < m.maxHealth || (m.getTarget && m.getTarget() && m.getTarget().isPlayer()))
    all.forEach(m => {
      if (!m.setTarget || m.tags.contains('cc_lookout')) return
      let foe = null, best = angry ? 40 : 13
      foes.forEach(p => { let d = Math.hypot(m.x - p.x, m.y - p.y, m.z - p.z); if (d < best && Math.hypot(p.x - post.x, p.z - post.z) < 48) { best = d; foe = p } })
      let target = m.getTarget()
      if (foe) { if (!target) m.setTarget(foe); return }
      if (target && target.isPlayer()) m.setTarget(null)
      let gone = Math.hypot(m.x - home[0], m.z - home[2])
      if (gone > 30 || Math.abs(m.y - home[1]) > 12) m.setPos(home[0] + 0.5, home[1], home[2] + 0.5) // endermen end up anywhere
      else if (gone > 9) m.getNavigation().moveTo(home[0], home[1], home[2], 1)
    })
  })
}

// nothing in the camp itself kills them, and they only kill each other over bad blood: some of them attack anything that lives
let CC_CAMP_SAFE = ['inWall', 'cramming', 'drown', 'fall', 'cactus', 'hotFloor', 'campfire', 'inFire', 'sweetBerryBush', 'freeze', 'dryout']
EntityEvents.beforeHurt(event => {
  if (event.entity.isPlayer() || !event.entity.tags.contains('cc_camper')) return
  let by = event.source.actual
  if (by && !by.isPlayer() && by.tags.contains('cc_camper') && !(event.entity.tags.contains('cc_blood') && by.tags.contains('cc_blood'))) { event.setDamage(0); return }
  if (CC_CAMP_SAFE.indexOf(ccHurtBy(event.source)) >= 0) event.setDamage(0)
})

// every five seconds: blocks of camps that are over
function ccCampSweep(server, data) {
  let ids = ccCampIds(data)
  if (ids.length == 0) return
  let raid = ccRaidGet(data)
  ids.forEach(id => { if (!raid || !raid.post || String(raid.id) != id) ccCampClear(server, id) })
}

let $CCState = Java.loadClass('net.minecraft.commands.arguments.blocks.BlockStateParser')
let $CCRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
let $CCTags = Java.loadClass('net.minecraft.tags.BlockTags')
let $CCBlock = Java.loadClass('net.minecraft.world.level.block.Block')
