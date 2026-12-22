// Cores: the Havoc assignment, Core: Next and the Wireless Vault.

const define = require("lib/define");
const set = define.set;
const block = define.block;
const research = define.research;
const units = require("content/units");

// Every Serpulo core spawns the Havoc of its tier and is tougher than in vanilla.
set(Blocks.coreShard, { unitType: units.havocMk1, health: 2100, itemCapacity: 5000 });
set(Blocks.coreFoundation, { unitType: units.havocMk2, health: 4000, itemCapacity: 9000 });
set(Blocks.coreNucleus, { unitType: units.havocMk3, health: 8000, itemCapacity: 13000 });

const coreNext = block(
  CoreBlock,
  "core-next",
  Category.effect,
  ItemStack.with(
    Items.copper, 12000,
    Items.lead, 12000,
    Items.thorium, 6000,
    Items.silicon, 9000,
    Items.graphite, 2000,
    Items.titanium, 3000
  ),
  {
    unitType: units.havocMk4,
    health: 12000,
    size: 6,
    itemCapacity: 18000,
    unitCapModifier: 28,
    thrusterLength: 12,
    researchCostMultiplier: 0.03,
  }
);
research(coreNext, Blocks.coreNucleus);

// A vault upgrade that joins the core network: it is a small core that only fits over storage.

/** Whether the vault may take the place of this block: plain storage only, never a core. */
const upgradesFrom = (other) => other instanceof StorageBlock && !(other instanceof CoreBlock) && other.size <= wirelessVault.size;

const wirelessVault = extend(CoreBlock, "wireless-vault", {
  canReplace(other) {
    return this.super$canReplace(other) || upgradesFrom(other);
  },

  canPlaceOn(tile, team, rotation) {
    if (tile == null) return false;
    const state = Vars.state;
    if (state.isEditor() || state.rules.coreBuildAndConfig) return true;

    const core = team.core();
    const affordable = state.rules.infiniteResources || (core != null && core.items.has(wirelessVault.requirements, state.rules.buildCostMultiplier));
    return core != null && affordable && upgradesFrom(tile.block());
  },

  drawPlace(x, y, rotation, valid) {
    const tile = Vars.world.tile(x, y);
    if (tile == null || wirelessVault.canPlaceOn(tile, Vars.player.team(), rotation)) return;

    const hint = upgradesFrom(tile.block()) ? "bar.noresources" : "zmod.wirelessVault.needsStorage";
    wirelessVault.drawPlaceText(Core.bundle.get(hint), x, y, valid);
  },
});

// Cores ignore what they replace, so carry over the items of the old storage. Storage that was
// linked to a core holds nothing of its own.
wirelessVault.buildType = () =>
  extend(CoreBlock.CoreBuild, wirelessVault, {
    overwrote(previous) {
      const items = this.items;
      previous.each((other) => {
        const linked = other instanceof StorageBlock.StorageBuild && other.linkedCore != null;
        if (other.items != null && other.items != items && !linked) items.add(other.items);
      });

      const capacity = this.storageCapacity;
      items.each((item, amount) => items.set(item, Math.min(amount, capacity)));
    },
  });
define.buildable(wirelessVault, Category.effect, ItemStack.with(Items.titanium, 125, Items.thorium, 60, Items.silicon, 200));
set(wirelessVault, {
  unitType: UnitTypes.alpha,
  health: 500,
  size: 3,
  itemCapacity: 2500,
  unitCapModifier: 0,
  buildCostMultiplier: 10,
});
research(wirelessVault, Blocks.coreShard);

// Research of the Havocs follows the core that spawns them.
research(units.havocMk1, Blocks.coreShard);
research(units.havocMk2, Blocks.coreFoundation);
research(units.havocMk3, Blocks.coreNucleus);
research(units.havocMk4, coreNext);

// Core units of every core, also those of other planets and mods: they can respawn above
// units and turrets, and their shots damage buildings in full.
Events.on(ContentInitEvent, () => {
  Vars.content.blocks().each((candidate) => {
    if (!(candidate instanceof CoreBlock)) return;

    const unit = candidate.unitType;
    unit.coreUnitDock = true;
    unit.weapons.each((weapon) => {
      weapon.bullet.buildingDamageMultiplier = 1;
    });
  });
});
