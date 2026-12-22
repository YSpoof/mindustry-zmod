// Havoc core mechs, the Mono-Bomb and the vanilla Alpha tweak.

const define = require("lib/define");
const set = define.set;
const make = define.make;

/** Core units build for AI teams and take commands otherwise, like the vanilla ones. */
const coreController = (unit) => (unit.team.isAI() ? new BuilderAI(true, 400) : new CommandAI());

function havoc(name, props) {
  const unit = set(new UnitType(name), {
    constructor: () => MechUnit.create(),
    controller: coreController,
    isEnemy: false,
    targetBuildingsMobile: false,
    canBoost: true,
    mechFrontSway: 0.32,
    mechSideSway: 0.6,
    hitSize: 9,
    drag: 0.3,
  });
  return set(unit, props);
}

/** The mirrored missile launcher of the first three Havocs. */
function missileLauncher(x, reload, bullet) {
  return set(new Weapon("zmod-large-core-weapon"), {
    reload: reload,
    x: x,
    y: 2,
    shootY: 3,
    shootCone: 30,
    inaccuracy: 0,
    shootSound: Sounds.shootAlpha,
    rotate: false,
    recoil: 2,
    top: false,
    ejectEffect: Fx.casing1,
    shake: 0.1,
    bullet: make(MissileBulletType, bullet),
  });
}

/** A weapon with an empty sprite, for shots that come out of the body. */
function hiddenWeapon(props) {
  return set(new Weapon("zmod-transparent"), props);
}

const havocMk1 = havoc("havoc-mk1", {
  health: 300,
  armor: 3,
  speed: 0.5,
  boostMultiplier: 3.3,
  accel: 0.5,
  rotateSpeed: 9,
  range: 160,
  itemCapacity: 70,
  mineSpeed: 13,
  mineTier: 1,
  buildSpeed: 1.4,
});
havocMk1.weapons.add(
  missileLauncher(4, 25, {
    damage: 6,
    speed: 3.5,
    lifetime: 75,
    width: 2,
    height: 4,
    knockback: 0.7,
  })
);

const havocMk2 = havoc("havoc-mk2", {
  health: 350,
  armor: 4,
  speed: 0.6,
  boostMultiplier: 3.8,
  accel: 0.6,
  rotateSpeed: 9.5,
  range: 220,
  itemCapacity: 100,
  mineSpeed: 15,
  mineTier: 2,
  buildSpeed: 1.6,
});
havocMk2.weapons.add(
  missileLauncher(4, 20, {
    damage: 7,
    speed: 3.5,
    lifetime: 75,
    width: 4,
    height: 6,
    knockback: 1,
    splashDamage: 1,
    splashDamageRadius: 1.5,
    homingPower: 0.06,
    homingRange: 12,
    fragBullets: 4,
    fragBullet: make(BasicBulletType, {
      damage: 3.5,
      speed: 1.3,
      lifetime: 45,
      width: 4,
      height: 3,
      homingPower: 0.9,
      homingRange: 25,
    }),
  }),
  hiddenWeapon({
    reload: 300,
    x: -1,
    y: 1,
    top: false,
    shootSound: Sounds.shootLancer,
    bullet: make(LaserBulletType, {
      damage: 150,
      width: 15,
      lifetime: 35,
      length: 70,
      shootEffect: Fx.lancerLaserChargeBegin,
      smokeEffect: Fx.none,
    }),
  })
);

const havocMk3 = havoc("havoc-mk3", {
  health: 400,
  armor: 5,
  speed: 0.8,
  boostMultiplier: 4,
  accel: 0.7,
  rotateSpeed: 10,
  range: 250,
  itemCapacity: 120,
  mineSpeed: 17,
  mineTier: 3,
  buildSpeed: 1.8,
});
havocMk3.weapons.add(
  missileLauncher(5, 15, {
    damage: 8,
    speed: 3.5,
    lifetime: 90,
    width: 6,
    height: 8,
    knockback: 1,
    pierce: true,
    pierceCap: 2,
    splashDamage: 2,
    splashDamageRadius: 1.5,
    homingPower: 0.06,
    homingRange: 12,
    fragBullets: 3,
    fragBullet: make(BasicBulletType, {
      damage: 3.5,
      speed: 1.3,
      lifetime: 30,
      width: 4,
      height: 3,
      homingPower: 0.9,
      homingRange: 25,
    }),
  }),
  // One beam from the centre; no mirror, the copy would sit at the same spot.
  hiddenWeapon({
    reload: 600,
    x: 0,
    y: 6.5,
    mirror: false,
    rotate: false,
    top: false,
    continuous: true,
    shootSound: Sounds.beamPlasmaSmall,
    bullet: make(ContinuousLaserBulletType, {
      damage: 13,
      width: 5,
      lifetime: 105,
      length: 65,
      pierce: true,
      incendChance: 0,
      colors: [
        Color.valueOf("0073ff"),
        Color.valueOf("1780ff"),
        Color.valueOf("338fff"),
        Color.valueOf("4296fc"),
        Color.white,
      ],
    }),
  })
);
havocMk3.abilities.add(new RepairFieldAbility(5, 300, 4));

