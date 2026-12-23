# Circles & Cogs

A NeoForge 1.21.1 modpack for two. This repository is the pack in [packwiz](https://packwiz.infra.link/) form: Prism Launcher
reads `pack.toml` here on every launch and brings the instance up to date (mods from CurseForge and Modrinth, scripts and configs from here).

## Playing it (Prism Launcher)
1. Add Instance > Minecraft 1.21.1, then Edit > Version > Install Loader > NeoForge 21.1.268.
2. Put `packwiz-installer-bootstrap.jar` (from github.com/packwiz/packwiz-installer-bootstrap/releases) in the instance's `minecraft` folder.
3. Edit > Settings > Custom commands > Pre-launch command:
   `"$INST_JAVA" -jar packwiz-installer-bootstrap.jar https://raw.githubusercontent.com/ChooseClarity/circles-and-cogs/main/pack.toml`
4. Launch. The first launch downloads everything. Two mods (Create: Structures Arise and Farmer's O' Plenty) do not allow automatic downloads; the installer lists them with links.

Spoilers: everything under `kubejs/` and `config/ftbquests/` gives the progression away.
