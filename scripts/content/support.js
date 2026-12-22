// The Tiny Overdriver and the ZConstructor unit factory.

const define = require("lib/define");
const block = define.block;
const research = define.research;
const units = require("content/units");

// Boosts by 30%, or by 50% over a wider area when fed silicon.
const tinyOverdriver = block(
  OverdriveProjector,
  "tiny-overdriver",
  Category.effect,
  ItemStack.with(Items.lead, 50, Items.silicon, 25, Items.titanium, 50),
  {
    health: 80,
    size: 1,
    range: 48,
    reload: 66,
    speedBoost: 1.3,
    speedBoostPhase: 0.2,
    phaseRangeBoost: 16,
    buildCostMultiplier: 0.8,
  }
);
tinyOverdriver.consumePower(1.5);
tinyOverdriver.consumeItem(Items.silicon).boost();
research(tinyOverdriver, Blocks.mender);

const zconstructor = block(UnitFactory, "zconstructor", Category.units, ItemStack.with(Items.lead, 75, Items.silicon, 40), {
  size: 2,
});
zconstructor.consumePower(1.2);
zconstructor.plans.add(
  new UnitFactory.UnitPlan(units.monoBomb, 60 * 18, ItemStack.with(Items.silicon, 25, Items.lead, 14, Items.coal, 4))
);
research(zconstructor, Blocks.airFactory);
research(units.monoBomb, zconstructor);