const havocMk4 = havoc("havoc-mk4", {
  health: 450,
  armor: 6,
  speed: 1,
  boostMultiplier: 4.3,
  accel: 0.8,
  rotateSpeed: 10.5,
  range: 260,
  itemCapacity: 150,
  mineSpeed: 19,
  mineTier: 4,
  buildSpeed: 2,
  canDrown: false,
});
havocMk4.weapons.add(
  set(new Weapon("zmod-arc-core-weapon"), {
    reload: 180,
    x: 5,
    y: 2,
    shootY: 2.2,
    alternate: false,
    rotate: false,
    top: false,
    shootSound: Sounds.shootLancer,
    bullet: make(LaserBulletType, {
      damage: 170,
      width: 15,
      lifetime: 40,
      length: 96,
      smokeEffect: Fx.none,
    }),
  }),
  // Centred and mirrored on purpose: shootX makes the two copies fire left and right.
  set(new Weapon("zmod-unit-gatling"), {
    reload: 18,
    x: 0,
    y: 0,
    shootX: 3,
    shootY: 0.6,
    shootCone: 360,
    inaccuracy: 0,
    rotate: false,
    top: true,
    recoil: 0.8,
    shake: 0.3,
    shootSound: Sounds.shootSalvo,
    bullet: make(BasicBulletType, {
      damage: 25,
      speed: 3,
      lifetime: 90,
      width: 10,
      height: 10,
      splashDamage: 3,
      splashDamageRadius: 8,
      knockback: 0.2,
      homingPower: 0.3,
      homingRange: 4,
      shootEffect: Fx.shootSmall,
      smokeEffect: Fx.shootSmallSmoke,
      hitEffect: Fx.hitBulletSmall,
      despawnEffect: Fx.hitBulletSmall,
      fragBullets: 5,
      fragRandomSpread: 0,
      fragBullet: make(BasicBulletType, {
        damage: 10,
        speed: 5,
        lifetime: 5,
        width: 5,
        height: 5,
        splashDamage: 5,
        splashDamageRadius: 8,
        pierce: true,
        pierceBuilding: true,
        pierceCap: 3,
        homingPower: 0.5,
        homingRange: 8,
      }),
    }),
  })
);
havocMk4.abilities.add(new ForceFieldAbility(10, 0.1, 60, 180), new RepairFieldAbility(10, 270, 4));

// A flying carrier that blows itself up: on command, or when it is shot down.
const monoBomb = set(new UnitType("mono-bomb"), {
  constructor: () => PayloadUnit.create(),
  isEnemy: false,
  flying: true,
  lowAltitude: false,
  health: 350,
  armor: 1,
  hitSize: 18,
  speed: 2,
  accel: 0.05,
  drag: 0.01,
  rotateSpeed: 3,
  range: 32,
  engineOffset: 6,
  engineSize: 2,
  buildSpeed: 0.5,
  mineSpeed: 3,
  mineTier: 1,
  // Room for one 3x3 block.
  payloadCapacity: 3 * 3 * Vars.tilePayload,
});
monoBomb.weapons.add(
  make(Weapon, {
    reload: 60,
    x: 0,
    y: 0,
    shootY: 0,
    mirror: false,
    shootCone: 360,
    ignoreRotation: true,
    shootOnDeath: true,
    shake: 3,
    ejectEffect: Fx.none,
    shootSound: Sounds.explosion,
    bullet: make(BulletType, {
      speed: 0,
      instantDisappear: true,
      killShooter: true,
      collides: false,
      collidesTiles: false,
      collidesAir: true,
      hittable: false,
      splashDamage: 200,
      splashDamageRadius: 40,
      // Measure from the edge of the target, so big units are hit too.
      scaledSplashDamage: true,
      // Fires well inside the blast radius.
      rangeOverride: 20,
      hitEffect: Fx.blastExplosion,
    }),
  })
);

// The shard now spawns a Havoc; the Alpha is left as the weak guard of the Wireless Vault.
set(UnitTypes.alpha, {
  health: 100,
  speed: 2.5,
  itemCapacity: 15,
});

module.exports = {
  havocMk1: havocMk1,
  havocMk2: havocMk2,
  havocMk3: havocMk3,
  havocMk4: havocMk4,
  monoBomb: monoBomb,
};
