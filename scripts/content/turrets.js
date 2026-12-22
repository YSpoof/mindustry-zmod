// Turrets, and the tweaks to the vanilla Arc and Wave.

const define = require("lib/define");
const set = define.set;
const make = define.make;
const block = define.block;
const research = define.research;

const red = Color.valueOf("ff0000");

/** A small machine-gun round, as fired by the Double. */
function round(props) {
  return set(
    make(BasicBulletType, {
      speed: 5,
      lifetime: 50,
      width: 7,
      height: 12,
      ammoMultiplier: 2,
      shootEffect: Fx.shootSmall,
      smokeEffect: Fx.shootSmallSmoke,
    }),
    props
  );
}

const double = block(ItemTurret, "double", Category.turret, ItemStack.with(Items.copper, 35, Items.lead, 15, Items.graphite, 5), {
  health: 280,
  size: 1,
  reload: 12,
  range: 180,
  maxAmmo: 50,
  inaccuracy: 4,
  rotateSpeed: 8,
  heatColor: red,
  shootSound: Sounds.shootDuo,
  ammoUseEffect: Fx.casing1,
});
double.ammo(
  Items.copper, round({ damage: 14 }),
  Items.lead, round({ damage: 14, speed: 4 }),
  Items.graphite, round({ damage: 17, ammoMultiplier: 4 }),
  Items.pyratite, round({
    damage: 18,
    status: StatusEffects.burning,
    frontColor: Color.valueOf("feb380"),
    backColor: Color.valueOf("ea8878"),
  }),
  Items.silicon, make(MissileBulletType, {
    damage: 16,
    speed: 5,
    lifetime: 60,
    width: 7,
    height: 12,
    homingPower: 0.04,
    ammoMultiplier: 5,
    shootEffect: Fx.shootSmall,
    smokeEffect: Fx.shootSmallSmoke,
  }),
  Items.titanium, round({ damage: 16, lifetime: 60, pierce: true })
);
research(double, Blocks.duo);

/** Shared look and feel of the two Arc variants. */
function arc(name, requirements, props, lightning) {
  const turret = block(PowerTurret, name, Category.turret, requirements, {
    health: 320,
    size: 1,
    shootCone: 30,
    rotateSpeed: 100,
    recoil: 1,
    recoilTime: 0.02,
    cooldownTime: 0.02,
    heatColor: red,
    shootSound: Sounds.shootArc,
    shootEffect: Fx.lightningShoot,
    shootType: make(LightningBulletType, lightning),
  });
  return set(turret, props);
}

// A lightning bolt reaches about 6 units per length step; keep range and length in line.
const enhancedArc = arc(
  "enhanced-arc",
  ItemStack.with(Items.copper, 150, Items.lead, 150, Items.silicon, 20),
  { range: 144, reload: 20, targetAir: false, targetGround: true },
  { damage: 20, lightningLength: 24 }
);
enhancedArc.consumePower(4.5);
research(enhancedArc, Blocks.arc);

const airArc = arc(
  "air-arc",
  ItemStack.with(Items.copper, 150, Items.lead, 150, Items.graphite, 20),
  { range: 132, reload: 15, targetAir: true, targetGround: false },
  { damage: 22, lightningLength: 22, collidesAir: true, collidesGround: false }
);
airArc.consumePower(3.3);
research(airArc, enhancedArc);

const gatling = block(
  ItemTurret,
  "gatling",
  Category.turret,
  ItemStack.with(Items.copper, 250, Items.lead, 60, Items.graphite, 55, Items.silicon, 35),
  {
    health: 900,
    size: 2,
    reload: 6,
    range: 200,
    recoil: 1.8,
    xRand: 1,
    inaccuracy: 1,
    rotateSpeed: 3.4,
    targetAir: false,
    targetGround: true,
    heatColor: red,
    shootSound: Sounds.shootSalvo,
    ammoUseEffect: Fx.casing1,
  }
);
gatling.ammo(
  Items.copper, make(BasicBulletType, {
    damage: 18,
    speed: 4,
    lifetime: 48,
    width: 10,
    height: 7,
    splashDamage: 6,
    splashDamageRadius: 3,
    knockback: 0.2,
    ammoMultiplier: 3,
    shootEffect: Fx.shootBig,
    smokeEffect: Fx.shootBigSmoke,
    hitEffect: Fx.hitBulletBig,
    despawnEffect: Fx.hitBulletBig,
  }),
  Items.graphite, make(BasicBulletType, {
    damage: 3,
    speed: 8,
    lifetime: 50,
    width: 8,
    height: 6,
    splashDamage: 5,
    splashDamageRadius: 40,
    pierce: true,
    knockback: 0,
    homingPower: 0.5,
    homingRange: 120,
    ammoMultiplier: 5,
    shootEffect: Fx.shootBig,
  })
);
research(gatling, double);

