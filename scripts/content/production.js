// Drills in unusual sizes and the induced crafters.

const define = require("lib/define");
const block = define.block;
const research = define.research;

/** A drill with an optional water boost, in liquid units per tick. */
function drill(name, requirements, water, props) {
  const result = block(Drill, name, Category.production, requirements, props);
  result.consumeLiquid(Liquids.water, water).boost();
  return result;
}

// Water use follows the drilled area: the 2x2 mechanical drill takes 0.05, the pneumatic 0.058.

const tinyMechanicalDrill = drill("tiny-mechanical-drill", ItemStack.with(Items.copper, 3), 0.0125, {
  size: 1,
  tier: 2,
  drillTime: 600,
  drawMineItem: false,
});
research(tinyMechanicalDrill, Blocks.mechanicalDrill);

const tinyPneumaticDrill = drill("tiny-pneumatic-drill", ItemStack.with(Items.copper, 4, Items.graphite, 3), 0.015, {
  size: 1,
  tier: 3,
  drillTime: 400,
  drawMineItem: false,
});
research(tinyPneumaticDrill, Blocks.pneumaticDrill);

const tinyLaserDrill = drill(
  "tiny-laser-drill",
  ItemStack.with(Items.copper, 25, Items.graphite, 20, Items.titanium, 10, Items.silicon, 20),
  0.036,
  {
    size: 2,
    tier: 4,
    drillTime: 280,
    drawRim: true,
  }
);
tinyLaserDrill.consumePower(0.5);
research(tinyLaserDrill, Blocks.laserDrill);

// The 4x4 drills are a little faster per tile than their 2x2 parents.

const massiveDrill = drill("massive-drill", ItemStack.with(Items.copper, 94, Items.lead, 36), 0.2, {
  size: 4,
  tier: 2,
  drillTime: 560,
});
research(massiveDrill, tinyMechanicalDrill);

const massivePneumaticDrill = drill(
  "massive-pneumatic-drill",
  ItemStack.with(Items.copper, 108, Items.lead, 30, Items.graphite, 36),
  0.24,
  {
    size: 4,
    tier: 3,
    drillTime: 370,
  }
);
research(massivePneumaticDrill, tinyPneumaticDrill);

/** A 3x3 crafter that turns out three items per batch from less input than three vanilla batches. */
function inducedCrafter(name, input, output, parent) {
  const crafter = block(
    GenericCrafter,
    name,
    Category.crafting,
    ItemStack.with(Items.copper, 70, Items.lead, 60, Items.graphite, 55),
    {
      health: 320,
      size: 3,
      craftTime: 30,
      hasPower: true,
      hasItems: true,
      hasLiquids: false,
      outputItem: new ItemStack(output, 3),
      craftEffect: Fx.smeltsmoke,
      ambientSound: Sounds.loopSmelter,
      ambientSoundVolume: 0.07,
    }
  );
  crafter.consumeItems(input);
  crafter.consumePower(1.1);
  return research(crafter, parent);
}

inducedCrafter("better-kiln", ItemStack.with(Items.lead, 2, Items.sand, 2), Items.metaglass, Blocks.kiln);
inducedCrafter("better-silicon-smelter", ItemStack.with(Items.coal, 2, Items.sand, 4), Items.silicon, Blocks.siliconSmelter);
