// A one-tile thermal generator and longer power lasers.

const define = require("lib/define");
const set = define.set;
const block = define.block;
const research = define.research;

// Same output per heat tile as the 2x2 thermal generator.
const tinyThermalGenerator = block(
  ThermalGenerator,
  "tiny-thermal-generator",
  Category.power,
  ItemStack.with(Items.copper, 10, Items.lead, 13, Items.metaglass, 10, Items.graphite, 9, Items.silicon, 9),
  {
    size: 1,
    powerProduction: 1.8,
    floating: true,
    generateEffect: Fx.redgeneratespark,
    effectChance: 0.011,
    ambientSound: Sounds.loopHum,
    ambientSoundVolume: 0.06,
  }
);
research(tinyThermalGenerator, Blocks.thermalGenerator);

// Vanilla tweaks.
set(Blocks.powerNode, { laserRange: 8 });
set(Blocks.powerNodeLarge, { laserRange: 16, maxNodes: 20 });
set(Blocks.powerSource, { laserRange: 30 });
