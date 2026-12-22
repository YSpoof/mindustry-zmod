// Load order matters: units before the cores and factories that reference them.
require("content/units");
require("content/turrets");
require("content/distribution");
require("content/production");
require("content/power");
require("content/support");
require("content/cores");
require("rules");
if (!Vars.headless) require("ui/timeControl");
