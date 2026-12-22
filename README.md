# ZMod

A mod for Mindustry v8 (build 160 or newer) that changes how Serpulo plays: your core unit is a ground mech, the Havoc. It also adds turrets, units, drills and faster logistics, and tweaks a few vanilla blocks.

Any code or sprite help would be awesome :)

## Install

In the game: Mods > Import Mod > Import from GitHub > `YSpoof/mindustry-zmod`.

## What it adds

- **Havoc mechs**: every Serpulo core spawns a mech that builds, mines and can fly over obstacles. MK1 to MK3 belong to the vanilla cores, MK4 to the new Core: Next.
- **Core: Next**: a 6x6 core above the Nucleus.
- **Wireless Vault**: build it over a Vault or Container to make that storage part of the core.
- **Turrets**: Double, Enhanced Arc, Air-Arc, Gatling, Hurricane, GCannon, Railgun, T-34.
- **Drills**: 1x1 Tiny Drill and Tiny Pneumatic Drill, 2x2 Tiny Laser Drill, 4x4 Massive Drill and Massive Pneumatic Drill.
- **Logistics**: conveyors at twice the vanilla speed, and longer, faster bridges for items and liquids.
- **Crafting and power**: Induced Kiln, Induced Silicon Smelter, Tiny Thermal Generator, Tiny Overdriver.
- **ZConstructor**: a small factory for the Mono-Bomb, a carrier that explodes on command.
- **Game speed control**: a button at the bottom left of the HUD, x1/4 to x4. Hold it for a slider from x1/256 to x256.

## What it changes in vanilla

- Core: Shard, Foundation and Nucleus have more health; the Shard holds 5000 of each item.
- The Alpha is weaker and only guards the Wireless Vault.
- Core units can respawn above units and turrets, and their shots damage buildings in full.
- The Arc uses less power. The Wave has more range and accuracy.
- Power nodes reach further; the large node takes 20 connections.
- In games you host or play alone: deconstructing refunds everything, waves wait for the previous enemies, and the no-build zone around enemy cores is smaller.

## Development

All content is JavaScript; there are no JSON content files.

```text
mod.hjson            mod metadata
bundles/             names and descriptions (English and pt_BR)
sprites/             images, grouped like scripts/content; the file name is the region name
scripts/main.js      entry point: loads everything below, in order
scripts/lib/         helpers to declare content
scripts/content/     blocks and units, one file per area
scripts/rules.js     game rule tweaks
scripts/ui/          game speed control
```

Content names are stored in saves and research, so never rename one. A name or a field that does not exist stops the mod at load with an error in the log, instead of being ignored.

The game speed control is based on [TimeControl](https://github.com/sk7725/TimeControl) by sk7725.