const hurricane = block(ItemTurret, "hurricane", Category.turret, ItemStack.with(Items.lead, 65, Items.copper, 50, Items.graphite, 40), {
  health: 800,
  size: 2,
  reload: 36,
  range: 200,
  maxAmmo: 48,
  ammoPerShot: 4,
  inaccuracy: 10,
  xRand: 1,
  shootCone: 10,
  recoil: 5,
  rotateSpeed: 4,
  targetAir: false,
  targetGround: true,
  heatColor: red,
  shootSound: Sounds.shootFuse,
});
hurricane.shoot.shots = 8;
hurricane.ammo(
  Items.lead, make(BasicBulletType, {
    damage: 20,
    speed: 10,
    lifetime: 20,
    width: 4,
    height: 12,
    hitEffect: Fx.blastExplosion,
    shootEffect: Fx.producesmoke,
    smokeEffect: Fx.hitBulletBig,
  }),
  // Pellets that split into slow homing shards.
  Items.titanium, make(BasicBulletType, {
    damage: 17,
    speed: 7,
    lifetime: 30,
    splashDamage: 1,
    splashDamageRadius: 3,
    fragBullets: 1,
    fragBullet: make(BasicBulletType, {
      damage: 8,
      speed: 3,
      lifetime: 60,
      width: 6,
      height: 5,
      splashDamage: 10,
      splashDamageRadius: 10,
      homingPower: 0.1,
      homingRange: 120,
      fragBullets: 1,
      fragBullet: make(BasicBulletType, {
        damage: 4,
        speed: 1,
        lifetime: 40,
        width: 4,
        height: 3,
        homingPower: 0.1,
        homingRange: 25,
      }),
    }),
  }),
  Items.blastCompound, make(BasicBulletType, {
    damage: 18,
    speed: 7,
    lifetime: 30,
    splashDamage: 8,
    splashDamageRadius: 32,
    ammoMultiplier: 4,
    frontColor: Color.valueOf("feb380"),
    backColor: Color.valueOf("ea8878"),
    hitEffect: Fx.blastExplosion,
    shootEffect: Fx.producesmoke,
    smokeEffect: Fx.hitBulletBig,
  })
);
research(hurricane, double);

const gcannon = block(
  ItemTurret,
  "gcannon",
  Category.turret,
  ItemStack.with(Items.copper, 255, Items.lead, 65, Items.graphite, 60, Items.silicon, 40),
  {
    health: 1000,
    size: 2,
    reload: 210,
    range: 360,
    recoil: 3,
    inaccuracy: 0,
    rotateSpeed: 2,
    targetAir: false,
    targetGround: true,
    heatColor: red,
    shootSound: Sounds.shootArtillery,
    ammoUseEffect: Fx.casing2,
  }
);
gcannon.ammo(
  // One heavy shell that bursts into piercing fragments.
  Items.titanium, make(BasicBulletType, {
    damage: 30,
    speed: 3,
    lifetime: 120,
    width: 35,
    height: 30,
    splashDamage: 5,
    splashDamageRadius: 16,
    knockback: 0.2,
    ammoMultiplier: 1,
    shootEffect: Fx.shootBig,
    smokeEffect: Fx.shootBigSmoke,
    hitEffect: Fx.hitBulletBig,
    despawnEffect: Fx.hitBulletBig,
    fragBullets: 15,
    fragRandomSpread: 90,
    fragBullet: make(BasicBulletType, {
      damage: 10,
      speed: 5,
      lifetime: 40,
      width: 9,
      height: 19,
      splashDamage: 3,
      splashDamageRadius: 8,
      pierce: true,
      pierceCap: 2,
      pierceBuilding: true,
    }),
  })
);
research(gcannon, Blocks.hail);

const railgun = block(PowerTurret, "railgun", Category.turret, ItemStack.with(Items.copper, 120, Items.lead, 140, Items.silicon, 80), {
  health: 900,
  size: 2,
  reload: 16,
  // Just inside the laser length, so every shot can reach its target.
  range: 175,
  recoil: 4,
  recoilTime: 0.03,
  cooldownTime: 0.01,
  inaccuracy: 1,
  rotateSpeed: 7,
  heatColor: Color.valueOf("c10000"),
  shootSound: Sounds.shootLancer,
  shootType: make(LaserBulletType, {
    damage: 19,
    width: 30,
    lifetime: 18,
    length: 180,
    sideAngle: 90,
    sideLength: 90,
    sideWidth: 2,
    shootEffect: Fx.lancerLaserChargeBegin,
    smokeEffect: Fx.none,
  }),
});
railgun.shoot.shots = 2;
railgun.consumePower(15);
research(railgun, Blocks.lancer);

/** One stage of the T-34 cluster missile. */
function missile(props) {
  return make(MissileBulletType, props);
}

const t34 = block(
  ItemTurret,
  "t-34",
  Category.turret,
  ItemStack.with(Items.copper, 350, Items.lead, 100, Items.graphite, 60, Items.silicon, 45),
  {
    health: 2000,
    size: 2,
    reload: 70,
    range: 400,
    recoil: 3,
    xRand: 6,
    inaccuracy: 0,
    shootCone: 5,
    rotateSpeed: 2,
    targetAir: true,
    targetGround: true,
    shootSound: Sounds.shootMissile,
    ammoUseEffect: Fx.fireSmoke,
  }
);
t34.shoot.shots = 3;
t34.ammo(
  Items.silicon, missile({
    damage: 35,
    speed: 1.8,
    lifetime: 250,
    splashDamage: 65,
    splashDamageRadius: 15,
    homingPower: 0.05,
    homingRange: 100,
    frontColor: Color.valueOf("ffff00"),
    backColor: Color.valueOf("00ffff"),
    fragBullets: 2,
    fragBullet: missile({
      damage: 50,
      speed: 2,
      lifetime: 30,
      splashDamage: 10,
      splashDamageRadius: 10,
      homingPower: 0.3,
      homingRange: 25,
      fragBullets: 2,
      fragBullet: missile({
        damage: 15,
        speed: 5,
        lifetime: 10,
        homingPower: 0.1,
        homingRange: 25,
      }),
    }),
  })
);
research(t34, Blocks.swarmer);

// Vanilla tweaks: a cheaper Arc and a longer, more accurate Wave.
Blocks.arc.consumePower(2.75);
set(Blocks.wave, { range: 150, inaccuracy: 3 });
// Liquid shots do not stretch with the range; the vanilla lifetime of 34 stops near 110.
Blocks.wave.ammoTypes.each((liquid, bullet) => {
  bullet.lifetime = 52;
});
