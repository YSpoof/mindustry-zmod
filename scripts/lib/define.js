// Helpers for declaring content. Everything is plain Mindustry API underneath.

/** Copies props onto a Java object. An unknown field throws, so a typo fails at load. */
function set(target, props) {
  for (let key in props) {
    if (!(key in target)) throw new Error("ZMod: no field '" + key + "' on " + target);
    target[key] = props[key];
  }
  return target;
}

/** Creates a bullet, weapon, ability or any other plain object with the given props. */
function make(Type, props) {
  return set(new Type(), props);
}

/** Creates a buildable block. The name gets the mod prefix from the game. */
function block(Type, name, category, requirements, props) {
  return set(buildable(new Type(name), category, requirements), props);
}

/** Puts a block in the build menu. Block.requirements() cannot be called from scripts: the field of the same name hides it. */
function buildable(target, category, requirements) {
  target.category = category;
  target.requirements = requirements;
  target.buildVisibility = BuildVisibility.shown;
  return target;
}

/** Adds content to the tech tree below parent, with the default research cost. */
function research(content, parent) {
  new TechTree.TechNode(parent.techNode, content, content.researchRequirements());
  return content;
}

module.exports = { set: set, make: make, block: block, buildable: buildable, research: research };
