// /split_quests: leave the FTB party but keep a copy of everything it has finished, so each player has their own quest book.
// Plain /ftbteams party leave gives back only the progress from before joining. Rejoining merges the two books for good.
// Players who are not in one party vanish from each other's map, so config/xaero/lib/common.cfg shows everyone to everyone.
const $CCQuestFile = Java.loadClass('dev.ftb.mods.ftbquests.quest.ServerQuestFile')
const $CCTeams = Java.loadClass('dev.ftb.mods.ftbteams.api.FTBTeamsAPI')
const $CCSyncTeamData = Java.loadClass('dev.ftb.mods.ftbquests.net.SyncTeamDataMessage')
const $CCNetwork = Java.loadClass('dev.architectury.networking.NetworkManager')

ServerEvents.commandRegistry(event => {
  event.register(event.commands.literal('split_quests').executes(ctx => {
    let player = ctx.source.player
    if (!player) return 0
    let manager = $CCTeams.api().getManager()
    let party = manager.getTeamForPlayerID(player.uuid).get()
    if (!party.isPartyTeam()) {
      player.tell('You already have your own quest progress.')
      return 0
    }
    if (party.getOwner().equals(player.uuid)) {
      player.tell('You own the party and keep its progress. The other player has to run /split_quests.')
      return 0
    }
    let shared = $CCQuestFile.INSTANCE.getOrCreateTeamData(party.getId())
    party.leave(player.uuid)
    let own = $CCQuestFile.INSTANCE.getOrCreateTeamData(manager.getTeamForPlayerID(player.uuid).get().getId())
    own.copyData(shared)
    own.clearCachedProgress()
    own.markDirty()
    $CCNetwork.sendToPlayer(player, new $CCSyncTeamData(own))
    player.tell('You now have your own quest book, with everything the party had finished.')
    return 1
  }))
})
