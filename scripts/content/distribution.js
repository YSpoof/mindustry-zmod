// Faster conveyors and bridges for items and liquids.

const define = require("lib/define");
const block = define.block;
const research = define.research;

// Bridges come first: the conveyors use them when dragged across an obstacle.

const fasterBridge = block(ItemBridge, "faster-bridge-conveyor", Category.distribution, ItemStack.with(Items.lead, 12, Items.copper, 12), {
  health: 80,
  range: 8,
  // Ticks per item: 20 items a second.
  transportTime: 3,
  hasPower: false,
});
research(fasterBridge, Blocks.itemBridge);

const evenFasterBridge = block(
  ItemBridge,
  "even-faster-bridge-conveyor",
  Category.distribution,
  ItemStack.with(Items.lead, 18, Items.copper, 18, Items.titanium, 10),
  {
    health: 120,
    range: 12,
    // 30 items a second.
    transportTime: 2,
    hasPower: false,
  }
);
research(evenFasterBridge, fasterBridge);

// Twice the speed of the vanilla conveyors, for twice the price.

const fasterConveyor = block(Conveyor, "faster-conveyor", Category.distribution, ItemStack.with(Items.copper, 2), {
  health: 90,
  speed: 0.07,
  displayedSpeed: 10,
  bridgeReplacement: fasterBridge,
});
research(fasterConveyor, Blocks.conveyor);

const fasterTitaniumConveyor = block(
  Conveyor,
  "faster-titanium-conveyor",
  Category.distribution,
  ItemStack.with(Items.copper, 2, Items.lead, 2, Items.titanium, 2),
  {
    health: 130,
    speed: 0.16,
    displayedSpeed: 20,
    bridgeReplacement: evenFasterBridge,
  }
);
research(fasterTitaniumConveyor, Blocks.titaniumConveyor);

// Flow grows with capacity: the vanilla bridge conduit holds 100.

function bridgeConduit(name, requirements, props) {
  const bridge = block(LiquidBridge, name, Category.liquid, requirements, props);
  bridge.hasPower = false;
  bridge.floating = true;
  bridge.canOverdrive = true;
  return bridge;
}

const fasterBridgeConduit = bridgeConduit("faster-bridge-conduit", ItemStack.with(Items.metaglass, 16, Items.graphite, 8), {
  health: 80,
  range: 8,
  liquidCapacity: 200,
  buildCostMultiplier: 0.5,
});
research(fasterBridgeConduit, Blocks.bridgeConduit);

const evenFasterBridgeConduit = bridgeConduit("even-faster-bridge-conduit", ItemStack.with(Items.metaglass, 24, Items.graphite, 12), {
  health: 120,
  range: 12,
  liquidCapacity: 300,
  buildCostMultiplier: 0.9,
});
research(evenFasterBridgeConduit, fasterBridgeConduit);
