// Rule tweaks for every game this player hosts or plays alone.

function apply() {
  // A server owns the rules; changing them on a client would desync.
  if (Vars.net.client()) return;
  // The map editor also loads worlds, and would save the tweaks into the map.
  if (Vars.state.isMenu() || Vars.state.isEditor()) return;

  const rules = Vars.state.rules;
  rules.deconstructRefundMultiplier = 1;
  rules.waitEnemies = true;
  rules.enemyCoreBuildRadius = 320;
}

// New games assign their rules right after the world loads, so apply one frame later.
Events.on(WorldLoadEvent, () => Core.app.post(apply));
