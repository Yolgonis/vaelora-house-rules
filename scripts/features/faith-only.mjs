// Faith (WIS) as the table's one extra skill. It is the Faith skill of Ariadne's SRD and keeps
// that module's key ("fat"), so proficiencies already on sheets carry over. Works whether
// Ariadne's "Skills" setting is on or off: Faith is added if missing and Ariadne's other two
// skills (Mettle, Perseverance) are taken out. Ariadne's files and settings are untouched.
// This has to happen during init: dnd5e builds its actor skill data right after, so a skill added
// later shows in the config but not on sheets. Modules initialise in id order, which puts this
// one after ariadne-srd.
export const ID = "faithOnly";

const REMOVED = { met: "mettle", pers: "perseverance" };
const FAITH = { ability: "wis", fullKey: "faith", icon: "", label: "Faith", reference: "" };

/** Leaves Faith as the only Ariadne skill in a skill config; returns what changed. */
export function applyFaithOnly(skills) {
  const result = { dropped: [], added: false };
  if (!skills) return result;
  for (const [key, fullKey] of Object.entries(REMOVED)) {
    if (skills[key]?.fullKey !== fullKey) continue;
    delete skills[key];
    result.dropped.push(key);
  }
  if (!skills.fat) {
    skills.fat = { ...FAITH };
    result.added = true;
  }
  return result;
}

export function register() {
  applyFaithOnly(CONFIG.DND5E?.skills);
}
