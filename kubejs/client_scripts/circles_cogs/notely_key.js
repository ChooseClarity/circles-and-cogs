// Notely opens with N, which already opens the Thaumonomicon. Unless a player has picked their own key, it opens with Ctrl+N.
let notelyKeyDone = false
ClientEvents.tick(event => {
  if (notelyKeyDone) return
  notelyKeyDone = true
  const Modifier = Java.loadClass('net.neoforged.neoforge.client.settings.KeyModifier')
  const Mapping = Java.loadClass('net.minecraft.client.KeyMapping')
  for (const key of Client.options.keyMappings) {
    if (String(key.getName()) == 'key.notely.open' && key.isDefault()) {
      key.setKeyModifierAndCode(Modifier.CONTROL, key.getDefaultKey())
      Mapping.resetMapping()
    }
  }
})
