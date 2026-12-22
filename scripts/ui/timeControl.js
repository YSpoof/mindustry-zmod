// Game speed control at the bottom left of the HUD.
// Based on TimeControl by sk7725: https://github.com/sk7725/TimeControl
//
// Folded, it is one button that steps through x1/4 to x4; hold it to unfold.
// Unfolded, it is a slider from x1/256 to x256; press the speed label to fold it again.

// Speeds are powers of two: speed = 2^exponent.
const maxExponent = 8;
const maxQuickExponent = 2;
const longPressTicks = 30;
const buttonWidth = 84;
const mobileOffset = 46;
// Slow to fast. The pink is from BetaMindy.
const colors = [Pal.lancerLaser, Pal.accent, Color.valueOf("cc6eaf")];

let exponent = 0;
let folded = false;
let pressedTicks = 0;

let slider = null;
let quickButton = null;
let speedButton = null;

function speedText(value) {
  Tmp.c1.lerp(colors, (value + maxExponent) / (2 * maxExponent));
  const factor = Math.pow(2, Math.abs(value));
  return "[#" + Tmp.c1 + "]" + (value >= 0 ? "x" + factor : "x1/" + factor);
}

/** Ticks of the last frame, with the same guards as the game's own provider. */
function frameTicks() {
  const ticks = Core.graphics.getDeltaTime() * 60;
  return isFinite(ticks) ? Mathf.clamp(ticks, 0.0001, Vars.maxDeltaClient) : 1;
}

function setSpeed(value) {
  exponent = value;

  const speed = Math.pow(2, value);
  Time.setDeltaProvider(() => frameTicks() * speed);

  const text = speedText(value);
  quickButton.setText(text);
  speedButton.setText(text);
  // Does nothing when the slider is already there, so this cannot loop.
  slider.setValue(value);
}

function hudVisible() {
  // A client follows the speed of its server.
  if (Vars.net.client()) return false;
  if (!Vars.ui.hudfrag.shown || Vars.ui.minimapfrag.shown()) return false;
  if (!Vars.mobile) return true;

  // On mobile this corner also holds the schematic controls.
  const input = Vars.control.input;
  return input.lastSchematic == null || input.selectPlans.isEmpty();
}

function buildQuickButton(table) {
  table
    .table(Tex.buttonEdge3, (inner) => {
      quickButton = inner
        .button(speedText(0), () => setSpeed(exponent >= maxQuickExponent ? -maxQuickExponent : exponent + 1))
        .grow()
        .width(buttonWidth)
        .get();
      quickButton.margin(0);
      quickButton.update(() => {
        pressedTicks = quickButton.isPressed() ? pressedTicks + Core.graphics.getDeltaTime() * 60 : 0;
        if (pressedTicks > longPressTicks) {
          folded = false;
          pressedTicks = 0;
        }
      });
    })
    .height(72);
  table.visibility = () => folded && hudVisible();
}

function buildSlider(table) {
  table.table(Tex.buttonEdge3, (inner) => {
    speedButton = inner
      .button(speedText(0), () => {
        setSpeed(Mathf.clamp(exponent, -maxQuickExponent, maxQuickExponent));
        folded = true;
      })
      .grow()
      .width(buttonWidth)
      .get();
    speedButton.margin(0);
    const style = speedButton.getStyle();
    style.up = Tex.pane;
    style.over = Tex.flatDownBase;
    style.down = Tex.whitePane;

    const reset = inner
      .button(new TextureRegionDrawable(Icon.refresh), 24, () => setSpeed(0))
      .padLeft(6)
      .get();
    reset.getStyle().imageUpColor = Pal.accent;

    slider = new Slider(-maxExponent, maxExponent, 1, false);
    slider.setValue(0);
    slider.moved((value) => setSpeed(value));
    inner.add(slider).padLeft(6).minWidth(200);
  });
  table.visibility = () => !folded && hudVisible();
}

function addToHud(build) {
  const table = new Table();
  table.bottom().left();
  build(table);
  Vars.ui.hudGroup.addChild(table);
  if (Vars.mobile) table.moveBy(0, Scl.scl(mobileOffset));
}

Events.on(ClientLoadEvent, () => {
  addToHud(buildSlider);
  addToHud(buildQuickButton);
});

// Joining a server must not keep a local speed-up or slow-down.
Events.on(ClientServerConnectEvent, () => {
  if (exponent != 0) setSpeed(0);
});
